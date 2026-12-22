(() => {
// Calculs du tableau de bord /admin à partir de la réponse du script Google (type "dashboard").
// Aucune donnée personnelle : les usagers sont des codes. Voir packages/atelier-core/docs/FEATURE_TABLEAU_DE_BORD.md.

const APPS = ["word", "excel", "powerpoint"];
const APP_LABELS = { word: "Word", excel: "Excel", powerpoint: "PowerPoint" };
const LEVEL_NAMES = ["Aucun niveau validé", "Débutant", "Intermédiaire", "Avancé", "Expert"];
// Inactif : aucune connexion (ouverture d'atelier ou exercice) depuis 3 semaines.
const INACTIVE_DAYS = 21;
const DAY_MS = 24 * 60 * 60 * 1000;

function toTime(iso) {
  const time = Date.parse(iso || "");
  return Number.isFinite(time) ? time : 0;
}

function matchesApp(app, filter) {
  return !filter || filter === "all" || app === filter;
}

// Une ligne par usager et par atelier.
function buildRows(data, { app = "all", now = Date.now() } = {}) {
  const rows = [];
  for (const user of (data && Array.isArray(data.users) ? data.users : [])) {
    for (const appId of APPS) {
      const entry = user.apps && user.apps[appId];
      if (!entry || !matchesApp(appId, app)) continue;
      const stats = entry.stats && typeof entry.stats === "object" ? entry.stats : null;
      const autonomy = stats && stats.autonomy ? stats.autonomy : null;
      const answered = autonomy ? autonomy.independent + autonomy.partial + autonomy.assisted : 0;
      const lastTime = toTime(entry.lastActivity);
      rows.push({
        code: user.code,
        app: appId,
        appLabel: APP_LABELS[appId],
        hasStats: Boolean(stats),
        completed: stats ? stats.completed : null,
        total: stats ? stats.total : null,
        validatedLevel: stats ? stats.validatedLevel : null,
        currentLevel: stats ? stats.currentLevel : null,
        autonomy,
        autonomyShare: answered ? Math.round((autonomy.independent / answered) * 100) : null,
        activeDays: stats ? stats.activeDays : null,
        firstActivity: stats ? stats.firstActivity : "",
        themes: stats && Array.isArray(stats.themes) ? stats.themes : [],
        lastExercise: entry.lastExercise || null,
        lastActivity: entry.lastActivity || "",
        // Poste de travail de la dernière activité connue (numéro interne ou code « P-4F2A »).
        lastWorkstation: entry.lastWorkstation || null,
        inactive: !lastTime || now - lastTime > INACTIVE_DAYS * DAY_MS,
      });
    }
  }
  return rows;
}

function journalInPeriod(journal, { app = "all", days = 30, now = Date.now() } = {}) {
  const since = now - days * DAY_MS;
  return (Array.isArray(journal) ? journal : [])
    .filter((item) => matchesApp(item.app, app) && toTime(item.date) >= since && toTime(item.date) <= now);
}

// Usagers inactifs : aucune connexion depuis INACTIVE_DAYS jours dans aucun des ateliers affichés.
// Un usager actif dans un atelier reste « actif » même si une autre ligne porte le badge Inactif.
function inactiveCodes(rows) {
  const active = new Set(rows.filter((row) => !row.inactive).map((row) => row.code));
  return new Set(rows.map((row) => row.code).filter((code) => !active.has(code)));
}

// Chiffres clés de la période.
function summarize(rows, journal, { app = "all", days = 30, now = Date.now() } = {}) {
  const since = now - days * DAY_MS;
  const inPeriod = journalInPeriod(journal, { app, days, now });

  const active = new Set(rows.filter((row) => toTime(row.lastActivity) >= since).map((row) => row.code));
  inPeriod.forEach((item) => active.add(item.code));

  // Première activité connue d'un usager : bilan (jour) ou plus ancienne ligne du journal.
  const firstSeen = new Map();
  const remember = (code, time) => {
    if (!time) return;
    if (!firstSeen.has(code) || time < firstSeen.get(code)) firstSeen.set(code, time);
  };
  rows.forEach((row) => remember(row.code, toTime(row.firstActivity ? `${row.firstActivity}T12:00:00` : "")));
  (Array.isArray(journal) ? journal : [])
    .filter((item) => matchesApp(item.app, app))
    .forEach((item) => remember(item.code, toTime(item.date)));
  const newcomers = [...firstSeen.values()].filter((time) => time >= since && time <= now).length;
  // Période précédente de même durée, pour comparer (les usagers actifs ne sont pas comparables :
  // seule la dernière activité de chacun est connue).
  const previousSince = since - days * DAY_MS;
  const previousNewcomers = [...firstSeen.values()].filter((time) => time >= previousSince && time < since).length;
  const previousCompleted = journalInPeriod(journal, { app, days, now: since - 1 }).length;

  const answered = inPeriod.filter((item) => item.autonomy);
  const autonomous = answered.filter((item) => item.autonomy === "independent").length;

  return {
    users: new Set(rows.map((row) => row.code)).size,
    activeUsers: active.size,
    newcomers,
    previousNewcomers,
    completed: inPeriod.length,
    previousCompleted,
    autonomyShare: answered.length ? Math.round((autonomous / answered.length) * 100) : null,
    inactiveUsers: inactiveCodes(rows).size,
  };
}

function startOfWeek(time) {
  const date = new Date(time);
  date.setHours(0, 0, 0, 0);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return date;
}

function pad(value) {
  return String(value).padStart(2, "0");
}

// Exercices terminés par semaine (lundi), de la plus ancienne à la plus récente.
function weeklySeries(journal, { app = "all", weeks = 12, now = Date.now() } = {}) {
  const firstWeek = startOfWeek(now);
  firstWeek.setDate(firstWeek.getDate() - 7 * (weeks - 1));
  const series = Array.from({ length: weeks }, (_, index) => {
    const start = new Date(firstWeek);
    start.setDate(start.getDate() + 7 * index);
    return { start, label: `${pad(start.getDate())}/${pad(start.getMonth() + 1)}`, value: 0 };
  });
  for (const item of Array.isArray(journal) ? journal : []) {
    if (!matchesApp(item.app, app)) continue;
    const time = toTime(item.date);
    if (!time || time > now) continue;
    const index = Math.floor((startOfWeek(time) - firstWeek) / (7 * DAY_MS) + 0.5);
    if (index >= 0 && index < weeks) series[index].value += 1;
  }
  return series;
}

// Répartition des usagers par niveau validé (lignes avec bilan seulement).
function levelDistribution(rows) {
  const counts = LEVEL_NAMES.map((name, level) => ({ level, name, value: 0 }));
  rows.forEach((row) => {
    if (row.hasStats && counts[row.validatedLevel]) counts[row.validatedLevel].value += 1;
  });
  return counts;
}

// Répartition par nombre d'exercices faits, pour repérer les décrochages précoces.
function progressBuckets(rows) {
  const buckets = [
    { name: "1 exercice", min: 1, max: 1, value: 0 },
    { name: "2 à 5", min: 2, max: 5, value: 0 },
    { name: "6 à 20", min: 6, max: 20, value: 0 },
    { name: "21 et plus", min: 21, max: Infinity, value: 0 },
  ];
  rows.forEach((row) => {
    if (!row.hasStats) return;
    const bucket = buckets.find((item) => row.completed >= item.min && row.completed <= item.max);
    if (bucket) bucket.value += 1;
  });
  return buckets;
}

// Résumé par atelier (tous ateliers confondus dans `rows`), pour comparer Word, Excel et PowerPoint.
function appSummaries(rows, journal, { days = 30, now = Date.now() } = {}) {
  return APPS.map((app) => {
    const appRows = rows.filter((row) => row.app === app);
    const summary = summarize(appRows, journal, { app, days, now });
    const withStats = appRows.filter((row) => row.hasStats);
    const levelled = withStats.filter((row) => row.validatedLevel > 0).length;
    return {
      app,
      label: APP_LABELS[app],
      users: summary.users,
      activeUsers: summary.activeUsers,
      completed: summary.completed,
      autonomyShare: summary.autonomyShare,
      levelledShare: withStats.length ? Math.round((levelled / withStats.length) * 100) : null,
    };
  });
}

function daysSince(iso, now = Date.now()) {
  const time = toTime(iso);
  return time ? Math.max(0, Math.floor((now - time) / DAY_MS)) : null;
}

window.AtelierDashboard = {
  APPS,
  APP_LABELS,
  LEVEL_NAMES,
  INACTIVE_DAYS,
  buildRows,
  inactiveCodes,
  journalInPeriod,
  summarize,
  weeklySeries,
  levelDistribution,
  progressBuckets,
  appSummaries,
  daysSince,
};
})();
