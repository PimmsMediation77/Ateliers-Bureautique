(() => {
// Fenêtre d'aide « Détails » d'une étape : fiche partagée (intro, étapes, captures, source).
const { escapeHtml, frenchTypography } = window.AtelierViewHelpers;

function createAtelierHelpModal(config = {}) {
  const documentRef = config.documentRef || document;
  const state = { modal: null, trigger: null };

  function ensureHelpModal() {
    if (state.modal) return state.modal;
    const modal = documentRef.createElement("div");
    modal.className = "image-modal help-modal";
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "help-modal-title");
    modal.innerHTML = `
      <div class="help-modal-content">
        <div class="help-modal-header">
          <h2 id="help-modal-title" class="help-modal-title"></h2>
          <button type="button" class="help-modal-close">Fermer</button>
        </div>
        <div class="help-modal-body"></div>
      </div>
    `;
    modal.querySelector(".help-modal-close").addEventListener("click", () => closeHelpModal());
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeHelpModal();
        return;
      }
      const image = event.target.closest(".help-modal-figure img");
      if (image) image.classList.toggle("is-zoomed");
    });
    documentRef.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || modal.hidden) return;
      event.preventDefault();
      event.stopPropagation();
      closeHelpModal();
    });
    documentRef.body.appendChild(modal);
    state.modal = modal;
    return modal;
  }

  function openHelpModal(topic, trigger = null) {
    if (!topic) return;
    const modal = ensureHelpModal();
    modal.querySelector(".help-modal-title").textContent = frenchTypography(topic.title);

    const parts = [];
    if (topic.intro) {
      parts.push(`<p class="help-modal-intro">${escapeHtml(frenchTypography(topic.intro)).replace(/\n/g, "<br>")}</p>`);
    }
    if (topic.steps.length) {
      parts.push(`<ol class="help-modal-steps">${topic.steps
        .map((step) => `<li>${escapeHtml(frenchTypography(step))}</li>`)
        .join("")}</ol>`);
    }
    for (const image of topic.images || []) {
      const caption = frenchTypography(image.caption || "");
      parts.push(`
        <figure class="help-modal-figure">
          <img src="${escapeHtml(image.src)}" alt="${escapeHtml(caption || topic.title)}" title="Cliquer pour agrandir ou réduire" loading="lazy">
          ${caption ? `<figcaption>${escapeHtml(caption)}</figcaption>` : ""}
        </figure>
      `);
    }
    if (topic.sourceUrl) {
      let host = topic.sourceUrl;
      try {
        host = new URL(topic.sourceUrl).hostname.replace(/^www\./, "");
      } catch (_error) {
        // URL relative ou invalide : on affiche le texte tel quel.
      }
      parts.push(`<p class="help-modal-source">Source : <a href="${escapeHtml(topic.sourceUrl)}" target="_blank" rel="noopener">${escapeHtml(host)}</a></p>`);
    }
    const body = modal.querySelector(".help-modal-body");
    body.innerHTML = parts.join("");
    body.scrollTop = 0;

    state.trigger = trigger;
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    modal.querySelector(".help-modal-close").focus();
  }

  function closeHelpModal() {
    if (!state.modal || state.modal.hidden) return;
    state.modal.hidden = true;
    state.modal.setAttribute("aria-hidden", "true");
    if (state.trigger && typeof state.trigger.focus === "function") {
      state.trigger.focus();
    }
    state.trigger = null;
  }

  return {
    open: openHelpModal,
    close: closeHelpModal,
  };
}

window.createAtelierHelpModal = createAtelierHelpModal;
})();
