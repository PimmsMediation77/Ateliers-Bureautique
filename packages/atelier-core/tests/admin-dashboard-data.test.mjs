import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

// Calculs de la page /admin (pages/admin/dashboard-data.js).
const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "..", "..", "pages", "admin", "dashboard-data.js"), "utf8");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(source, context);
const D = context.window.AtelierDashboard;

const NOW = Date.parse("2026-12-21T12:00:00");
const daysAgo = (days) => new Date(NOW - days * 86400000).toISOString();
const stats = (completed, validatedLevel, extra = {}) => ({
  completed,
  total: 100,
  validatedLevel,
  currentLevel: { level: validatedLevel + 1, done: 2, goal: 10, autonomous: 1, autonomyNeeded: 3 },
  autonomy: { independent: 3, partial: 1, assisted: 0 },
  firstActivity: "2026-12-01",
  activeDays: 4,
  themes: [],
  ...extra,
});

const data = {
  users: [
    {
      code: "AAAA-0001",
      apps: {
        word: { lastActivity: daysAgo(2), lastExercise: { num: "4", title: "Gras", done: true }, stats: stats(12, 1) },
        excel: { lastActivity: daysAgo(40), lastExercise: null, stats: stats(1, 0, { firstActivity: "2026-10-01" }) },
      },
    },
    { code: "BBBB-0002", apps: { word: { lastActivity: daysAgo(60), lastExercise: { num: "1", title: "Ouvrir", done: false }, stats: null } } },
  ],
  journal: [
    { date: daysAgo(1), code: "AAAA-0001", app: "word", exerciseId: "ex-004", level: 1, autonomy: "independent" },
    { date: daysAgo(8), code: "AAAA-0001", app: "word", exerciseId: "ex-003", level: 1, autonomy: "assisted" },
    { date: daysAgo(45), code: "AAAA-0001", app: "excel", exerciseId: "excel-ex-001", level: 1, autonomy: "" },
  ],
};

test("une ligne par usager et par atelier, inactif au-delà de 3 semaines sans connexion", () => {
  const rows = D.buildRows(data, { now: NOW });
  assert.equal(rows.length, 3);
  const word = rows.find((row) => row.code === "AAAA-0001" && row.app === "word");
  assert.equal(word.autonomyShare, 75);
  assert.equal(word.inactive, false);
  assert.equal(rows.find((row) => row.app === "excel").inactive, true);
  assert.equal(rows.find((row) => row.code === "BBBB-0002").hasStats, false);
  assert.equal(D.buildRows(data, { app: "excel", now: NOW }).length, 1);
  assert.equal(D.INACTIVE_DAYS, 21);
  const edge = (days) => D.buildRows({ users: [{ code: "C", apps: { word: { lastActivity: daysAgo(days) } } }] }, { now: NOW })[0].inactive;
  assert.equal(edge(20), false, "20 jours : encore actif");
  assert.equal(edge(22), true, "plus de 3 semaines : inactif");
});

test("chiffres clés de la période", () => {
  const rows = D.buildRows(data, { now: NOW });
  const month = D.summarize(rows, data.journal, { days: 30, now: NOW });
  assert.equal(month.users, 2);
  assert.equal(month.activeUsers, 1);
  assert.equal(month.completed, 2);
  assert.equal(month.autonomyShare, 50);
  assert.equal(month.newcomers, 0, "première activité le 01/10 (Excel)");
  assert.equal(month.inactiveUsers, 1, "AAAA reste actif (Word récent) malgré Excel inactif ; BBBB est inactif");
  assert.deepEqual([...D.inactiveCodes(rows)], ["BBBB-0002"]);

  const wordRows = D.buildRows(data, { app: "word", now: NOW });
  const wordMonth = D.summarize(wordRows, data.journal, { app: "word", days: 30, now: NOW });
  assert.equal(wordMonth.newcomers, 1, "en Word seul, première activité le 01/12");
});

test("séries par semaine, niveaux et tranches d'exercices", () => {
  const weekly = D.weeklySeries(data.journal, { weeks: 4, now: NOW });
  assert.equal(weekly.length, 4);
  assert.deepEqual(Array.from(weekly, (item) => item.value), [0, 1, 1, 0], "21/12 est un lundi : les deux exercices tombent les dimanches précédents");
  assert.equal(weekly[3].label, "21/12");

  const rows = D.buildRows(data, { now: NOW });
  assert.deepEqual(Array.from(D.levelDistribution(rows), (item) => item.value), [1, 1, 0, 0, 0]);
  assert.deepEqual(Array.from(D.progressBuckets(rows), (item) => item.value), [1, 0, 1, 0]);
});

test("dernier poste : repris tel quel, vide si inconnu (trié en dernier)", () => {
  const rows = D.buildRows({
    users: [{ code: "CCCC-0003", apps: { word: { lastActivity: daysAgo(1), lastWorkstation: "12", stats: null } } }, data.users[1]],
  }, { now: NOW });
  assert.equal(rows[0].lastWorkstation, "12");
  assert.equal(rows[1].lastWorkstation, null);
});
