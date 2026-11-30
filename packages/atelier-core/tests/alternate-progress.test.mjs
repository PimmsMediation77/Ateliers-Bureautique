import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "browser", "alternate-progress.js"), "utf8");

function loadFactory() {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(source, context);
  return context.window.createAtelierAlternateProgressRuntime;
}

function folder(name, storageMode) {
  return {
    name,
    storageMode,
    handle: { name, isSameEntry: async (other) => Boolean(other && other.name === name) },
  };
}

function createRuntime({ progressByFolder, confirmResult = true }) {
  const persisted = [];
  const confirms = [];
  const runtime = loadFactory()({
    storage: {
      getSavedWorkFolders: async () => [folder("YR", "local"), folder("YR-serveur", "server")],
      loadProgress: async (handle) => progressByFolder[handle.name] || null,
      loadUserProfile: async () => ({ firstName: "Yannick" }),
      normalizeFirstName: (value) => String(value || "").trim(),
    },
    sessionRuntime: {
      deriveInitials: () => "YR",
      persistResolvedSession: async (session) => persisted.push(session),
    },
    modalRefs: null,
    windowRef: {
      confirm: (message) => {
        confirms.push(message);
        return confirmResult;
      },
    },
  });
  return { runtime, persisted, confirms };
}

const session = () => ({ rootHandle: { name: "YR" }, initials: "YR", firstName: "Yannick", storageMode: "local" });
const progress = (updatedAt) => ({ meta: { updatedAt } });

test("extractUpdatedAt lit meta.updatedAt puis updatedAt", () => {
  const { runtime } = createRuntime({ progressByFolder: {} });
  assert.equal(runtime.extractUpdatedAt({ meta: { updatedAt: " 2026-11-30T10:00:00Z " } }), "2026-11-30T10:00:00Z");
  assert.equal(runtime.extractUpdatedAt({ updatedAt: "2026-11-29T10:00:00Z" }), "2026-11-29T10:00:00Z");
  assert.equal(runtime.extractUpdatedAt(null), "");
});

test("buildNotice signale une version plus récente dans l'autre dossier", async () => {
  const { runtime } = createRuntime({
    progressByFolder: { "YR-serveur": progress("2026-11-30T12:00:00Z") },
  });
  const notice = await runtime.buildNotice(session(), progress("2026-11-30T10:00:00Z"));
  assert.match(notice, /serveur plus recente/);
});

test("maybeResolve bascule vers la version plus récente si l'utilisateur accepte", async () => {
  const alternate = progress("2026-11-30T12:00:00Z");
  const { runtime, persisted, confirms } = createRuntime({ progressByFolder: { "YR-serveur": alternate } });
  const result = await runtime.maybeResolve(session(), progress("2026-11-30T10:00:00Z"));
  assert.equal(confirms.length, 1);
  assert.equal(result.progress, alternate);
  assert.equal(result.storageMode, "server");
  assert.equal(result.rootHandle.name, "YR-serveur");
  assert.equal(persisted.length, 1);
});

test("maybeResolve garde la version actuelle si elle est la plus récente ou si l'utilisateur refuse", async () => {
  const older = createRuntime({ progressByFolder: { "YR-serveur": progress("2026-11-30T08:00:00Z") } });
  assert.equal(await older.runtime.maybeResolve(session(), progress("2026-11-30T10:00:00Z")), null);
  assert.equal(older.confirms.length, 0);

  const refused = createRuntime({
    progressByFolder: { "YR-serveur": progress("2026-11-30T12:00:00Z") },
    confirmResult: false,
  });
  assert.equal(await refused.runtime.maybeResolve(session(), progress("2026-11-30T10:00:00Z")), null);
  assert.equal(refused.persisted.length, 0);
});
