(() => {
// Reprise du dernier exercice depuis n'importe quel poste (script Google, voir cloud-resume/README.md).
// Désactivée tant que deployment-config.json ne fournit pas cloudResume.endpoint.
function createAtelierCloudResumeRuntime(config = {}) {
  const model = config.model;
  const appName = config.appName || "";
  const getDeploymentConfig = typeof config.getDeploymentConfig === "function"
    ? config.getDeploymentConfig
    : () => null;

  // Dernier état « dossier|exercice|terminé » connu du script distant (évite les envois en double).
  let signature = "";
  // Exercices terminés déjà signalés au tableau de bord : seuls les nouveaux vont dans le journal.
  let reportedCompleted = new Set();

  function getCompletedIds() {
    return model.progress && Array.isArray(model.progress.completedIds) ? model.progress.completedIds : [];
  }

  // Exercices terminés depuis le dernier envoi, avec le niveau de l'exercice et l'avis (sans commentaire).
  function takeNewlyCompleted() {
    const fresh = getCompletedIds().filter((id) => !reportedCompleted.has(id));
    fresh.forEach((id) => reportedCompleted.add(id));
    return fresh.map((id) => {
      const exercise = typeof model.getExerciseById === "function" ? model.getExerciseById(id) : null;
      const feedback = typeof model.getExerciseFeedback === "function" ? model.getExerciseFeedback(id) : null;
      return {
        exerciseId: id,
        level: exercise && Number(exercise.level) > 0 ? Number(exercise.level) : 0,
        autonomy: feedback ? feedback.autonomy || "" : "",
        difficulty: feedback ? feedback.difficulty || "" : "",
      };
    });
  }

  function getConfig() {
    const deploymentConfig = getDeploymentConfig();
    const cfg = deploymentConfig && deploymentConfig.cloudResume;
    const endpoint = cfg && typeof cfg.endpoint === "string" ? cfg.endpoint.trim() : "";
    if (!/^https:\/\//i.test(endpoint) || typeof window.fetch !== "function") return null;
    const timeoutMs = Number(cfg.timeoutMs) > 0 ? Number(cfg.timeoutMs) : 5000;
    return { endpoint, timeoutMs };
  }

  function getFolderName(session) {
    return session && session.rootHandle && session.rootHandle.name
      ? String(session.rootHandle.name).trim()
      : "";
  }

  function buildSignature(session) {
    const folderName = getFolderName(session);
    const exercise = model.getLastExercise();
    if (!folderName || !exercise) return "";
    return `${folderName}|${exercise.id}|${model.getIsDone(exercise.id) ? 1 : 0}`;
  }

  return {
    // L'état courant sert de référence : seuls les changements ultérieurs sont envoyés.
    markSynced(session) {
      signature = buildSignature(session);
      reportedCompleted = new Set(getCompletedIds());
    },

    push(session) {
      const cfg = getConfig();
      if (!cfg || !session) return;
      const nextSignature = buildSignature(session);
      if (!nextSignature || nextSignature === signature) return;
      signature = nextSignature;

      const exercise = model.getLastExercise();
      const completedNow = takeNewlyCompleted();
      const payload = {
        app: appName,
        folderName: getFolderName(session),
        exerciseId: exercise.id,
        exerciseNum: String(exercise.num ?? ""),
        exerciseTitle: String(exercise.title || ""),
        done: model.getIsDone(exercise.id),
        // Tableau de bord /admin : le script remplace le nom du dossier par un code avant de les ranger.
        stats: typeof model.getDashboardStats === "function" ? model.getDashboardStats() : null,
        completedNow,
      };
      // text/plain + no-cors : requête simple, sans pré-vérification CORS (non gérée par Apps Script).
      window.fetch(cfg.endpoint, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
        keepalive: true,
      }).catch(() => {
        if (signature === nextSignature) signature = "";
        completedNow.forEach((item) => reportedCompleted.delete(item.exerciseId));
      });
    },

    // À l'ouverture d'un dossier : bilan du tableau de bord et historique des exercices terminés
    // (rattrapage ; le script ignore ceux déjà connus). Ne touche pas à la reprise du dernier
    // exercice, pour ne pas écraser un état plus récent venu d'un autre poste.
    // Résout true si la requête est partie, false sinon.
    async pushSnapshot(session) {
      const cfg = getConfig();
      const folderName = getFolderName(session);
      if (!cfg || !folderName || typeof model.getDashboardStats !== "function") return false;
      const payload = {
        type: "snapshot",
        app: appName,
        folderName,
        stats: model.getDashboardStats(),
        history: typeof model.getCompletionHistory === "function" ? model.getCompletionHistory() : [],
      };
      try {
        await window.fetch(cfg.endpoint, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
        });
        return true;
      } catch {
        return false;
      }
    },

    // Envoie un avis de fin d'exercice, sans aucune donnée personnelle (ni dossier, ni commentaire,
    // ni date). `previous` : avis déjà envoyé pour cet exercice, que le script retire de ses compteurs.
    // Résout true si la requête est partie (réponse opaque en no-cors), false sinon.
    async pushFeedback(entry, previous) {
      const cfg = getConfig();
      if (!cfg || !entry || !entry.exerciseId) return false;
      const answer = (source) => ({
        difficulty: source.difficulty,
        clarity: source.clarity,
        autonomy: source.autonomy,
      });
      const payload = {
        type: "feedback",
        app: appName,
        exerciseId: entry.exerciseId,
        ...answer(entry),
        previous: previous && previous.remote === true ? answer(previous) : null,
      };
      try {
        await window.fetch(cfg.endpoint, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload),
          keepalive: true,
        });
        return true;
      } catch {
        return false;
      }
    },

    // Renvoie { exercise, done } si l'état distant est plus récent que la progression locale et
    // apporte quelque chose (autre exercice, ou même exercice terminé ailleurs) ; sinon null.
    // N'applique rien : c'est au contrôleur de le faire.
    async fetchRemoteExercise(session, localUpdatedAt) {
      const cfg = getConfig();
      const folderName = getFolderName(session);
      if (!cfg || !folderName) return null;

      const url = new URL(cfg.endpoint);
      url.searchParams.set("app", appName);
      url.searchParams.set("dossier", folderName);

      const abort = typeof AbortController === "function" ? new AbortController() : null;
      const timer = abort ? setTimeout(() => abort.abort(), cfg.timeoutMs) : null;
      let data = null;
      try {
        const response = await window.fetch(url.toString(), {
          method: "GET",
          cache: "no-store",
          signal: abort ? abort.signal : undefined,
        });
        if (!response.ok) return null;
        data = await response.json();
      } finally {
        if (timer) clearTimeout(timer);
      }

      const entry = data && data.entry;
      if (!entry || typeof entry.exerciseId !== "string") return null;
      const exercise = model.getExerciseById(entry.exerciseId);
      if (!exercise) return null;
      const remoteUpdatedAt = typeof entry.updatedAt === "string" ? entry.updatedAt : "";
      if (localUpdatedAt && remoteUpdatedAt && remoteUpdatedAt <= localUpdatedAt) return null;
      const done = entry.done === true;
      const current = model.getLastExercise();
      if (current && current.id === exercise.id && (!done || model.getIsDone(exercise.id))) return null;
      return { exercise, done };
    },
  };
}

window.createAtelierCloudResumeRuntime = createAtelierCloudResumeRuntime;
})();
