(() => {
const {
  escapeHtml,
  frenchTypography,
  getThemeColors,
  pickTrailWindow,
  formatProgressLine,
  renderProgressRing,
  renderLevelScale,
  getThemeStateLabel,
  getExerciseLevelName,
  renderLevelBadge,
  formatLearnerLevelProgress,
} = window.AtelierViewHelpers;

class AtelierView {
  constructor() {
    this.navButtons = Array.from(document.querySelectorAll(".nav-btn"));
    this.pages = {
      home: document.getElementById("page-home"),
      themes: document.getElementById("page-themes"),
      affinity: document.getElementById("page-affinity"),
      exercise: document.getElementById("page-exercise"),
      progress: document.getElementById("page-progress"),
      profile: document.getElementById("page-profile"),
    };

    this.homeKicker = document.getElementById("home-kicker");
    this.homeTrailWrap = document.getElementById("home-trail-wrap");
    this.homeThemeName = document.getElementById("home-theme-name");
    this.homeThemePosition = document.getElementById("home-theme-position");
    this.homeTrail = document.getElementById("home-trail");
    this.homeExerciseLabel = document.getElementById("home-exercise-label");
    this.homeExerciseHeadline = document.getElementById("home-exercise-headline");
    this.homeStartBtn = document.getElementById("home-start-btn");
    this.homeOtherLink = document.getElementById("home-other-link");
    this.homeProgressLine = document.getElementById("home-progress-line");
    this.homeProgressRing = document.getElementById("home-progress-ring");
    this.homeProgressLevel = document.getElementById("home-progress-level");
    this.homeLevelScale = document.getElementById("home-level-scale");
    this.homeLearnerLevel = document.getElementById("home-learner-level");

    this.themesAffinityList = document.getElementById("themes-affinity-list");
    this.affinityTitle = document.getElementById("affinity-title");
    this.affinitySubtitle = document.getElementById("affinity-subtitle");
    this.affinityThemeList = document.getElementById("affinity-theme-list");

    this.exerciseStatusPill = document.getElementById("exercise-status-pill");
    this.exerciseTitle = document.getElementById("exercise-title");
    this.exerciseThemeLine = document.getElementById("exercise-theme-line");
    this.exerciseLevelBadge = document.getElementById("exercise-level-badge");
    this.exerciseDescription = document.getElementById("exercise-description");
    this.exercisePreambleWrap = document.getElementById("exercise-preamble-wrap");
    this.exerciseInstructionsWrap = document.getElementById("exercise-instructions-wrap");
    this.exerciseCriteriaWrap = document.getElementById("exercise-criteria-wrap");
    this.exerciseSteps = document.getElementById("exercise-steps");
    this.exerciseStepsPreamble = document.getElementById("exercise-steps-preamble");
    this.exerciseStepsTabs = document.getElementById("exercise-steps-tabs");
    this.exerciseCriteria = document.getElementById("exercise-criteria");
    this.exerciseWorkFileBtn = document.getElementById("exercise-workfile-btn");
    this.exerciseDownloadBtn = document.getElementById("exercise-download-btn");
    this.exerciseFilesActions = this.exerciseWorkFileBtn ? this.exerciseWorkFileBtn.parentElement : null;
    this.exercisePickWorkFileBtn = document.getElementById("exercise-pick-workfile-btn");
    this.exerciseOpenWorkFileBtn = document.getElementById("exercise-open-workfile-btn");
    this.exerciseWorkFileStatus = document.getElementById("exercise-workfile-status");
    this.exerciseImagesGrid = document.querySelector("#page-exercise .images-grid");
    this.exerciseEnonceCaption = document.getElementById("exercise-enonce-caption");
    this.exerciseResultCaption = document.getElementById("exercise-result-caption");
    this.exerciseEnonceImages = document.getElementById("exercise-enonce-images");
    this.exerciseResultImages = document.getElementById("exercise-result-images");
    this.exerciseExtraWrap = document.getElementById("exercise-extra-wrap");
    this.exerciseExtraImages = document.getElementById("exercise-extra-images");
    this.exercisePrevBtn = document.getElementById("exercise-prev-btn");
    this.exerciseNextBtn = document.getElementById("exercise-next-btn");
    this.exerciseToggleDoneBtn = document.getElementById("exercise-toggle-done-btn");
    this.exerciseBreadcrumb = document.getElementById("exercise-breadcrumb");
    this.exerciseThemeProgress = document.getElementById("exercise-theme-progress");
    this.exerciseThemeProgressBar = document.getElementById("exercise-theme-progress-bar");
    this.exerciseSaveNudge = document.getElementById("exercise-save-nudge");
    this.activeExerciseTabIndex = 0;
    this.currentExerciseVm = null;

    this.progressView = window.createAtelierProgressView({ documentRef: document, windowRef: window });
    this.progressUserPath = document.getElementById("progress-user-path");
    this.progressStatus = document.getElementById("progress-file-status");
    this.runtimeStatus = document.getElementById("runtime-status");
    this.headerUserBadge = document.getElementById("header-user-badge");
    this.headerUserName = this.headerUserBadge ? this.headerUserBadge.querySelector(".header-user-name") : null;
    this.headerRuntimeStatus = document.getElementById("header-runtime-status");

    // Visionneuse d'images : panneau sur toute la fenêtre de l'appli (pensé pour l'écran partagé appli | Word),
    // avec zoom à l'endroit cliqué et possibilité de « détacher » l'image dans une fenêtre flottante
    // (Document Picture-in-Picture, Chrome 116+) qui reste au-dessus de Word.
    this.imageViewer = new window.AtelierImageViewer({ stepsContainer: this.exerciseSteps });

    this.helpModal = window.createAtelierHelpModal({ documentRef: document });
    if (this.exerciseSteps) {
      this.exerciseSteps.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-step-help]");
        if (!trigger) return;
        const topic = this.#findStepHelpTopicById(trigger.getAttribute("data-step-help"));
        if (topic) this.openHelpModal(topic, trigger);
      });
    }
  }

  setActiveNav(pageName) {
    for (const btn of this.navButtons) {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === pageName);
    }
  }

  showPage(pageName) {
    for (const [key, section] of Object.entries(this.pages)) {
      section.classList.toggle("active", key === pageName);
    }
    const navPage = pageName === "exercise" || pageName === "affinity" ? "themes" : pageName;
    this.setActiveNav(navPage);
    if (pageName !== "exercise") this.setClicFallbackExercise(null);
  }

  // Pied de page de secours (index.html) : page Clic-formation de l'exercice ouvert, sinon sommaire de l'atelier.
  setClicFallbackExercise(exercise) {
    const link = typeof document !== "undefined" ? document.getElementById("clic-fallback-link") : null;
    if (!link) return;
    const pageUrl = exercise && exercise.pageUrl ? exercise.pageUrl : "";
    const href = pageUrl || link.getAttribute("data-home-href") || link.getAttribute("href");
    const label = pageUrl
      ? `Accéder à l'exercice ${exercise.num} original sur clic-formation.net`
      : (link.getAttribute("data-home-label") || "Clic-formation");
    link.setAttribute("href", href);
    link.textContent = `${label} ↗`;
  }

  // Accueil sans utilisateur prêt : une seule carte, un seul bouton, pas de carte progrès.
  renderHomeGuest(vm) {
    this.#setHomeProgressCardHidden(true);
    this.homeTrailWrap.hidden = true;
    this.homeTrail.innerHTML = "";
    this.homeKicker.textContent = vm.kicker || "";
    this.homeExerciseLabel.textContent = "";
    this.homeExerciseLabel.hidden = true;
    this.homeExerciseHeadline.textContent = frenchTypography(vm.headline || "");
    this.homeStartBtn.hidden = !vm.startLabel;
    this.homeStartBtn.textContent = vm.startLabel || "";
    if (vm.startIcon) this.homeStartBtn.setAttribute("data-icon", vm.startIcon);
    this.homeOtherLink.hidden = !vm.otherLabel;
    this.homeOtherLink.textContent = vm.otherLabel || "";
    this.homeOtherLink.setAttribute("href", "#home");
    this.homeOtherLink.setAttribute("data-guest-action", vm.otherLabel ? "switch-user" : "");
    if (vm.startAction) {
      this.homeStartBtn.setAttribute("data-guest-action", vm.startAction);
    } else {
      this.homeStartBtn.removeAttribute("data-guest-action");
    }
    this.setHomeHint(vm.hint || "");
  }

  // Attente visible pendant l'ouverture du dossier (demande d'autorisation du navigateur).
  setHomeBusy(busy, hint = "") {
    if (!this.homeStartBtn) return;
    this.homeStartBtn.disabled = Boolean(busy);
    if (busy) {
      this.homeStartBtn.setAttribute("aria-busy", "true");
    } else {
      this.homeStartBtn.removeAttribute("aria-busy");
    }
    if (busy) {
      this.setHomeHint(hint, "wait");
      return;
    }
    // N'efface que le message d'attente : l'accueil a pu afficher entre-temps une aide durable.
    const current = typeof document !== "undefined" ? document.getElementById("home-wait-hint") : null;
    if (current && current.getAttribute("data-kind") === "wait") this.setHomeHint("");
  }

  setHomeHint(text, kind = "info") {
    const actions = this.homeStartBtn ? this.homeStartBtn.closest(".home-actions") : null;
    if (!actions || typeof document === "undefined") return;
    let hint = document.getElementById("home-wait-hint");
    if (!hint) {
      if (!text) return;
      hint = document.createElement("p");
      hint.id = "home-wait-hint";
      hint.className = "home-wait-hint";
      hint.setAttribute("role", "status");
      hint.setAttribute("aria-live", "polite");
      actions.insertAdjacentElement("afterend", hint);
    }
    hint.textContent = frenchTypography(text || "");
    hint.setAttribute("data-kind", text ? kind : "");
    hint.hidden = !text;
  }

  #setHomeProgressCardHidden(hidden) {
    const card = this.homeProgressLine ? this.homeProgressLine.closest(".home-progress-card") : null;
    // Style en ligne : `.progress-overview-card.home-progress-card` impose son display à [hidden].
    if (card) card.style.display = hidden ? "none" : "";
  }

  renderHome(vm) {
    // Remet l'accueil normal si l'état « invité » avait été affiché auparavant.
    this.#setHomeProgressCardHidden(false);
    this.homeStartBtn.hidden = false;
    this.homeStartBtn.setAttribute("data-icon", "▶");
    this.homeOtherLink.textContent = "Choisir un autre exercice →";
    this.homeOtherLink.setAttribute("href", "#themes");
    this.homeOtherLink.removeAttribute("data-guest-action");
    this.homeStartBtn.removeAttribute("data-guest-action");
    this.setHomeHint("");

    this.homeKicker.textContent = vm.kicker || "";
    this.homeExerciseLabel.textContent = vm.exerciseLabel || "";
    this.homeExerciseLabel.hidden = !vm.exerciseLabel;
    this.homeExerciseHeadline.textContent = frenchTypography(vm.headline || "");
    this.homeStartBtn.textContent = vm.startLabel || "Commencer";
    this.homeOtherLink.hidden = vm.state === "all-done" || vm.state === "empty";

    this.homeProgressLine.textContent = frenchTypography(formatProgressLine(vm));
    if (this.homeProgressRing) this.homeProgressRing.innerHTML = renderProgressRing(vm.percent);
    if (this.homeProgressLevel) this.homeProgressLevel.textContent = vm.level || "";
    if (this.homeLevelScale) this.homeLevelScale.innerHTML = renderLevelScale(vm.levels, vm.level);
    this.#renderHomeLearnerLevel(vm.learnerLevel);

    const theme = vm.theme;
    this.homeTrailWrap.hidden = !theme;
    if (!theme) {
      this.homeTrail.innerHTML = "";
      return;
    }
    const hasCurrent = theme.steps.some((step) => step.current);
    this.homeThemeName.textContent = frenchTypography(`Thème : ${theme.name}`);
    this.homeThemePosition.textContent = hasCurrent ? `${theme.position} sur ${theme.total}` : "Thème terminé ✓";
    this.homeTrail.innerHTML = pickTrailWindow(theme.steps)
      .map((step) => {
        if (step.gap) {
          return `<li class="home-trail-item is-gap" aria-hidden="true"><span class="home-trail-dot">…</span></li>`;
        }
        const status = step.current ? "à faire maintenant" : step.done ? "terminé" : "à venir";
        const label = `Exercice ${step.num} – ${step.title} (${status})`;
        const classes = ["home-trail-item"];
        if (step.done) classes.push("is-done");
        if (step.current) classes.push("is-current");
        return `
          <li class="${classes.join(" ")}" title="${escapeHtml(label)}"${step.current ? ' aria-current="step"' : ""}>
            <span class="home-trail-dot" aria-hidden="true"></span>
            <span class="home-trail-sr">${escapeHtml(label)}</span>
            ${step.current ? '<span class="home-trail-here" aria-hidden="true"><span class="home-trail-arrow">▲</span><span class="home-trail-here-text">vous êtes ici</span></span>' : ""}
          </li>`;
      })
      .join("");
  }

  renderAffinityOverview(vm) {
    if (!vm.groups.length) {
      this.themesAffinityList.innerHTML = `<div class="empty">Aucune catégorie disponible.</div>`;
      return;
    }

    this.themesAffinityList.innerHTML = vm.groups
      .map((group) => {
        const colors = getThemeColors(group.id);
        return `
        <button class="affinity-card" type="button" data-action="open-affinity" data-affinity-id="${escapeHtml(group.id)}">
          <div class="affinity-card-visual" style="--affinity-accent:${colors.accent};--affinity-soft:${colors.soft};--affinity-progress:${group.percent || 0}%;">
            <span class="affinity-card-percent">${group.percent || 0}%</span>
          </div>
          <div class="affinity-card-content">
          <h3 class="affinity-card-title">${escapeHtml(group.label)}</h3>
          <p class="affinity-card-subtitle">${escapeHtml(group.subtitle)}</p>
          <p class="affinity-card-count">${group.completedExercises || 0}/${group.totalExercises} exercices</p>
          <p class="affinity-card-state">${getThemeStateLabel(group.percent || 0)}</p>
          <div class="affinity-mini-track" aria-hidden="true">
            <div class="affinity-mini-fill" style="width:${group.percent || 0}%"></div>
          </div>
          </div>
        </button>
      `;
      })
      .join("");
  }

  renderAffinityPage(vm) {
    this.affinityTitle.textContent = vm.affinity.label;
    this.affinitySubtitle.textContent = vm.affinity.subtitle;

    if (!vm.cards.length) {
      this.affinityThemeList.innerHTML = `<div class="empty">Aucun thème disponible.</div>`;
      return;
    }

    this.affinityThemeList.innerHTML = vm.cards
      .map(
        (card) => `
        <section class="theme-block ${card.open ? "open" : ""}">
          <button class="theme-block-header" data-action="toggle-theme" data-affinity-id="${escapeHtml(vm.affinity.id)}" data-theme-id="${escapeHtml(card.id)}" aria-expanded="${card.open ? "true" : "false"}">
            <span class="theme-block-title">${escapeHtml(card.name)}</span>
            <span class="theme-block-meta">${card.done}/${card.total} (${card.percent}%)</span>
            <span class="theme-block-arrow">${card.open ? "▾" : "▸"}</span>
          </button>
          <div class="theme-block-body">
            <div class="exercise-list">
              ${card.rows.length
            ? card.rows
              .map(
                (row) => `
                      <div
                        class="exercise-row clickable ${row.done ? "done" : ""}"
                        data-action="open-exercise"
                        data-id="${row.id}"
                        data-hover-label="${row.done ? "Refaire l'exercice" : "Lancer l'exercice"}"
                        role="button"
                        tabindex="0"
                        aria-label="Ouvrir l'exercice ${row.num} ${escapeHtml(row.title)}${getExerciseLevelName(row.level) ? `, niveau ${escapeHtml(getExerciseLevelName(row.level))}` : ""}"
                      >
                        <div>
                          <p class="exercise-row-title">Exercice ${row.num}${renderLevelBadge(row.level)}</p>
                          <p class="exercise-row-sub">${escapeHtml(row.title)}</p>
                        </div>
                        <div class="exercise-row-actions">
                          <button class="btn has-icon ${row.done ? "done" : ""}" data-icon="${row.done ? "\u2713" : "\u25CB"}" data-action="toggle-done" data-id="${row.id}">
                            ${row.done ? "Fait" : "\u00E0 faire"}
                          </button>
                        </div>
                      </div>
                    `,
              )
              .join("")
            : `<div class="empty">Aucun exercice dans ce thème.</div>`
          }
            </div>
          </div>
        </section>
      `,
      )
      .join("");
  }

  renderExercise(vm) {
    this.currentExerciseVm = vm;
    // Changement d'exercice : le panneau se ferme ; une fenêtre flottante reste ouverte et suit le nouvel exercice.
    const exerciseId = vm && vm.exercise ? vm.exercise.id : "";
    this.imageViewer.followExercise(exerciseId);

    // Réinitialiser la section "Préparer l'exercice" immédiatement
    if (this.exerciseWorkFileStatus) this.exerciseWorkFileStatus.textContent = "";
    if (this.exerciseOpenWorkFileBtn) this.exerciseOpenWorkFileBtn.style.display = "none";
    if (this.exercisePickWorkFileBtn) this.exercisePickWorkFileBtn.style.display = "none";

    this.exerciseTitle.textContent = frenchTypography(`Exercice ${vm.exercise.num} - ${vm.exercise.title}`);
    this.exerciseThemeLine.textContent = vm.exercise.moduleName;
    if (this.exerciseLevelBadge) {
      const badge = renderLevelBadge(vm.exercise.level);
      this.exerciseLevelBadge.innerHTML = badge;
      this.exerciseLevelBadge.hidden = !badge;
    }
    this.setClicFallbackExercise(vm.exercise);

    // Fil d'ariane
    if (this.exerciseBreadcrumb) {
      // Vrais liens : le fil d'Ariane est hors des conteneurs écoutés par ui-events.
      const affinityId = encodeURIComponent(vm.affinityId || "");
      const themeId = encodeURIComponent(vm.exercise.moduleId || "");
      const aff = vm.affinityLabel && affinityId
        ? `<a class="breadcrumb-link" href="#affinity/${escapeHtml(affinityId)}">${escapeHtml(vm.affinityLabel)}</a><span class="breadcrumb-sep">&#10095;</span>`
        : "";
      const themeLabel = escapeHtml(vm.exercise.moduleName);
      const theme = affinityId && themeId
        ? `<a class="breadcrumb-link" href="#affinity/${escapeHtml(affinityId)}/${escapeHtml(themeId)}">${themeLabel}</a><span class="breadcrumb-sep">&#10095;</span>`
        : `<span class="breadcrumb-current">${themeLabel}</span><span class="breadcrumb-sep">&#10095;</span>`;
      const home = `<a class="breadcrumb-link" href="#home">Accueil</a><span class="breadcrumb-sep">&#10095;</span>`;
      this.exerciseBreadcrumb.innerHTML = `${home}${aff}${theme}<span class="breadcrumb-current">Exercice ${vm.exercise.num}</span>`;
    }

    // Progression dans le thème
    if (this.exerciseThemeProgress && vm.themeTotal) {
      this.exerciseThemeProgress.textContent = `${vm.themeDone || 0} / ${vm.themeTotal} faits`;
    }
    if (this.exerciseThemeProgressBar && vm.themeTotal) {
      this.exerciseThemeProgressBar.style.width = `${Math.round(((vm.themeDone || 0) / vm.themeTotal) * 100)}%`;
    }

    this.exerciseStatusPill.textContent = vm.done ? "Fait ✓" : "À faire";
    this.exerciseStatusPill.classList.toggle("todo", !vm.done);
    this.exerciseToggleDoneBtn.setAttribute("data-id", vm.exercise.id);

    const preamble = (vm.exercise && vm.exercise.preamble) ? vm.exercise.preamble : "";
    if (this.exercisePreambleWrap) {
      this.exercisePreambleWrap.style.display = preamble ? "" : "none";
    }
    if (this.exerciseStepsPreamble) {
      this.exerciseStepsPreamble.textContent = frenchTypography(preamble);
      this.exerciseStepsPreamble.style.display = preamble ? "" : "none";
    }

    const activeTab = Array.isArray(vm.visuals.tabs) && vm.visuals.tabs.length
      ? vm.visuals.tabs[Math.max(0, Math.min(this.activeExerciseTabIndex, vm.visuals.tabs.length - 1))]
      : null;
    const effectiveSteps = activeTab && Array.isArray(activeTab.instructions) && activeTab.instructions.length
      ? activeTab.instructions
      : (vm.steps || []);
    this.activeExerciseTabIndex = activeTab && vm.visuals.tabs ? vm.visuals.tabs.indexOf(activeTab) : 0;

    if (this.exerciseDescription) {
      const description = this.#getExerciseDescription(vm.exercise, effectiveSteps);
      this.exerciseDescription.textContent = frenchTypography(description);
      this.exerciseDescription.style.display = description ? "" : "none";
    }

    this.#renderExerciseSteps(vm.exercise, effectiveSteps);

    if (this.exerciseInstructionsWrap) {
      this.exerciseInstructionsWrap.style.display = effectiveSteps.length ? "" : "none";
    }

    if (this.exerciseCriteria) {
      const criteria = Array.isArray(vm.exercise.criteria) ? vm.exercise.criteria.filter(Boolean) : [];
      this.exerciseCriteria.innerHTML = criteria.map((item) => `<li>${escapeHtml(frenchTypography(item))}</li>`).join("");
      if (this.exerciseCriteriaWrap) {
        this.exerciseCriteriaWrap.style.display = criteria.length ? "" : "none";
      }
    }

    const workFileUrl = vm.exercise.workFileUrl || "";
    if (this.exerciseWorkFileBtn && workFileUrl) {
      this.exerciseWorkFileBtn.href = workFileUrl;
      this.exerciseWorkFileBtn.download = this.#getExerciseDownloadFileName(vm.exercise, workFileUrl, {
        typeLabel: "fichier-travail",
      });
      this.exerciseWorkFileBtn.style.display = "";
    } else if (this.exerciseWorkFileBtn) {
      this.exerciseWorkFileBtn.removeAttribute("href");
      this.exerciseWorkFileBtn.removeAttribute("download");
      this.exerciseWorkFileBtn.style.display = "none";
    }
    if (vm.exercise.downloadUrl) {
      this.exerciseDownloadBtn.href = vm.exercise.downloadUrl;
      const downloadLabel = vm.exercise.downloadLabel
        || (workFileUrl ? "Télécharger le 2ᵉ fichier" : "Télécharger le fichier");
      this.exerciseDownloadBtn.textContent = downloadLabel;
      this.exerciseDownloadBtn.download = this.#getExerciseDownloadFileName(vm.exercise, vm.exercise.downloadUrl, {
        typeLabel: vm.exercise.downloadLabel || (workFileUrl ? "fichier-annexe-2" : "fichier-annexe"),
      });
      this.exerciseDownloadBtn.style.display = "";
    } else {
      this.exerciseDownloadBtn.removeAttribute("href");
      this.exerciseDownloadBtn.removeAttribute("download");
      this.exerciseDownloadBtn.style.display = "none";
    }
    this.#renderExtraDownloadButtons(vm.exercise.extraDownloadUrls || []);

    const extraDownloads = vm.exercise.extraDownloadUrls || [];
    const hasFiles = Boolean(
      workFileUrl
      || vm.exercise.downloadUrl
      || (extraDownloads.length > 0),
    );
    const filesCard = document.getElementById("exercise-files-card");
    if (filesCard) filesCard.style.display = hasFiles ? "" : "none";

    // « Activer la modification » ne concerne que le fichier de travail (éventuellement zippé)
    // ou une annexe Office, pas des images seules (l'apprenant crée alors un document vierge).
    const officeHint = filesCard ? filesCard.querySelector("[class^='exercise-'][class$='-hint']") : null;
    if (officeHint) {
      const annexUrls = [vm.exercise.downloadUrl, ...extraDownloads.map((item) => item && item.url)];
      const hasOfficeFile = Boolean(workFileUrl)
        || annexUrls.some((url) => /\.(docx?|xlsx?|xlsm|pptx?)(\?|#|$)/i.test(url || ""));
      officeHint.style.display = hasOfficeFile ? "" : "none";
    }

    this.exerciseEnonceCaption.textContent = frenchTypography(vm.exercise.imageEnonceCaption || "Énoncé");
    this.exerciseResultCaption.textContent = frenchTypography(vm.exercise.imageResultatCaption || "Résultat attendu");

    this.#renderImageGroup(
      this.exerciseEnonceImages,
      vm.visuals.enonceImages,
      "Image énoncé",
      "Pas d'image d'énoncé sur la source.",
    );
    const hasTabs = Array.isArray(vm.visuals.tabs) && vm.visuals.tabs.length > 0;
    const activeResultImages = hasTabs && activeTab ? (activeTab.resultImages || []) : vm.visuals.resultImages;
    this.#renderImageGroup(
      this.exerciseResultImages,
      activeResultImages,
      "Image résultat attendu",
      "Pas d'image de résultat sur la source.",
    );
    this.#renderExerciseTabs(vm.visuals.tabs || []);
    this.#renderExtraImages(vm.visuals.extraImages || []);
    this.#syncImagesGridLayout();
    this.imageViewer.refreshDetachedViewer();

    this.exercisePrevBtn.disabled = !vm.prevId;
    this.exerciseNextBtn.disabled = !vm.nextId;
    this.exercisePrevBtn.setAttribute("data-target-id", vm.prevId || "");
    this.exerciseNextBtn.setAttribute("data-target-id", vm.nextId || "");
    this.setExerciseWorkFileState(vm.workFile || null);
  }

  #formatStep(step) {
    const text = String(step || "").trim();
    const formatMultiline = (value) => escapeHtml(frenchTypography(value)).replace(/\n/g, "<br>");
    const colonIndex = text.indexOf(":");
    if (colonIndex <= 0) return formatMultiline(text);

    const label = text.slice(0, colonIndex).trim();
    if (!label) return formatMultiline(text);

    // Ne mettre en gras que les vrais "labels" courts (ex: "Police", "Titre",
    // "Élément 1"), pas les phrases longues générées automatiquement
    // (ex: "Construisez la structure ... à partir de cet objectif:").
    // Sans ce garde-fou, une phrase complète en gras suivie du contenu
    // donne l'impression visuelle de deux éléments distincts.
    const wordCount = label.split(/\s+/).filter(Boolean).length;
    const looksLikeLabel = label.length <= 30 && wordCount <= 4;

    const rest = text.slice(colonIndex + 1).trimStart();
    if (!looksLikeLabel) {
      // Phrase longue suivie de son contenu : on saute une ligne après les
      // deux-points pour bien séparer visuellement l'objectif du contenu,
      // sans pour autant le mettre en gras (ce n'est pas un vrai "label").
      if (!rest) return formatMultiline(text);
      return `${formatMultiline(`${label} :`)}<br>${formatMultiline(rest)}`;
    }
    if (!rest) return `<strong>${escapeHtml(label)}&nbsp;:</strong>`;
    return `<strong>${escapeHtml(label)}&nbsp;:</strong> ${formatMultiline(rest)}`;
  }

  #formatStepForExercise(exercise, step) {
    const raw = String(step || "").trim();
    if (exercise && exercise.id === "ex-010") {
      const normalized = raw
        .replace(/[💾"]/g, "")
        .replace(/\s+/g, " ")
        .trim()
        .toLowerCase();
      if (normalized === "le raccourci clavier pour enregistrer rapidement est ctrl+s") {
        return "<strong>💾 Le raccourci clavier pour enregistrer rapidement est ctrl+s 💾</strong>";
      }
    }
    return this.#formatStep(step);
  }

  // Une étape est reliée à une fiche d'aide quand son libellé (texte avant « : »)
  // correspond à une entrée `stepHelp` de l'exercice.
  #findStepHelpTopic(exercise, step) {
    const entries = exercise && Array.isArray(exercise.stepHelp) ? exercise.stepHelp : [];
    if (!entries.length) return null;
    const text = String(step || "").trim();
    const colonIndex = text.indexOf(":");
    const label = (colonIndex > 0 ? text.slice(0, colonIndex) : text).trim().toLowerCase();
    const match = entries.find((entry) => String(entry.label || "").trim().toLowerCase() === label);
    return match ? match.topic : null;
  }

  #findStepHelpTopicById(topicId) {
    const exercise = this.currentExerciseVm ? this.currentExerciseVm.exercise : null;
    const entries = exercise && Array.isArray(exercise.stepHelp) ? exercise.stepHelp : [];
    const match = entries.find((entry) => entry.topic && entry.topic.id === topicId);
    return match ? match.topic : null;
  }

  #renderStepHelpButton(exercise, step) {
    const topic = this.#findStepHelpTopic(exercise, step);
    if (!topic) return "";
    return ` <button type="button" class="step-help-btn" data-step-help="${escapeHtml(topic.id)}" aria-haspopup="dialog" title="${escapeHtml(frenchTypography(topic.title))}">Détails</button>`;
  }

  // Fenêtre d'aide des étapes : voir view-help-modal.js.
  openHelpModal(topic, trigger = null) {
    this.helpModal.open(topic, trigger);
  }

  closeHelpModal() {
    this.helpModal.close();
  }

  #formatStepPlain(step) {
    const text = String(step || "").trim();
    return escapeHtml(frenchTypography(text)).replace(/\n/g, "<br>");
  }

  #isParagraphOnlyExercise(exercise, steps) {
    if (!exercise) return false;
    // Si le JSON dit explicitement "active le mode paragraphe", on renvoie true
    if (exercise.paragraphMode === true) {
      if (!Array.isArray(steps)) return false;
      return steps.map((line) => String(line || "").trim()).filter(Boolean).length >= 1;
    }
    // Par défaut, pour tous les autres exercices, cela renverra false
    // et l'application affichera les puces (<li>)
    return false;
  }

  #renderImageGroup(containerEl, images, altPrefix, emptyMessage) {
    const figure = containerEl.closest(".image-card");
    const existingEmpty = figure.querySelector(".image-empty");
    if (existingEmpty) existingEmpty.remove();

    const unique = [];
    const seen = new Set();
    for (const item of images || []) {
      const src = typeof item === "string" ? item : item && item.src;
      if (!src || seen.has(src)) continue;
      seen.add(src);
      unique.push({
        src,
        caption: typeof item === "object" && item ? String(item.caption || "") : "",
      });
    }
    const galleryKey = containerEl === this.exerciseEnonceImages ? "enonce" : "result";
    if (!unique.length) {
      delete this.imageViewer.imageGalleries[galleryKey];
      containerEl.innerHTML = "";
      figure.classList.remove("empty");
      figure.style.display = "none";
      return;
    }

    figure.style.display = "";
    figure.classList.remove("empty");
    containerEl.innerHTML = unique
      .map(
        (image, idx) => `
        <button class="image-thumb" type="button" data-zoom-src="${escapeHtml(image.src)}" title="Cliquer pour agrandir">
          <img src="${escapeHtml(image.src)}" alt="${escapeHtml(image.caption || `${altPrefix} ${idx + 1}`)}">
          <span class="image-thumb-hint">🔍 Cliquer pour agrandir</span>
        </button>
      `,
      )
      .join("");

    const buttons = Array.from(containerEl.querySelectorAll("button[data-zoom-src]"));
    const captionEl = galleryKey === "enonce" ? this.exerciseEnonceCaption : this.exerciseResultCaption;
    this.imageViewer.imageGalleries[galleryKey] = {
      label: (captionEl && captionEl.textContent.trim()) || (galleryKey === "enonce" ? "Énoncé" : "Résultat attendu"),
      items: unique.map((image, idx) => ({
        src: image.src,
        alt: image.caption || `${altPrefix} ${idx + 1}`,
        caption: image.caption || "",
      })),
    };
    for (const [index, btn] of buttons.entries()) {
      btn.addEventListener("click", () => this.openImageModal(galleryKey, index, btn));
      btn.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          this.openImageModal(galleryKey, index, btn);
        }
      });
    }
  }

  #renderExtraImages(images) {
    const unique = [...new Set((images || []).filter(Boolean))];
    if (!unique.length) {
      delete this.imageViewer.imageGalleries.extra;
      this.exerciseExtraWrap.style.display = "none";
      this.exerciseExtraImages.innerHTML = "";
      return;
    }
    this.exerciseExtraWrap.style.display = "";
    this.exerciseExtraImages.innerHTML = unique
      .map(
        (src, idx) => `
        <button class="extra-image" type="button" data-zoom-src="${escapeHtml(src)}" title="Cliquer pour agrandir">
          <img src="${escapeHtml(src)}" alt="Image illustrative ${idx + 1}">
          <span class="image-thumb-hint">🔍 Cliquer pour agrandir</span>
        </button>
      `,
      )
      .join("");
    const buttons = Array.from(this.exerciseExtraImages.querySelectorAll("button[data-zoom-src]"));
    this.imageViewer.imageGalleries.extra = {
      label: "Images illustratives",
      items: unique.map((src, idx) => ({
        src,
        alt: `Image illustrative ${idx + 1}`,
        caption: "",
      })),
    };
    for (const [index, btn] of buttons.entries()) {
      btn.addEventListener("click", () => this.openImageModal("extra", index, btn));
      btn.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          this.openImageModal("extra", index, btn);
        }
      });
    }
  }

  #renderExtraDownloadButtons(downloads) {
    if (!this.exerciseFilesActions) return;

    const oldButtons = this.exerciseFilesActions.querySelectorAll(".exercise-extra-download");
    for (const node of oldButtons) node.remove();

    const items = Array.isArray(downloads) ? downloads.filter((item) => item && item.url) : [];
    for (const item of items) {
      const link = document.createElement("a");
      link.className = "btn has-icon exercise-extra-download";
      link.dataset.icon = "⬇";
      link.target = "_blank";
      link.rel = "noopener";
      link.href = item.url;
      link.textContent = item.label || "Télécharger un fichier";
      link.download = this.#getExerciseDownloadFileName(this.currentExerciseVm && this.currentExerciseVm.exercise, item.url, {
        typeLabel: item.label || "fichier-annexe",
      });
      this.exerciseFilesActions.insertBefore(link, this.exercisePickWorkFileBtn || null);
    }
  }

  #renderExerciseTabs(tabs) {
    if (!this.exerciseStepsTabs) return;
    const items = Array.isArray(tabs) ? tabs.filter(Boolean) : [];
    if (!items.length) {
      this.exerciseStepsTabs.innerHTML = "";
      this.exerciseStepsTabs.style.display = "none";
      this.activeExerciseTabIndex = 0;
      return;
    }
    this.activeExerciseTabIndex = Math.max(0, Math.min(this.activeExerciseTabIndex, items.length - 1));

    const tabButtons = items.map((tab, index) => `
      <button
        type="button"
        class="exercise-tab-btn${index === this.activeExerciseTabIndex ? " active" : ""}"
        id="exercise-tab-${escapeHtml(tab.id)}"
        role="tab"
        aria-selected="${index === this.activeExerciseTabIndex ? "true" : "false"}"
        tabindex="${index === this.activeExerciseTabIndex ? "0" : "-1"}"
      >${escapeHtml(frenchTypography(tab.title))}</button>
    `).join("");
    this.exerciseStepsTabs.innerHTML = `
      <div class="exercise-tab-list" role="tablist" aria-label="Variantes de l'exercice">${tabButtons}</div>
    `;
    this.exerciseStepsTabs.style.display = "";

    const buttons = Array.from(this.exerciseStepsTabs.querySelectorAll(".exercise-tab-btn"));
    const activateTab = (index, focus = false) => {
      this.activeExerciseTabIndex = index;
      this.imageViewer.modalStepIndex = 0;
      buttons.forEach((button, btnIndex) => {
        const active = btnIndex === index;
        button.classList.toggle("active", active);
        button.setAttribute("aria-selected", active ? "true" : "false");
        button.setAttribute("tabindex", active ? "0" : "-1");
        if (active && focus) button.focus();
      });
      this.#renderExerciseSteps(this.currentExerciseVm ? this.currentExerciseVm.exercise : null, items[index].instructions || []);
      if (this.exerciseInstructionsWrap) {
        this.exerciseInstructionsWrap.style.display = (items[index].instructions || []).length ? "" : "none";
      }
      this.#renderImageGroup(
        this.exerciseResultImages,
        items[index].resultImages || [],
        "Image résultat attendu",
        "Pas d'image de résultat sur la source.",
      );
      this.#syncImagesGridLayout();
      this.imageViewer.refreshDetachedViewer();
    };

    buttons.forEach((button, index) => {
      button.addEventListener("click", () => activateTab(index));
      button.addEventListener("keydown", (event) => {
        if (event.key === "Home") {
          event.preventDefault();
          activateTab(0, true);
          return;
        }
        if (event.key === "End") {
          event.preventDefault();
          activateTab(buttons.length - 1, true);
          return;
        }
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const nextIndex = (index + delta + buttons.length) % buttons.length;
        activateTab(nextIndex, true);
      });
    });
  }

  #renderExerciseSteps(exercise, steps) {
    const paragraphOnly = this.#isParagraphOnlyExercise(exercise, steps || []);
    const formatStep = (step) => this.#formatStepForExercise(exercise, step);
    this.exerciseSteps.classList.remove("steps-copy-mode", "steps-paragraph-mode", "steps-has-copy");
    if (paragraphOnly) {
      const lines = (steps || [])
        .map((line) => String(line || "").trim())
        .filter(Boolean);
      const text = lines.length
        ? lines.map((line) => `${formatStep(line)}${this.#renderStepHelpButton(exercise, line)}`).join("<br>")
        : "Reproduisez le document en suivant l'énoncé.";
      this.exerciseSteps.classList.add("steps-paragraph-mode");
      this.exerciseSteps.innerHTML = `<p class="steps-paragraph-text">${text}</p>`;
      return;
    }

    const normalizedSteps = (steps || []).map((step) => String(step || "").trim()).filter(Boolean);
    const markerPattern = /^texte\s+à\s+copier\/coller\s*:?\s*$/i;
    const copyIntroPattern = /(texte\s+à\s+copier\/coller|copier-coller\s+(?:le|la|ce)?\s*(?:texte|liste)|copier-coller\s+ce\s+texte)/i;
    const numberedStepPattern = /^\d+\./;
    let hasCopyBlock = false;
    const items = [];

    for (let i = 0; i < normalizedSteps.length; i += 1) {
      const line = normalizedSteps[i];
      const lineParts = line.split("\n").map((part) => part.trim()).filter(Boolean);

      if (copyIntroPattern.test(lineParts[0] || "") && lineParts.length > 1) {
        hasCopyBlock = true;
        items.push(`
          <li class="copy-step">
            <p class="steps-instruction">${this.#formatStepPlain(lineParts[0])}</p>
            <pre class="steps-copy-block">${escapeHtml(lineParts.slice(1).join("\n"))}</pre>
          </li>
        `);
        continue;
      }

      if (markerPattern.test(line)) {
        const copyLines = [];
        let j = i + 1;
        while (j < normalizedSteps.length) {
          const next = normalizedSteps[j];
          if (numberedStepPattern.test(next)) break;
          copyLines.push(next);
          j += 1;
        }

        if (copyLines.length) {
          hasCopyBlock = true;
          items.push(`
            <li class="copy-step">
              <p class="steps-instruction">${this.#formatStepPlain(line)}</p>
              <pre class="steps-copy-block">${escapeHtml(copyLines.join("\n"))}</pre>
            </li>
          `);
          i = j - 1;
          continue;
        }
      }

      if (copyIntroPattern.test(line)) {
        const copyLines = [];
        let j = i + 1;
        while (j < normalizedSteps.length) {
          const next = normalizedSteps[j];
          if (numberedStepPattern.test(next)) break;
          copyLines.push(next);
          j += 1;
        }

        if (copyLines.length >= 2) {
          hasCopyBlock = true;
          items.push(`
            <li class="copy-step">
              <p class="steps-instruction">${this.#formatStepPlain(line)}</p>
              <pre class="steps-copy-block">${escapeHtml(copyLines.join("\n"))}</pre>
            </li>
          `);
          i = j - 1;
          continue;
        }
      }

      items.push(`<li>${formatStep(line)}${this.#renderStepHelpButton(exercise, line)}</li>`);
    }

    if (hasCopyBlock) this.exerciseSteps.classList.add("steps-has-copy");
    this.exerciseSteps.innerHTML = items.length
      ? items.join("")
      : "<li>Reproduisez le document en suivant l'énoncé.</li>";
    this.imageViewer.renderModalStep();
  }

  #syncImagesGridLayout() {
    if (!this.exerciseImagesGrid) return;
    const cards = Array.from(this.exerciseImagesGrid.querySelectorAll(".image-card"));
    const visibleCards = cards.filter((card) => card.style.display !== "none");

    this.exerciseImagesGrid.classList.toggle("single-image-block", visibleCards.length === 1);
    for (const card of cards) {
      card.classList.remove("single-image-card");
    }
    if (visibleCards.length === 1) {
      visibleCards[0].classList.add("single-image-card");
    }

    // Aucun visuel (ni énoncé, ni résultat, ni image illustrative) : la carte « Aperçu » est masquée.
    const previewCard = this.exerciseImagesGrid.closest(".card");
    if (previewCard) {
      const hasExtra = Boolean(this.exerciseExtraWrap && this.exerciseExtraWrap.style.display !== "none");
      previewCard.style.display = visibleCards.length > 0 || hasExtra ? "" : "none";
    }
  }

  // Page « Mes progrès » et notification de fin d'exercice : voir view-progress.js.
  // Ligne « Mon niveau » de l'accueil : pastille du niveau validé, sinon le niveau en cours.
  #renderHomeLearnerLevel(learnerLevel) {
    if (!this.homeLearnerLevel) return;
    const rows = learnerLevel && Array.isArray(learnerLevel.rows) ? learnerLevel.rows : [];
    this.homeLearnerLevel.hidden = !rows.length;
    if (!rows.length) return;
    const { validated, current } = learnerLevel;
    const badge = validated ? ` ${renderLevelBadge(validated.level)}` : " aucun niveau validé";
    const next = current ? escapeHtml(frenchTypography(formatLearnerLevelProgress(current))) : "";
    this.homeLearnerLevel.innerHTML = `<span class="learner-level-line-label">Mon niveau :</span>${badge}<span class="learner-level-line-next">${next}</span>`;
  }

  renderProgress(vm) {
    this.progressView.render(vm);
  }

  renderThemeProgress(rows) {
    this.progressView.renderThemeProgress(rows);
  }

  renderUsabilityReport(report) {
    this.progressView.renderUsabilityReport(report);
  }

  showCompletionToast(vm) {
    this.progressView.showCompletionToast(vm);
  }

  hideCompletionToast() {
    this.progressView.hideCompletionToast();
  }

  renderCurve(series) {
    this.progressView.renderCurve(series);
  }

  setProgressUserPath(message) {
    if (!this.progressUserPath) return;
    this.progressUserPath.textContent = message || "";
  }

  setProgressStatus(message) {
    this.progressStatus.textContent = message || "";
  }

  setRuntimeStatus(message) {
    const text = message || "";
    if (this.runtimeStatus) this.runtimeStatus.textContent = text;
    if (this.headerRuntimeStatus) this.headerRuntimeStatus.textContent = text;
  }

  setHeaderUser(firstName, initials) {
    if (!this.headerUserName) return;
    const safeFirstName = String(firstName || "").trim();
    const safeInitials = String(initials || "").trim();
    if (safeFirstName && safeInitials) {
      this.headerUserName.textContent = `${safeFirstName} (${safeInitials})`;
      return;
    }
    if (safeFirstName) {
      this.headerUserName.textContent = safeFirstName;
      return;
    }
    if (safeInitials) {
      this.headerUserName.textContent = safeInitials;
      return;
    }
    this.headerUserName.textContent = "Non connecté";
  }

  updateStatusTag(isDone) {
    if (!this.exerciseStatusPill) return;
    this.exerciseStatusPill.textContent = isDone ? "Fait ✓" : "À faire";
    this.exerciseStatusPill.classList.toggle("todo", !isDone);
    const id = this.exerciseToggleDoneBtn ? this.exerciseToggleDoneBtn.getAttribute("data-id") : null;
    if (id) this.exerciseToggleDoneBtn.setAttribute("data-id", id);
  }

  updateSaveNudge(isDone) {
    if (!this.exerciseSaveNudge) return;
    this.exerciseSaveNudge.hidden = isDone;
  }

  setExerciseWorkFileState(workFileVm) {
    if (!this.exercisePickWorkFileBtn || !this.exerciseOpenWorkFileBtn || !this.exerciseWorkFileStatus) return;

    const vm = workFileVm && typeof workFileVm === "object" ? workFileVm : {};
    const pickerSupported = vm.pickerSupported !== false;
    const fileName = String(vm.fileName || "").trim();

    this.exercisePickWorkFileBtn.style.display = "none";
    this.exercisePickWorkFileBtn.textContent = "S\u00e9lectionner mon fichier";

    this.exerciseOpenWorkFileBtn.style.display = "none";
    this.exerciseOpenWorkFileBtn.disabled = true;
    this.exerciseOpenWorkFileBtn.textContent = "Ouvrir mon fichier";

    if (!pickerSupported) {
      this.exerciseWorkFileStatus.textContent = "S\u00e9lection du fichier indisponible sur ce navigateur.";
      return;
    }

    if (typeof vm.statusText === "string" && vm.statusText.trim()) {
      this.exerciseWorkFileStatus.textContent = vm.statusText.trim();
      return;
    }

    this.exerciseWorkFileStatus.textContent = fileName
      ? `Fichier attendu : ${fileName}`
      : "";
  }

  // Visionneuse d'images (panneau + fenêtre flottante) : voir view-image-viewer.js.
  openImageModal(galleryKey, index = 0, trigger = null) {
    this.imageViewer.openImageModal(galleryKey, index, trigger);
  }

  closeImageModal() {
    this.imageViewer.closeImageModal();
  }

  #getExerciseDescription(exercise, steps) {
    const description = String(exercise && exercise.description || "").trim();
    if (!description) return "";

    const normalizedDescription = this.#normalizeExerciseText(description);
    const normalizedSteps = Array.isArray(steps)
      ? steps.map((step) => this.#normalizeExerciseText(step)).filter(Boolean)
      : [];

    if (normalizedSteps.includes(normalizedDescription)) {
      return "";
    }

    if (/^telechargez\b/.test(normalizedDescription) && normalizedSteps.some((step) => /^telechargez\b/.test(step))) {
      return "";
    }

    return description;
  }

  #normalizeExerciseText(value) {
    return String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/^\s*[\d]+[\s.-]*/g, "")
      .replace(/^[^\p{L}\p{N}]+/gu, "")
      .replace(/[.!:;]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  #slugifyFilePart(value, fallback) {
    const slug = String(value || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
    return slug || fallback;
  }

  #getExerciseDownloadFileName(exercise, fileUrl, options = {}) {
    const exerciseNumber = Number(exercise && exercise.num);
    const exerciseId = Number.isFinite(exerciseNumber) && exerciseNumber > 0
      ? `ex-${String(exerciseNumber).padStart(3, "0")}`
      : String(exercise && exercise.id ? exercise.id : "")
        .trim()
        .toLowerCase()
        .replace(/^ex-(\d{1,2})$/, (_match, value) => `ex-${String(value).padStart(3, "0")}`)
        .replace(/[^a-z0-9_-]+/g, "-")
        .replace(/^-+|-+$/g, "") || "exercice";
    const modulePart = this.#slugifyFilePart(
      exercise && (exercise.moduleSlug || exercise.moduleName || exercise.moduleId),
      "module",
    );
    const typePart = this.#slugifyFilePart(options.typeLabel || "fichier", "fichier");
    let extension = ".docx";

    try {
      const parsed = new URL(String(fileUrl || ""), window.location.href);
      const lastSegment = parsed.pathname.split("/").filter(Boolean).pop() || "";
      const match = lastSegment.match(/\.[a-z0-9]{2,8}$/i);
      if (match) extension = match[0].toLowerCase();
    } catch {
      // conserver .docx
    }

    return `${exerciseId}-${modulePart}-${typePart}${extension}`;
  }
}

window.AtelierView = AtelierView;
})();
