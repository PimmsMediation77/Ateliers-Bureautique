import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "browser", "workfile.js"), "utf8");

function createRuntime(savedEntry = null) {
  const states = [];
  let entry = savedEntry;
  const context = { window: { location: { href: "http://localhost/" } }, URL };
  vm.createContext(context);
  vm.runInContext(source, context);
  const runtime = context.window.createAtelierWorkFileRuntime({
    officeAppName: "PowerPoint",
    completedFileExtension: "pptx",
    getUserSession: () => ({ initials: "AD" }),
    getCurrentExerciseIdFromView: () => "powerpoint-ex-001",
    model: { getExerciseById: () => ({ id: "powerpoint-ex-001", num: 1, moduleName: "Diaporamas" }) },
    view: { setExerciseWorkFileState: (state) => states.push(state) },
    storage: {
      supportsWorkFilePicker: () => true,
      getSavedExerciseDownload: async () => entry,
      setSavedExerciseDownload: async (_key, _id, fileName) => { entry = { fileName }; },
    },
  });
  const download = async (href) => {
    await runtime.trackExerciseDownloadFromLink({ getAttribute: () => href });
    return states.at(-1);
  };
  return { runtime, states, download };
}

test("un fichier Office téléchargé affiche la consigne d'ouverture", async () => {
  const state = await createRuntime().download("data/assets/ex-002.pptx");
  assert.match(state.statusText, /Ouvrez le document dans PowerPoint/);
  assert.match(state.fileName, /\.pptx$/);
  // Ce bouton est toujours masqué : la consigne ne doit pas y renvoyer.
  assert.doesNotMatch(state.statusText, /Sélectionner mon fichier/);
});

test("un ZIP, un PDF ou une image n'affiche aucune consigne d'ouverture", async () => {
  for (const href of ["visuels.zip", "sujet.pdf", "carte.png"]) {
    const state = await createRuntime().download(`data/assets/${href}`);
    assert.equal(state.statusText, "");
    assert.equal(state.fileName, "");
  }
});

test("une annexe ZIP ne remplace pas le fichier de travail attendu", async () => {
  const state = await createRuntime({ fileName: "ex-002.pptx" }).download("data/assets/visuels.zip");
  assert.equal(state.fileName, "ex-002.pptx");
});

test("un ZIP enregistré avant la correction n'est plus annoncé comme fichier attendu", async () => {
  const { runtime, states } = createRuntime({ fileName: "ex-001-archive.zip" });
  await runtime.refreshExerciseWorkFileState("powerpoint-ex-001");
  assert.equal(states.at(-1).fileName, "");
});
