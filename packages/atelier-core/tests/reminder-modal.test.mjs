import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "browser", "reminder-modal.js"), "utf8");

class FakeEl {
  constructor(id = "") {
    this.id = id;
    this.style = {};
    this.attributes = {};
    this.textContent = "";
    this.innerHTML = "";
    this.onclick = null;
    this.children = {};
    this.classList = { toggle: () => {} };
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  querySelector(selector) { return this.children[selector] || null; }
  focus() {}
}

function createRuntime(officeAppName = "Excel") {
  const root = new FakeEl("save-reminder-modal");
  for (const selector of ["#save-reminder-title", ".save-reminder-steps", "#save-reminder-user-folder", "#save-reminder-file-name"]) {
    root.children[selector] = new FakeEl(selector);
  }
  const refs = {
    root,
    message: new FakeEl("save-reminder-message"),
    userFolder: new FakeEl("save-reminder-user-folder"),
    fileName: new FakeEl("save-reminder-file-name"),
    cancelBtn: new FakeEl("save-reminder-cancel-btn"),
    continueBtn: new FakeEl("save-reminder-continue-btn"),
  };
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(source, context);
  const runtime = context.window.createAtelierReminderModalRuntime({
    modalRefs: refs,
    windowRef: { addEventListener() {}, removeEventListener() {} },
    officeAppName,
    getFolderLabel: () => "Documents/<YR>",
    getSaveFileName: (exerciseId) => `excel-${exerciseId}.xlsx`,
  });
  return { runtime, refs, root };
}

test("les consignes d'enregistrement citent le nom par défaut de l'application et échappent le HTML", () => {
  const { runtime } = createRuntime("Excel");
  const html = runtime.renderBeginnerSaveSteps("Documents/<YR>", "a&b.xlsx");
  assert.match(html, /« Classeur1 »/);
  assert.match(html, /Documents\/&lt;YR&gt;/);
  assert.match(html, /a&amp;b\.xlsx/);
  assert.match(createRuntime("PowerPoint").runtime.renderBeginnerSaveSteps("", ""), /« Présentation1 »/);
});

test("« Vous avez terminé ? » remplit le dossier et le fichier attendus puis se ferme sur Continuer", async () => {
  const { runtime, refs, root } = createRuntime();
  const pending = runtime.showSaveReminder("done", "ex-007");
  assert.equal(root.style.display, "flex");
  assert.match(refs.message.textContent, /avant de marquer l'exercice comme fait/);
  assert.equal(root.children["#save-reminder-user-folder"].textContent, "Documents/<YR>");
  assert.equal(root.children["#save-reminder-file-name"].textContent, "excel-ex-007.xlsx");
  refs.continueBtn.onclick();
  assert.equal(await pending, true);
  assert.equal(root.style.display, "none");
});

test("le rappel de téléchargement renvoie false si on annule", async () => {
  const { runtime, refs, root } = createRuntime();
  const pending = runtime.showDownloadReminder("excel-ex-007.xlsx");
  assert.equal(root.children["#save-reminder-title"].textContent, "Avant de télécharger");
  assert.equal(refs.continueBtn.textContent, "Télécharger");
  refs.cancelBtn.onclick();
  assert.equal(await pending, false);
});

test("le rappel de téléchargement adapte la dernière étape au type de fichier", () => {
  const stepsFor = (fileName) => {
    const { runtime, root } = createRuntime("PowerPoint");
    runtime.showDownloadReminder(fileName);
    return root.children[".save-reminder-steps"].innerHTML;
  };
  assert.match(stepsFor("ex-002.pptx"), /Ouvrez ensuite le fichier dans PowerPoint/);
  assert.match(stepsFor("ex-001-archive.zip"), /Extraire tout/);
  for (const fileName of ["ex-001-archive.zip", "sujet.pdf", "carte.png"]) {
    assert.doesNotMatch(stepsFor(fileName), /Ouvrez ensuite le fichier dans/);
  }
});
