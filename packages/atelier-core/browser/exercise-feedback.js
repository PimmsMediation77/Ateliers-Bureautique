(() => {
// Fin d'exercice : fenêtre « Avant de terminer » (rappel d'enregistrement + ressenti de l'apprenant)
// et rapport d'utilisabilité en Markdown enregistré dans le dossier de l'apprenant.
function createAtelierExerciseFeedbackRuntime(config = {}) {
  const model = config.model;
  const modalRefs = config.modalRefs || {};
  const windowRef = config.windowRef || window;
  const getSaveFolderLabel = typeof config.getSaveFolderLabel === "function" ? config.getSaveFolderLabel : () => "";
  const getSaveFileName = typeof config.getSaveFileName === "function" ? config.getSaveFileName : () => "";
  const renderSaveSteps = typeof config.renderSaveSteps === "function" ? config.renderSaveSteps : () => "";

  function buildUsabilityReportMarkdown(reportPayload) {
    const payload = reportPayload && typeof reportPayload === "object" ? reportPayload : {};
    const user = payload.user || {};
    const report = payload.report || {};
    const lines = [
      "# Rapport d'usabilite",
      "",
      `Genere le : ${String(payload.generatedAt || "")}`,
      `Utilisateur : ${String(user.firstName || "")} (${String(user.initials || "")})`.trim(),
    ];

    if (user.folderName) {
      lines.push(`Dossier : ${String(user.folderName)}`);
    }

    lines.push(
      "",
      "## Synthese",
      "",
      `- Feedbacks : ${Number(report.totalFeedback || 0)}`,
      `- Difficulte moyenne : ${report.difficultyAverage ?? "-"}/3`,
      `- Clarte moyenne : ${report.clarityAverage ?? "-"}/3`,
      `- Autonomie moyenne : ${report.autonomyAverage ?? "-"}/3`,
    );

    if (report.lastFeedback) {
      lines.push(
        "",
        "## Dernier retour",
        "",
        `- Exercice : ${String(report.lastFeedback.exerciseLabel || "")}`,
        `- Date : ${String(report.lastFeedback.submittedAt || "")}`,
        `- Difficulte : ${String(report.lastFeedback.difficultyLabel || "")}`,
        `- Clarte : ${String(report.lastFeedback.clarityLabel || "")}`,
        `- Autonomie : ${String(report.lastFeedback.autonomyLabel || "")}`,
      );
      if (report.lastFeedback.comment) {
        lines.push(`- Commentaire : ${String(report.lastFeedback.comment)}`);
      }
    }

    lines.push("", "## Exercices a surveiller", "");
    if (Array.isArray(report.flaggedExercises) && report.flaggedExercises.length) {
      for (const row of report.flaggedExercises) {
        lines.push(`### ${String(row.exerciseLabel || "")}`);
        lines.push(`- Signaux : ${Array.isArray(row.flags) ? row.flags.join(", ") : ""}`);
        lines.push(`- Difficulte : ${String(row.difficultyLabel || "")}`);
        lines.push(`- Clarte : ${String(row.clarityLabel || "")}`);
        lines.push(`- Autonomie : ${String(row.autonomyLabel || "")}`);
        if (row.comment) {
          lines.push(`- Commentaire : ${String(row.comment)}`);
        }
        lines.push("");
      }
    } else {
      lines.push("Aucun point de vigilance remonte pour le moment.", "");
    }

    return `${lines.join("\n").trim()}\n`;
  }

  function showExerciseFeedbackModal(exerciseId, trigger) {
    return new Promise((resolve) => {
      const refs = modalRefs;
      const exercise = model.getExerciseById(exerciseId);
      const existing = model.getExerciseFeedback(exerciseId);
      if (!refs.root || !refs.form || !refs.difficulty || !refs.clarity || !refs.autonomy || !refs.continueBtn) {
        resolve({
          difficulty: existing && existing.difficulty ? existing.difficulty : "adapted",
          clarity: existing && existing.clarity ? existing.clarity : "medium",
          autonomy: existing && existing.autonomy ? existing.autonomy : "partial",
          comment: existing && existing.comment ? existing.comment : "",
        });
        return;
      }

      const titleEl = refs.root.querySelector("#exercise-feedback-title");
      const saveMessageEl = refs.root.querySelector("#exercise-feedback-save-message");
      const saveStepsEl = refs.root.querySelector("#exercise-feedback-save-steps");
      if (titleEl) titleEl.textContent = "Avant de terminer";
      const folderLabel = getSaveFolderLabel();
      const expectedFileName = getSaveFileName(exerciseId);
      if (saveMessageEl) {
        saveMessageEl.textContent = "";
      }
      if (saveStepsEl) {
        saveStepsEl.innerHTML = renderSaveSteps(folderLabel, expectedFileName);
      }
      const userFolderEl = refs.root.querySelector("#exercise-feedback-user-folder");
      const fileNameEl = refs.root.querySelector("#exercise-feedback-file-name");
      if (userFolderEl) userFolderEl.textContent = folderLabel;
      if (fileNameEl) fileNameEl.textContent = expectedFileName;

      setFeedbackToggleValue(refs.difficulty, existing && existing.difficulty ? existing.difficulty : "");
      setFeedbackToggleValue(refs.clarity, existing && existing.clarity ? existing.clarity : "");
      setFeedbackToggleValue(refs.autonomy, existing && existing.autonomy ? existing.autonomy : "");
      if (refs.comment) refs.comment.value = existing && existing.comment ? existing.comment : "";
      if (refs.status) refs.status.textContent = "";

      // Deux étapes : 1) rappel d'enregistrement (« C'est bon »), 2) questionnaire (« Valider »).
      const stepIndicatorEl = refs.root.querySelector("#exercise-feedback-step-indicator");
      const saveSectionEl = refs.root.querySelector("#exercise-feedback-step-save");
      const nextBtn = refs.root.querySelector("#exercise-feedback-next-btn");
      const backBtn = refs.root.querySelector("#exercise-feedback-back-btn");
      const hasSteps = Boolean(saveSectionEl && nextBtn);
      const setDisplay = (el, visible, visibleValue = "") => {
        if (el) el.style.display = visible ? visibleValue : "none";
      };
      const showStep = (step) => {
        if (!hasSteps) return;
        const isSaveStep = step === 1;
        if (stepIndicatorEl) stepIndicatorEl.textContent = `Étape ${step} sur 2`;
        setDisplay(saveSectionEl, isSaveStep);
        setDisplay(refs.form, !isSaveStep, "grid");
        setDisplay(refs.cancelBtn, isSaveStep);
        setDisplay(nextBtn, isSaveStep);
        setDisplay(backBtn, !isSaveStep);
        setDisplay(refs.continueBtn, !isSaveStep);
        if (isSaveStep) {
          nextBtn.focus();
        } else {
          const firstOption = Array.from(refs.difficulty || []).find((input) => input instanceof HTMLElement);
          if (firstOption) firstOption.focus();
        }
      };

      const close = (result) => {
        refs.root.style.display = "none";
        refs.root.setAttribute("aria-hidden", "true");
        if (refs.cancelBtn) refs.cancelBtn.onclick = null;
        if (nextBtn) nextBtn.onclick = null;
        if (backBtn) backBtn.onclick = null;
        refs.continueBtn.onclick = null;
        windowRef.removeEventListener("keydown", onKeydown);
        resolve(result);
      };

      const submit = () => {
        const payload = {
          difficulty: getFeedbackToggleValue(refs.difficulty),
          clarity: getFeedbackToggleValue(refs.clarity),
          autonomy: getFeedbackToggleValue(refs.autonomy),
          comment: refs.comment ? refs.comment.value : "",
        };
        if (!payload.difficulty || !payload.clarity || !payload.autonomy) {
          if (refs.status) refs.status.textContent = "Selectionnez une reponse pour chaque question.";
          return;
        }
        close(payload);
      };

      const onKeydown = (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close(null);
        }
      };

      if (refs.cancelBtn) refs.cancelBtn.onclick = () => close(null);
      if (nextBtn) nextBtn.onclick = () => showStep(2);
      if (backBtn) backBtn.onclick = () => showStep(1);
      refs.continueBtn.onclick = submit;
      refs.form.onsubmit = (event) => {
        event.preventDefault();
        submit();
      };
      windowRef.addEventListener("keydown", onKeydown);
      refs.root.style.display = "flex";
      refs.root.setAttribute("aria-hidden", "false");
      if (hasSteps) {
        showStep(1);
      } else {
        const firstDifficultyOption = Array.from(refs.difficulty || []).find((input) => input instanceof HTMLElement);
        if (firstDifficultyOption) firstDifficultyOption.focus();
      }
    });
  }

  function getFeedbackToggleValue(inputs) {
    const checked = Array.from(inputs || []).find((input) => input.checked);
    return checked ? checked.value : "";
  }

  function setFeedbackToggleValue(inputs, value) {
    for (const input of Array.from(inputs || [])) {
      input.checked = Boolean(value) && input.value === value;
    }
  }

  return {
    showModal: showExerciseFeedbackModal,
    buildUsabilityReportMarkdown,
  };
}

window.createAtelierExerciseFeedbackRuntime = createAtelierExerciseFeedbackRuntime;
})();
