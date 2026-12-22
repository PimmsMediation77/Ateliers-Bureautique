(() => {
// Reprise du dernier exercice depuis n'importe quel poste (script Google, voir cloud-resume/README.md).
// Désactivée tant que deployment-config.json ne fournit pas cloudResume.endpoint.

// Poste de travail, pour le « Dernier poste » de /admin. Une page web ne peut pas lire le nom du PC :
// chaque navigateur reçoit un code au hasard (« P-4F2A »), gardé dans son stockage local (non
// synchronisé par le compte Google). Le numéro interne du poste se donne une fois en ouvrant
// l'adresse avec « ?poste=12 » (ou « ?poste= » pour revenir au code). Même clé et même règle dans
// pages/index.html : les ateliers et la page d'accueil sont sur le même site.
const WORKSTATION_KEY = "atelier-poste";
const WORKSTATION_ID_PATTERN = /^P-[0-9A-F]{4}$/;

function cleanWorkstationLabel(value) {
  return String(value || "").replace(/[\u0000-\u001f<>]/g, "").replace(/\s+/g, " ").trim().slice(0, 30);
}

function newWorkstationId() {
  const bytes = new Uint8Array(2);
  if (window.crypto && typeof window.crypto.getRandomValues === "function") window.crypto.getRandomValues(bytes);
  else bytes.forEach((_, index) => { bytes[index] = Math.floor(Math.random() * 256); });
  return `P-${[...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
}

function resolveWorkstation() {
  let storage = null;
  try {
    storage = window.localStorage || null;
  } catch {
    storage = null;
  }
  let data = null;
  try {
    data = JSON.parse((storage && storage.getItem(WORKSTATION_KEY)) || "null");
  } catch {
    data = null;
  }
  if (!data || !WORKSTATION_ID_PATTERN.test(data.id)) data = { id: newWorkstationId(), label: "" };
  data.label = cleanWorkstationLabel(data.label);

  const location = window.location;
  if (location && typeof URLSearchParams === "function") {
    const params = new URLSearchParams(location.search || "");
    if (params.has("poste")) {
      data.label = cleanWorkstationLabel(params.get("poste"));
      // Retiré de l'adresse : un favori synchronisé ne renommerait pas les autres postes.
      params.delete("poste");
      const query = params.toString();
      try {
        window.history.replaceState(window.history.state, "", `${location.pathname}${query ? `?${query}` : ""}${location.hash || ""}`);
      } catch {
        // Adresse inchangée : sans conséquence.
      }
    }
  }
  try {
    if (storage) storage.setItem(WORKSTATION_KEY, JSON.stringify({ id: data.id, label: data.label }));
  } catch {
    // Stockage indisponible : le code ne vaut que pour cette page.
  }
  return data;
}

function createAtelierCloudResumeRuntime(config = {}) {
  const model = config.model;
  const appName = config.appName || "";
  const getDeploymentConfig = typeof config.getDeploymentConfig === "function"
    ? config.getDeploymentConfig
    : () => null;
  const workstation = resolveWorkstation();
  const workstationName = workstation.label || workstation.id;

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
        poste: workstationName,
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
        poste: workstationName,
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
