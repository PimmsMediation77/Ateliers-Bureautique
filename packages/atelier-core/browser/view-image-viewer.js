(() => {
// Visionneuse d'images des exercices : panneau à côté des consignes, zoom et déplacement,
// navigation entre images, galeries et étapes, et fenêtre flottante (Picture-in-Picture).
const { escapeHtml, frenchTypography } = window.AtelierViewHelpers;

class AtelierImageViewer {
  constructor(config = {}) {
    // Liste des étapes de l'exercice (lue pour afficher l'étape en cours dans la visionneuse).
    this.exerciseSteps = config.stepsContainer || null;
    this.imageModal = document.getElementById("image-modal");
    this.imageModalImg = document.getElementById("image-modal-img");
    this.imageModalStage = document.getElementById("image-modal-stage");
    this.imageModalClose = document.getElementById("image-modal-close");
    this.imageModalDetach = document.getElementById("image-modal-detach");
    this.imageModalTabs = document.getElementById("image-modal-tabs");
    this.imageModalPrev = document.getElementById("image-modal-prev");
    this.imageModalNext = document.getElementById("image-modal-next");
    this.imageModalCaption = document.getElementById("image-modal-caption");
    this.imageModalCounter = document.getElementById("image-modal-counter");
    this.imageModalHint = document.getElementById("image-modal-hint");
    this.imageModalToolbar = document.getElementById("image-modal-toolbar");
    this.imageModalZoomLabel = document.getElementById("image-modal-zoom");
    this.imageModalStep = document.getElementById("image-modal-step");
    this.imageModalStepText = document.getElementById("image-modal-step-text");
    this.imageModalStepPrev = document.getElementById("image-modal-step-prev");
    this.imageModalStepNext = document.getElementById("image-modal-step-next");
    this.imageGalleries = {};
    this.modalGalleryKey = "";
    this.modalGalleryIndex = 0;
    this.modalStepIndex = 0;
    this.modalTrigger = null;
    this.viewerExerciseId = "";
    this.viewerZoom = { scale: 1, x: 0, y: 0, width: 0, height: 0 };
    this.viewerPointers = new Map();
    this.viewerGesture = null;
    this.imageViewerPipWindow = null;
    this.imageModalHome = this.imageModal ? this.imageModal.parentElement : null;
    this.imageModalHomeNextSibling = this.imageModal ? this.imageModal.nextSibling : null;
    this.#bindModalEvents();
  }

  // Changement d'exercice : le panneau se ferme ; une fenêtre flottante reste ouverte et suit le nouvel exercice.
  followExercise(exerciseId) {
    if (exerciseId !== this.viewerExerciseId) {
      this.viewerExerciseId = exerciseId;
      this.modalStepIndex = 0;
      this.modalGalleryIndex = 0;
    }
    if (!this.imageViewerPipWindow) this.closeImageModal();
  }

  #bindModalEvents() {
    if (!this.imageModal || !this.imageModalImg || !this.imageModalStage) return;
    if (this.imageModalClose) {
      this.imageModalClose.addEventListener("click", () => {
        if (this.imageViewerPipWindow) this.#attachImageViewer({ reopen: true });
        else this.closeImageModal();
      });
    }
    if (this.imageModalDetach) this.imageModalDetach.addEventListener("click", () => this.#detachImageViewer());
    if (this.imageModalPrev) this.imageModalPrev.addEventListener("click", () => this.#stepModalImage(-1));
    if (this.imageModalNext) this.imageModalNext.addEventListener("click", () => this.#stepModalImage(1));
    if (this.imageModalStepPrev) this.imageModalStepPrev.addEventListener("click", () => this.#setModalStep(this.modalStepIndex - 1));
    if (this.imageModalStepNext) this.imageModalStepNext.addEventListener("click", () => this.#setModalStep(this.modalStepIndex + 1));
    if (this.imageModalTabs) {
      this.imageModalTabs.addEventListener("click", (event) => {
        const tab = event.target.closest("[data-gallery]");
        if (!tab) return;
        this.modalGalleryKey = tab.getAttribute("data-gallery");
        this.modalGalleryIndex = 0;
        this.#renderModalImage();
      });
    }
    if (this.imageModalToolbar) {
      this.imageModalToolbar.addEventListener("click", (event) => {
        const button = event.target.closest("[data-zoom]");
        if (!button) return;
        this.#hideViewerHint();
        const action = button.getAttribute("data-zoom");
        if (action === "in") this.#zoomViewerBy(1.4);
        if (action === "out") this.#zoomViewerBy(1 / 1.4);
        if (action === "width") this.#fitViewerWidth();
        if (action === "page") this.#fitViewerPage();
      });
    }

    const stage = this.imageModalStage;
    this.imageModalImg.addEventListener("load", () => this.#initViewerImage());
    this.imageModalImg.addEventListener("dragstart", (event) => event.preventDefault());
    stage.addEventListener("pointerdown", (event) => this.#onViewerPointerDown(event));
    stage.addEventListener("pointermove", (event) => this.#onViewerPointerMove(event));
    stage.addEventListener("pointerup", (event) => this.#onViewerPointerUp(event, false));
    stage.addEventListener("pointercancel", (event) => this.#onViewerPointerUp(event, true));
    stage.addEventListener("wheel", (event) => this.#onViewerWheel(event), { passive: false });

    document.addEventListener("keydown", (event) => {
      if (!this.imageViewerPipWindow) this.#handleViewerKey(event);
    });
    window.addEventListener("resize", () => {
      if (!this.imageViewerPipWindow) this.#refitViewer();
    });
    // Retour arrière du navigateur ou changement de page : le panneau ne doit pas rester affiché.
    window.addEventListener("hashchange", () => {
      // En quittant l'exercice, l'étape en cours repartira de 1 à la prochaine ouverture.
      if (!/^#exercise\//.test(window.location.hash)) this.viewerExerciseId = "";
      if (!this.imageViewerPipWindow) this.closeImageModal();
    });
    // Étape en cours : un clic sur une étape de la liste la sélectionne, le rappel de la visionneuse suit.
    if (this.exerciseSteps) {
      this.exerciseSteps.addEventListener("click", (event) => {
        if (event.target.closest("button, a, [data-step-help]")) return;
        const selection = window.getSelection ? String(window.getSelection() || "").trim() : "";
        if (selection) return; // l'apprenant sélectionne du texte à copier
        const item = event.target.closest("li");
        const index = this.#getStepItems().indexOf(item);
        if (index >= 0) this.#setModalStep(index);
      });
    }
    this.#updateDetachState();
  }

  openImageModal(galleryKey, index = 0, trigger = null) {
    const gallery = this.imageGalleries[galleryKey];
    if (!gallery || !gallery.items.length || !this.imageModal || !this.imageModalImg) return;
    this.modalGalleryKey = galleryKey;
    this.modalGalleryIndex = Math.max(0, Math.min(gallery.items.length - 1, Number(index) || 0));
    if (this.imageViewerPipWindow) {
      // Fenêtre flottante déjà ouverte : elle affiche l'image choisie, sans masquer l'exercice.
      this.#renderModalImage();
      return;
    }
    this.modalTrigger = trigger;
    this.imageModal.hidden = false;
    this.imageModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("image-viewer-open");
    if (this.imageModalHint) this.imageModalHint.hidden = false;
    this.#renderModalImage();
    this.renderModalStep();
    if (this.imageModalClose) this.imageModalClose.focus({ preventScroll: true });
  }

  closeImageModal() {
    if (!this.imageModal || !this.imageModalImg) return;
    if (this.imageViewerPipWindow) {
      this.#attachImageViewer({ reopen: false });
      return;
    }
    const wasOpen = !this.imageModal.hidden;
    this.imageModal.hidden = true;
    this.imageModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("image-viewer-open");
    this.imageModalImg.removeAttribute("src");
    this.imageModalImg.alt = "";
    this.viewerZoom.width = 0;
    this.viewerPointers.clear();
    this.viewerGesture = null;
    if (wasOpen && this.modalTrigger && this.modalTrigger.isConnected) {
      this.modalTrigger.focus({ preventScroll: true });
    }
    this.modalTrigger = null;
  }

  #stepModalImage(delta) {
    const gallery = this.imageGalleries[this.modalGalleryKey];
    if (!gallery) return;
    const nextIndex = Math.max(0, Math.min(gallery.items.length - 1, this.modalGalleryIndex + delta));
    if (nextIndex === this.modalGalleryIndex) return;
    this.modalGalleryIndex = nextIndex;
    this.#renderModalImage();
  }

  #renderModalImage() {
    const gallery = this.imageGalleries[this.modalGalleryKey];
    const item = gallery && gallery.items[this.modalGalleryIndex];
    if (!item || !this.imageModalImg) return;

    // URL absolue : l'image reste valide une fois la visionneuse déplacée dans la fenêtre flottante.
    const src = new URL(item.src, document.baseURI).href;
    this.viewerZoom.width = 0;
    this.imageModalImg.style.visibility = "hidden";
    this.imageModalImg.alt = item.alt || "Aperçu";
    if (this.imageModalImg.src !== src) this.imageModalImg.src = src;
    if (this.imageModalImg.complete && this.imageModalImg.naturalWidth) this.#initViewerImage();

    if (this.imageModalCaption) {
      this.imageModalCaption.textContent = String(item.caption || "").trim() || gallery.label;
    }
    if (this.imageModalTabs) {
      const keys = ["enonce", "result", "extra"].filter((key) => this.imageGalleries[key]);
      this.imageModalTabs.hidden = keys.length < 2;
      this.imageModalTabs.innerHTML = keys
        .map((key) => `<button type="button" class="image-viewer-tab" data-gallery="${key}" aria-pressed="${key === this.modalGalleryKey ? "true" : "false"}">${escapeHtml(this.imageGalleries[key].label)}</button>`)
        .join("");
    }
    const total = gallery.items.length;
    const hasMultiple = total > 1;
    if (this.imageModalPrev) {
      this.imageModalPrev.hidden = !hasMultiple;
      this.imageModalPrev.disabled = this.modalGalleryIndex <= 0;
    }
    if (this.imageModalNext) {
      this.imageModalNext.hidden = !hasMultiple;
      this.imageModalNext.disabled = this.modalGalleryIndex >= total - 1;
    }
    if (this.imageModalCounter) {
      this.imageModalCounter.hidden = !hasMultiple;
      this.imageModalCounter.textContent = hasMultiple ? `${this.modalGalleryIndex + 1} / ${total}` : "";
    }
  }

  // Rappel de l'étape : les consignes restent lisibles pendant qu'on regarde l'image.
  #getStepItems() {
    if (!this.exerciseSteps) return [];
    return Array.from(this.exerciseSteps.children).filter((node) => node.tagName === "LI");
  }

  #getViewerSteps() {
    return this.#getStepItems().map((li) => {
      const source = (li.querySelector(".steps-instruction") || li).cloneNode(true);
      for (const node of source.querySelectorAll(".step-help-btn, pre")) node.remove();
      return source.textContent.replace(/\s+/g, " ").trim();
    });
  }

  #setModalStep(index) {
    this.modalStepIndex = index;
    this.renderModalStep();
  }

  #highlightCurrentStep() {
    for (const [index, li] of this.#getStepItems().entries()) {
      const current = index === this.modalStepIndex;
      li.classList.toggle("is-current-step", current);
      if (current) li.setAttribute("aria-current", "step");
      else li.removeAttribute("aria-current");
    }
  }

  renderModalStep() {
    const steps = this.#getViewerSteps();
    this.modalStepIndex = Math.max(0, Math.min(steps.length - 1, this.modalStepIndex));
    this.#highlightCurrentStep();
    if (!this.imageModalStep || !this.imageModalStepText) return;
    if (!steps.length) {
      this.imageModalStep.hidden = true;
      return;
    }
    this.imageModalStep.hidden = false;
    this.imageModalStepText.innerHTML = `<strong>Étape ${this.modalStepIndex + 1}/${steps.length}</strong> ${escapeHtml(frenchTypography(steps[this.modalStepIndex]))}`;
    if (this.imageModalStepPrev) this.imageModalStepPrev.disabled = this.modalStepIndex <= 0;
    if (this.imageModalStepNext) this.imageModalStepNext.disabled = this.modalStepIndex >= steps.length - 1;
  }

  // ---- Zoom et déplacement (transform sur l'image, ancré sur le point visé) ----

  #initViewerImage() {
    const img = this.imageModalImg;
    if (!img.naturalWidth) return;
    this.viewerZoom.width = img.naturalWidth;
    this.viewerZoom.height = img.naturalHeight;
    img.style.width = `${img.naturalWidth}px`;
    img.style.visibility = "";
    this.#fitViewerWidth();
  }

  #viewerFitScales() {
    const pad = 12;
    const stage = this.imageModalStage;
    const width = Math.min(2, Math.max(0.02, (stage.clientWidth - pad * 2) / this.viewerZoom.width));
    const page = Math.min(width, Math.max(0.02, (stage.clientHeight - pad * 2) / this.viewerZoom.height));
    return { width, page };
  }

  #fitViewerWidth() {
    if (!this.viewerZoom.width) return;
    Object.assign(this.viewerZoom, { scale: this.#viewerFitScales().width, x: 0, y: 12, mode: "width" });
    this.#clampViewer();
  }

  #fitViewerPage() {
    if (!this.viewerZoom.width) return;
    Object.assign(this.viewerZoom, { scale: this.#viewerFitScales().page, mode: "page" });
    this.#clampViewer();
  }

  #refitViewer() {
    if (!this.viewerZoom.width || !this.imageModal || this.imageModal.hidden) return;
    if (this.viewerZoom.mode === "width") this.#fitViewerWidth();
    else if (this.viewerZoom.mode === "page") this.#fitViewerPage();
    else this.#clampViewer();
  }

  #zoomViewerAt(scale, pointX, pointY) {
    const zoom = this.viewerZoom;
    if (!zoom.width) return;
    const fit = this.#viewerFitScales();
    const nextScale = Math.min(Math.max(3, fit.width * 5), Math.max(fit.page, scale));
    const ratio = nextScale / zoom.scale;
    zoom.x = pointX - (pointX - zoom.x) * ratio;
    zoom.y = pointY - (pointY - zoom.y) * ratio;
    zoom.scale = nextScale;
    zoom.mode = "free";
    this.#clampViewer();
  }

  #zoomViewerBy(factor) {
    const stage = this.imageModalStage;
    this.#zoomViewerAt(this.viewerZoom.scale * factor, stage.clientWidth / 2, stage.clientHeight / 2);
  }

  #clampViewer() {
    const zoom = this.viewerZoom;
    const stage = this.imageModalStage;
    if (!zoom.width || !stage) return;
    const pad = 12;
    const stageWidth = stage.clientWidth;
    const stageHeight = stage.clientHeight;
    const width = zoom.width * zoom.scale;
    const height = zoom.height * zoom.scale;
    zoom.x = width + pad * 2 <= stageWidth ? (stageWidth - width) / 2 : Math.min(pad, Math.max(stageWidth - width - pad, zoom.x));
    zoom.y = height + pad * 2 <= stageHeight ? (stageHeight - height) / 2 : Math.min(pad, Math.max(stageHeight - height - pad, zoom.y));
    this.imageModalImg.style.transform = `translate(${zoom.x}px, ${zoom.y}px) scale(${zoom.scale})`;
    stage.classList.toggle("is-zoomed", zoom.scale > this.#viewerFitScales().width * 1.05);
    if (this.imageModalZoomLabel) this.imageModalZoomLabel.textContent = `${Math.round(zoom.scale * 100)} %`;
  }

  #viewerPoint(event) {
    const rect = this.imageModalStage.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  #hideViewerHint() {
    if (this.imageModalHint) this.imageModalHint.hidden = true;
  }

  #onViewerPointerDown(event) {
    if (event.button > 0 || !this.viewerZoom.width) return;
    this.#hideViewerHint();
    try {
      this.imageModalStage.setPointerCapture(event.pointerId);
    } catch (_error) {
      /* capture indisponible */
    }
    const point = this.#viewerPoint(event);
    this.viewerPointers.set(event.pointerId, point);
    if (this.viewerPointers.size === 1) {
      this.viewerGesture = { startX: point.x, startY: point.y, x: this.viewerZoom.x, y: this.viewerZoom.y, moved: false, pinch: null };
    } else if (this.viewerPointers.size === 2 && this.viewerGesture) {
      const [a, b] = [...this.viewerPointers.values()];
      this.viewerGesture.pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y) || 1, scale: this.viewerZoom.scale };
      this.viewerGesture.moved = true;
    }
  }

  #onViewerPointerMove(event) {
    const gesture = this.viewerGesture;
    if (!gesture || !this.viewerPointers.has(event.pointerId)) return;
    const point = this.#viewerPoint(event);
    this.viewerPointers.set(event.pointerId, point);
    if (gesture.pinch && this.viewerPointers.size >= 2) {
      const [a, b] = [...this.viewerPointers.values()];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      this.#zoomViewerAt(gesture.pinch.scale * distance / gesture.pinch.distance, (a.x + b.x) / 2, (a.y + b.y) / 2);
      return;
    }
    const dx = point.x - gesture.startX;
    const dy = point.y - gesture.startY;
    if (!gesture.moved && Math.hypot(dx, dy) < 5) return;
    gesture.moved = true;
    this.imageModalStage.classList.add("is-grabbing");
    this.viewerZoom.x = gesture.x + dx;
    this.viewerZoom.y = gesture.y + dy;
    this.viewerZoom.mode = "free";
    this.#clampViewer();
  }

  #onViewerPointerUp(event, cancelled) {
    const gesture = this.viewerGesture;
    if (!gesture || !this.viewerPointers.has(event.pointerId)) return;
    const wasSingle = this.viewerPointers.size === 1;
    this.viewerPointers.delete(event.pointerId);
    if (this.viewerPointers.size < 2) gesture.pinch = null;
    if (this.viewerPointers.size === 1) {
      const [rest] = [...this.viewerPointers.values()];
      Object.assign(gesture, { startX: rest.x, startY: rest.y, x: this.viewerZoom.x, y: this.viewerZoom.y });
      return;
    }
    this.imageModalStage.classList.remove("is-grabbing");
    this.viewerGesture = null;
    if (!wasSingle || gesture.moved || cancelled) return;
    // Simple clic : zoom à l'endroit cliqué, ou retour à la largeur si l'image est déjà agrandie.
    const point = this.#viewerPoint(event);
    const fitWidth = this.#viewerFitScales().width;
    if (this.viewerZoom.scale > fitWidth * 1.05) {
      this.#zoomViewerAt(fitWidth, point.x, point.y);
      this.viewerZoom.mode = "width";
    } else {
      this.#zoomViewerAt(Math.max(1, fitWidth * 2.5), point.x, point.y);
    }
  }

  #onViewerWheel(event) {
    if (!this.viewerZoom.width) return;
    event.preventDefault();
    this.#hideViewerHint();
    if (event.ctrlKey || event.metaKey) {
      // Ctrl + molette, ou pincement sur pavé tactile : zoom sous le pointeur.
      const point = this.#viewerPoint(event);
      this.#zoomViewerAt(this.viewerZoom.scale * Math.exp(-event.deltaY * 0.0025), point.x, point.y);
      return;
    }
    this.viewerZoom.x -= event.deltaX;
    this.viewerZoom.y -= event.deltaY;
    this.viewerZoom.mode = "free";
    this.#clampViewer();
  }

  #handleViewerKey(event) {
    if (!this.imageModal || this.imageModal.hidden) return;
    switch (event.key) {
      case "Escape":
        this.closeImageModal();
        break;
      case "ArrowLeft":
        this.#stepModalImage(-1);
        break;
      case "ArrowRight":
        this.#stepModalImage(1);
        break;
      case "+":
      case "=":
        this.#zoomViewerBy(1.4);
        break;
      case "-":
        this.#zoomViewerBy(1 / 1.4);
        break;
      case "0":
        this.#fitViewerWidth();
        break;
      default:
        return;
    }
    event.preventDefault();
  }

  // ---- Fenêtre flottante (Document Picture-in-Picture) ----

  #updateDetachState() {
    const detached = Boolean(this.imageViewerPipWindow);
    if (this.imageModal) this.imageModal.classList.toggle("is-detached", detached);
    if (this.imageModalDetach) this.imageModalDetach.hidden = detached || !("documentPictureInPicture" in window);
    if (this.imageModalClose) {
      this.imageModalClose.textContent = detached ? "Ramener dans l'appli" : "← Retour à l'exercice";
    }
  }

  async #detachImageViewer() {
    if (this.imageViewerPipWindow || !("documentPictureInPicture" in window)) return;
    let pipWindow;
    try {
      pipWindow = await window.documentPictureInPicture.requestWindow({ width: 440, height: 620 });
    } catch (_error) {
      if (this.imageModalDetach) this.imageModalDetach.hidden = true;
      return;
    }
    this.imageViewerPipWindow = pipWindow;
    const pipDocument = pipWindow.document;
    pipDocument.title = document.title;
    for (const node of document.querySelectorAll('link[rel="stylesheet"], style')) {
      const copy = node.cloneNode(true);
      if (node.tagName === "LINK") copy.href = node.href;
      pipDocument.head.appendChild(copy);
    }
    pipDocument.body.classList.add("image-viewer-pip");
    document.body.classList.remove("image-viewer-open");
    pipDocument.body.appendChild(this.imageModal);
    pipWindow.addEventListener("pagehide", () => this.#attachImageViewer({ reopen: false }));
    pipWindow.addEventListener("keydown", (event) => this.#handleViewerKey(event));
    pipWindow.addEventListener("resize", () => this.#refitViewer());
    this.#updateDetachState();
    if (this.modalTrigger && this.modalTrigger.isConnected) this.modalTrigger.focus({ preventScroll: true });
    this.#renderModalImage();
    this.renderModalStep();
  }

  #attachImageViewer({ reopen }) {
    const pipWindow = this.imageViewerPipWindow;
    if (!pipWindow) return;
    this.imageViewerPipWindow = null;
    if (this.imageModalHome) this.imageModalHome.insertBefore(this.imageModal, this.imageModalHomeNextSibling);
    if (!pipWindow.closed) pipWindow.close();
    this.#updateDetachState();
    if (reopen && this.imageGalleries[this.modalGalleryKey]) {
      document.body.classList.add("image-viewer-open");
      this.#renderModalImage();
      this.renderModalStep();
      if (this.imageModalClose) this.imageModalClose.focus({ preventScroll: true });
      return;
    }
    this.closeImageModal();
  }

  // Changement d'exercice ou d'onglet pendant que l'image est détachée : la fenêtre suit.
  refreshDetachedViewer() {
    if (!this.imageViewerPipWindow) return;
    const key = this.imageGalleries[this.modalGalleryKey]
      ? this.modalGalleryKey
      : ["result", "enonce", "extra"].find((candidate) => this.imageGalleries[candidate]);
    if (!key) {
      this.#attachImageViewer({ reopen: false });
      return;
    }
    if (key !== this.modalGalleryKey) {
      this.modalGalleryKey = key;
      this.modalGalleryIndex = 0;
    }
    this.modalGalleryIndex = Math.min(this.modalGalleryIndex, this.imageGalleries[key].items.length - 1);
    this.#renderModalImage();
    this.renderModalStep();
  }
}

window.AtelierImageViewer = AtelierImageViewer;
})();
