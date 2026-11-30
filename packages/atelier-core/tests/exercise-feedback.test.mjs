import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const source = await fs.readFile(path.join(here, "..", "browser", "exercise-feedback.js"), "utf8");

class FakeHTMLElement {}

class FakeEl extends FakeHTMLElement {
  constructor(id = "") {
    super();
    this.id = id;
    this.style = {};
    this.attributes = {};
    this.textContent = "";
    this.innerHTML = "";
    this.value = "";
    this.onclick = null;
    this.onsubmit = null;
    this.children = {};
  }
  setAttribute(name, value) { this.attributes[name] = value; }
  querySelector(selector) { return this.children[selector] || null; }
  focus() {}
}

function radios(values) {
  return values.map((value) => Object.assign(new FakeEl(), { value, checked: false }));
}

function createRuntime(existingFeedback = null) {
  const root = new FakeEl("exercise-feedback-modal");
  for (const id of ["#exercise-feedback-title", "#exercise-feedback-save-steps", "#exercise-feedback-user-folder", "#exercise-feedback-file-name"]) {
    root.children[id] = new FakeEl(id);
  }
  const refs = {
    root,
    form: new FakeEl("exercise-feedback-form"),
    difficulty: radios(["easy", "adapted", "hard"]),
    clarity: radios(["clear", "medium", "unclear"]),
    autonomy: radios(["alone", "partial", "help"]),
    comment: new FakeEl("exercise-feedback-comment"),
    status: new FakeEl("exercise-feedback-status"),
    cancelBtn: new FakeEl("exercise-feedback-cancel-btn"),
    continueBtn: new FakeEl("exercise-feedback-continue-btn"),
  };
  const listeners = new Set();
  const windowRef = {
    addEventListener: (_type, fn) => listeners.add(fn),
    removeEventListener: (_type, fn) => listeners.delete(fn),
  };
  const context = { window: {}, HTMLElement: FakeHTMLElement };
  vm.createContext(context);
  vm.runInContext(source, context);
  const runtime = context.window.createAtelierExerciseFeedbackRuntime({
    model: {
      getExerciseById: (id) => ({ id, num: 3, title: "Exercice 3" }),
      getExerciseFeedback: () => existingFeedback,
    },
    modalRefs: refs,
    windowRef,
    getSaveFolderLabel: () => "Documents/YR",
    getSaveFileName: () => "word-ex-003.docx",
    renderSaveSteps: (folder, file) => `<ol><li>${folder}</li><li>${file}</li></ol>`,
  });
  return { runtime, refs, listeners };
}

test("la fenêtre de ressenti affiche le rappel d'enregistrement et exige les 3 réponses", async () => {
  const { runtime, refs, listeners } = createRuntime();
  const pending = runtime.showModal("ex-003", "button");

  assert.equal(refs.root.style.display, "flex");
  assert.equal(refs.root.children["#exercise-feedback-user-folder"].textContent, "Documents/YR");
  assert.equal(refs.root.children["#exercise-feedback-file-name"].textContent, "word-ex-003.docx");
  assert.match(refs.root.children["#exercise-feedback-save-steps"].innerHTML, /word-ex-003\.docx/);

  refs.continueBtn.onclick();
  assert.match(refs.status.textContent, /chaque question/);
  assert.equal(refs.root.style.display, "flex");

  refs.difficulty[2].checked = true;
  refs.clarity[0].checked = true;
  refs.autonomy[1].checked = true;
  refs.comment.value = "Un peu long";
  refs.continueBtn.onclick();

  assert.deepEqual({ ...(await pending) }, { difficulty: "hard", clarity: "clear", autonomy: "partial", comment: "Un peu long" });
  assert.equal(refs.root.style.display, "none");
  assert.equal(listeners.size, 0);
});

test("la fenêtre de ressenti reprend le ressenti existant et renvoie null si on annule", async () => {
  const { runtime, refs } = createRuntime({ difficulty: "easy", clarity: "medium", autonomy: "alone", comment: "ok" });
  const pending = runtime.showModal("ex-003", "button");
  assert.equal(refs.difficulty[0].checked, true);
  assert.equal(refs.clarity[1].checked, true);
  assert.equal(refs.comment.value, "ok");
  refs.cancelBtn.onclick();
  assert.equal(await pending, null);
});

test("le rapport d'utilisabilité liste la synthèse et les exercices à surveiller", () => {
  const { runtime } = createRuntime();
  const markdown = runtime.buildUsabilityReportMarkdown({
    generatedAt: "2026-11-30T10:00:00Z",
    user: { firstName: "Yannick", initials: "YR", folderName: "YR" },
    report: {
      totalFeedback: 2,
      difficultyAverage: 2,
      clarityAverage: 3,
      autonomyAverage: 1,
      flaggedExercises: [{ exerciseLabel: "Exercice 3", flags: ["difficile"], difficultyLabel: "Difficile" }],
    },
  });
  assert.match(markdown, /^# Rapport d'usabilite/);
  assert.match(markdown, /Utilisateur : Yannick \(YR\)/);
  assert.match(markdown, /- Feedbacks : 2/);
  assert.match(markdown, /### Exercice 3\n- Signaux : difficile/);
  assert.ok(markdown.endsWith("\n"));
});
