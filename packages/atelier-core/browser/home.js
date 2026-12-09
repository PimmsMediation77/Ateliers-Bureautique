(() => {
const HOME_STATES = {
  empty: { kicker: "Aucun exercice en cours", startLabel: "Voir les thèmes" },
  first: { kicker: "Votre premier exercice", startLabel: "Commencer" },
  "in-progress": { kicker: "Exercice en cours", startLabel: "Continuer l'exercice" },
  next: { kicker: "Prochain exercice", startLabel: "Commencer l'exercice" },
  "new-theme": { kicker: "Nouveau thème 🎉", startLabel: "Commencer l'exercice" },
  "all-done": { kicker: "Bravo, atelier terminé 🎉", startLabel: "Revoir les thèmes" },
};

function getHomeState(model, summary, lastExercise, resumeExercise) {
  if (!resumeExercise) return "empty";
  if (summary.total > 0 && summary.completed >= summary.total) return "all-done";
  if (lastExercise && lastExercise.id === resumeExercise.id && !model.getIsDone(resumeExercise.id)) return "in-progress";
  if (summary.completed === 0) return "first";
  if (lastExercise && lastExercise.moduleId !== resumeExercise.moduleId) return "new-theme";
  return "next";
}

// Fil « vous êtes ici » : position de l'exercice conseillé dans son thème.
function buildThemeTrail(model, resumeExercise, state) {
  if (!resumeExercise || typeof model.getExercisesByTheme !== "function") return null;
  const list = model.getExercisesByTheme(resumeExercise.moduleId) || [];
  const index = list.findIndex((ex) => ex.id === resumeExercise.id);
  if (index < 0) return null;
  return {
    name: resumeExercise.moduleName || "",
    position: index + 1,
    total: list.length,
    steps: list.map((ex) => ({
      id: ex.id,
      num: ex.num,
      title: ex.title,
      done: model.getIsDone(ex.id),
      current: state !== "all-done" && ex.id === resumeExercise.id,
    })),
  };
}

// Accueil tant que personne n'est identifié : pas de faux « Chargement… » ni de progression vide.
const GUEST_STATES = {
  none: {
    kicker: "Bienvenue !",
    headline: () => "Pour commencer, indiquez qui vous êtes.",
    startLabel: "Je m'identifie",
    startIcon: "👤",
  },
  reauth: {
    kicker: "Reprendre mon atelier",
    headline: (firstName) => (firstName
      ? `Bonjour ${firstName} ! Cliquez pour retrouver votre progression.`
      : "Bonjour ! Cliquez pour retrouver votre progression."),
    startLabel: "Reprendre mon atelier",
    startIcon: "▶",
    otherLabel: "Ce n'est pas moi",
  },
  // Dossiers mémorisés oubliés car le navigateur ne répondait plus : on les fait rechoisir.
  reselect: {
    kicker: "Reprendre mon atelier",
    headline: (firstName) => `${firstName ? `Bonjour ${firstName} ! ` : ""}Pour continuer, choisissez à nouveau votre dossier (une seule fois).`,
    startLabel: "Choisir mon dossier",
    startIcon: "📁",
    otherLabel: "Ce n'est pas moi",
  },
  // La demande d'accès au dossier ne s'est pas affichée (souvent : Chrome l'a rendue « discrète »
  // après plusieurs refus). Elle reste en attente jusqu'au rechargement de la page.
  blocked: {
    kicker: "Accès au dossier bloqué",
    headline: () => "Le navigateur n'a pas affiché sa demande d'accès. Cliquez sur « Recharger la page », "
      + "puis à nouveau sur « Reprendre mon atelier ».",
    hint: "Si cela recommence : cliquez sur l'icône à gauche de l'adresse du site, "
      + "puis sur « Réinitialiser les autorisations », et rechargez la page.",
    startLabel: "Recharger la page",
    startIcon: "🔄",
    startAction: "reload",
  },
  // Ouvert en file:// : l'accès aux dossiers est impossible, quel que soit le navigateur.
  file: {
    kicker: "Atelier ouvert depuis un fichier",
    headline: () => "Ainsi, votre progression ne peut pas être enregistrée. Ouvrez l'atelier depuis son adresse en ligne.",
    startLabel: "",
    startIcon: "",
  },
  unsupported: {
    kicker: "Navigateur non compatible",
    headline: () => "Ce navigateur ne permet pas d'enregistrer votre progression. Utilisez Edge ou Chrome.",
    startLabel: "",
    startIcon: "",
  },
};

function createAtelierHomeRuntime(config = {}) {
  const persistenceRuntime = config.persistenceRuntime;
  const view = config.view;
  const model = config.model;
  const getGuestState = typeof config.getGuestState === "function" ? config.getGuestState : () => null;

  return {
    render() {
      persistenceRuntime.persistUiState({ page: "home" });
      view.showPage("home");
      const guest = getGuestState();
      if (guest && GUEST_STATES[guest.mode] && typeof view.renderHomeGuest === "function") {
        const def = GUEST_STATES[guest.mode];
        view.renderHomeGuest({
          mode: guest.mode,
          kicker: def.kicker,
          headline: def.headline(guest.firstName || ""),
          startLabel: def.startLabel,
          startIcon: def.startIcon,
          otherLabel: def.otherLabel || "",
          hint: def.hint || "",
          startAction: def.startAction || "",
        });
        return;
      }
      const summary = model.getSummary();
      const lastExercise = model.getLastExercise();
      const resumeExercise = model.getResumeExercise();
      const state = getHomeState(model, summary, lastExercise, resumeExercise);

      let exerciseLabel = "";
      let headline = "Choisissez un exercice dans les thèmes.";
      if (state === "all-done") {
        headline = `Vous avez terminé les ${summary.total} exercices.`;
      } else if (resumeExercise) {
        exerciseLabel = `Exercice ${resumeExercise.num}`;
        headline = resumeExercise.title;
      }

      view.renderHome({
        ...summary,
        state,
        kicker: HOME_STATES[state].kicker,
        startLabel: HOME_STATES[state].startLabel,
        exerciseLabel,
        headline,
        levels: typeof model.getLevelSteps === "function" ? model.getLevelSteps() : [],
        learnerLevel: typeof model.getLearnerLevel === "function" ? model.getLearnerLevel() : null,
        theme: buildThemeTrail(model, resumeExercise, state),
      });
    },
  };
}

window.createAtelierHomeRuntime = createAtelierHomeRuntime;
})();
