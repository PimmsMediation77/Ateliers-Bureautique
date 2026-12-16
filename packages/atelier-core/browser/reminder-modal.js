(() => {
// Fenêtre de rappel partagée : avant de télécharger, avant de choisir le fichier de travail,
// et « Vous avez terminé ? » (consignes d'enregistrement pas à pas).
function createAtelierReminderModalRuntime(config = {}) {
  const modalRefs = config.modalRefs || {};
  const windowRef = config.windowRef || window;
  const officeAppName = config.officeAppName || "application bureautique";
  const getFolderLabel = typeof config.getFolderLabel === "function" ? config.getFolderLabel : () => "";
  const getSaveFileName = typeof config.getSaveFileName === "function" ? config.getSaveFileName : () => "";

  function setContent({
    title,
    message,
    steps,
    continueLabel = "Continuer",
    numberedSteps = true,
  }) {
    const modal = modalRefs.root;
    const titleEl = modal ? modal.querySelector("#save-reminder-title") : null;
    const stepsEl = modal ? modal.querySelector(".save-reminder-steps") : null;
    const continueBtn = modalRefs.continueBtn;

    if (titleEl) titleEl.textContent = title;
    if (modalRefs.message) modalRefs.message.textContent = message;
    if (stepsEl) {
      stepsEl.innerHTML = steps;
      stepsEl.classList.toggle("is-unnumbered", !numberedSteps);
    }
    if (continueBtn) continueBtn.textContent = continueLabel;
  }

  function show(options = {}) {
    return new Promise((resolve) => {
      const modal = modalRefs.root;
      const cancelBtn = modalRefs.cancelBtn;
      const continueBtn = modalRefs.continueBtn;

      if (!modal || !continueBtn) {
        resolve(true);
        return;
      }

      const onClose = (result) => {
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
        if (cancelBtn) cancelBtn.onclick = null;
        continueBtn.onclick = null;
        windowRef.removeEventListener("keydown", onKeydown);
        resolve(result);
      };

      const onKeydown = (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose(false);
        }
        if (event.key === "Enter") {
          event.preventDefault();
          onClose(true);
        }
      };

      if (typeof options.beforeOpen === "function") {
        options.beforeOpen(modal);
      }

      if (cancelBtn) cancelBtn.onclick = () => onClose(false);
      continueBtn.onclick = () => onClose(true);
      windowRef.addEventListener("keydown", onKeydown);
      modal.style.display = "flex";
      modal.setAttribute("aria-hidden", "false");
      continueBtn.focus();
    });
  }

  function escapeHtml(value) {
    return String(value || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function getDefaultOfficeDocumentName() {
    const appName = String(officeAppName || "").toLowerCase();
    if (appName.includes("excel")) return "Classeur1";
    if (appName.includes("powerpoint")) return "Présentation1";
    return "Document1";
  }

  function renderBeginnerSaveSteps(folderLabel, fileName) {
    const app = officeAppName;
    const closeIcon = `<span class="word-close-icon" aria-hidden="true" title="Fermer">×</span>`;
    return `
            <li>Regardez le nom affiché tout en haut de la fenêtre de ${app}.</li>
            <li><strong>Si vous voyez déjà le nom de votre fichier</strong>, cliquez sur <span aria-hidden="true">&#128190;</span> <strong>Enregistrer</strong> (en haut à gauche).</li>
            <li><strong>Si vous voyez « ${getDefaultOfficeDocumentName()} »</strong> : votre travail n'est pas encore enregistré.
              <ul class="save-reminder-substeps">
                <li>Cliquez sur <strong>Fichier</strong>, puis sur <strong>Enregistrer sous</strong>.</li>
                <li>Cliquez sur <strong>Parcourir</strong>, puis sur <strong>Documents</strong>.</li>
                <li>Ouvrez votre dossier <code>${escapeHtml(folderLabel)}</code> (double-clic).</li>
                <li>Dans <strong>Nom du fichier</strong>, écrivez <code>${escapeHtml(fileName)}</code>.</li>
                <li>Cliquez sur <strong>Enregistrer</strong>.</li>
              </ul>
            </li>
            <li>Si un message indique que le fichier existe déjà, cliquez sur <strong>Oui</strong> pour le remplacer.</li>
            <li>Pour finir, fermez ${app} en cliquant sur ${closeIcon} (en haut à droite).</li>
          `;
  }

  // Dernière étape selon le fichier : un ZIP se décompresse, un PDF ou une image n'a pas de suite.
  function renderAfterDownloadStep(fileName) {
    if (/\.zip$/i.test(fileName)) {
      return "<li>Décompressez ensuite ce fichier ZIP : clic droit dessus, puis <strong>Extraire tout</strong>.</li>";
    }
    if (/\.(pdf|jpe?g|png|gif|webp|svg)$/i.test(fileName)) return "";
    return `<li>Ouvrez ensuite le fichier dans ${officeAppName}.</li>`;
  }

  async function showDownloadReminderModal(downloadFileName) {
    return new Promise((resolve) => {
      const modal = modalRefs.root;
      const userFolder = modalRefs.userFolder;
      const fileName = modalRefs.fileName;
      const cancelBtn = modalRefs.cancelBtn;
      const continueBtn = modalRefs.continueBtn;

      if (!modal || !userFolder || !fileName || !continueBtn) {
        resolve(true);
        return;
      }

      const folderLabel = getFolderLabel();
      const cleanFileName = downloadFileName || "fichier";
      userFolder.textContent = folderLabel;
      fileName.textContent = cleanFileName;
      setContent({
        title: "Avant de t\u00e9l\u00e9charger",
        message: `Pensez \u00e0 enregistrer le fichier dans votre dossier ${folderLabel}.`,
        steps: `
          <li>Le t\u00e9l\u00e9chargement va d\u00e9marrer apr\u00e8s ce message.</li>
          <li>Dans la fen\u00eatre d'enregistrement, choisissez votre dossier utilisateur : <code id="save-reminder-user-folder"></code>.</li>
          <li>Conservez ou retrouvez le fichier <code id="save-reminder-file-name"></code>.</li>
          ${renderAfterDownloadStep(cleanFileName)}
        `,
        continueLabel: "T\u00e9l\u00e9charger",
      });

      const nextUserFolder = modal.querySelector("#save-reminder-user-folder");
      const nextFileName = modal.querySelector("#save-reminder-file-name");
      if (nextUserFolder) nextUserFolder.textContent = folderLabel;
      if (nextFileName) nextFileName.textContent = cleanFileName;

      show().then(resolve);
    });
  }

  function showWorkFilePickerReminderModal() {
    return new Promise((resolve) => {
      const modal = modalRefs.root;
      const fileName = modalRefs.fileName;
      const cancelBtn = modalRefs.cancelBtn;
      const continueBtn = modalRefs.continueBtn;

      if (!modal || !fileName || !continueBtn) {
        resolve(true);
        return;
      }

      fileName.textContent = "T\u00e9l\u00e9chargements";
      setContent({
        title: "Avant de choisir le fichier",
        message: "Pensez \u00e0 v\u00e9rifier dans le dossier \"T\u00e9l\u00e9chargements\" si vous ne voyez pas votre fichier ici.",
        steps: `
          <li>Le s\u00e9lecteur de fichier va s'ouvrir apr\u00e8s ce message.</li>
          <li>Si le fichier n'appara\u00eet pas dans votre dossier utilisateur, regardez aussi dans <code id="save-reminder-file-name"></code>.</li>
        `,
        continueLabel: "Choisir le fichier",
      });

      const nextFileName = modal.querySelector("#save-reminder-file-name");
      if (nextFileName) nextFileName.textContent = "T\u00e9l\u00e9chargements";

      show().then(resolve);
    });
  }

  function showSaveReminderModal(trigger, exerciseId) {
    return new Promise((resolve) => {
      const modal = modalRefs.root;
      const message = modalRefs.message;
      const userFolder = modalRefs.userFolder;
      const fileName = modalRefs.fileName;
      const cancelBtn = modalRefs.cancelBtn;
      const continueBtn = modalRefs.continueBtn;

      if (!modal || !message || !userFolder || !fileName || !continueBtn) {
        resolve(true);
        return;
      }

      const folderLabel = getFolderLabel();
      const expectedFileName = getSaveFileName(exerciseId);
      userFolder.textContent = folderLabel;
      fileName.textContent = expectedFileName;
      const isDoneTrigger = trigger === "done";
      const reminderSteps = renderBeginnerSaveSteps(folderLabel, expectedFileName);
      setContent({
        title: "Vous avez termin\u00e9 ?",
        message: isDoneTrigger
          ? "Pensez \u00e0 enregistrer votre travail dans votre dossier avant de marquer l'exercice comme fait."
          : "Pensez \u00e0 enregistrer votre travail dans votre dossier avant de passer \u00e0 l'exercice suivant.",
        steps: reminderSteps,
        numberedSteps: true,
      });
      const nextUserFolder = modal.querySelector("#save-reminder-user-folder");
      const nextFileName = modal.querySelector("#save-reminder-file-name");
      if (nextUserFolder) nextUserFolder.textContent = folderLabel;
      if (nextFileName) nextFileName.textContent = expectedFileName;

      show().then(resolve);
    });
  }

  return {
    setContent,
    show,
    renderBeginnerSaveSteps,
    showDownloadReminder: showDownloadReminderModal,
    showWorkFilePickerReminder: showWorkFilePickerReminderModal,
    showSaveReminder: showSaveReminderModal,
  };
}

window.createAtelierReminderModalRuntime = createAtelierReminderModalRuntime;
})();
