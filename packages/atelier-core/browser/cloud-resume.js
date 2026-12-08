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
    },

    push(session) {
      const cfg = getConfig();
      if (!cfg || !session) return;
      const nextSignature = buildSignature(session);
      if (!nextSignature || nextSignature === signature) return;
      signature = nextSignature;

      const exercise = model.getLastExercise();
      const payload = {
        app: appName,
        folderName: getFolderName(session),
        exerciseId: exercise.id,
        exerciseNum: String(exercise.num ?? ""),
        exerciseTitle: String(exercise.title || ""),
        done: model.getIsDone(exercise.id),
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
      });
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
