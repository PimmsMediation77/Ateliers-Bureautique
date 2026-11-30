(() => {
// Progression trouvée dans un autre dossier mémorisé du même utilisateur (local ↔ serveur) :
// signalement, proposition de basculer vers la version la plus récente et fenêtre de choix.
function createAtelierAlternateProgressRuntime(config = {}) {
  const storage = config.storage;
  const sessionRuntime = config.sessionRuntime;
  const modalRefs = config.modalRefs || null;
  const windowRef = config.windowRef || window;

  async function buildAlternateProgressNotice(session, currentProgress) {
    if (!session || !session.rootHandle || !session.initials) return "";

    const alternateFolder = await findAlternateSavedFolder(session);
    if (!alternateFolder) return "";

    const alternateInitials = sessionRuntime.deriveInitials(alternateFolder.handle, session.initials);
    const alternateProgress = await storage.loadProgress(alternateFolder.handle, alternateInitials);
    if (!alternateProgress) return "";

    const currentUpdatedAt = extractProgressUpdatedAt(currentProgress);
    const alternateUpdatedAt = extractProgressUpdatedAt(alternateProgress);
    if (!alternateUpdatedAt) return "";

    const alternateLabel = alternateFolder.storageMode === "server" ? "serveur" : "local";
    if (!currentUpdatedAt) {
      return `Une progression existe aussi cote ${alternateLabel}.`;
    }
    if (alternateUpdatedAt > currentUpdatedAt) {
      return `Attention : une version ${alternateLabel} plus recente a ete detectee.`;
    }
    if (alternateUpdatedAt < currentUpdatedAt) {
      return `Information : une version ${alternateLabel} plus ancienne existe aussi.`;
    }
    return "";
  }

  async function maybeResolveAlternateProgress(session, currentProgress) {
    if (!session || !session.rootHandle || !session.initials) return null;

    const alternateFolder = await findAlternateSavedFolder(session);
    if (!alternateFolder) return null;

    const alternateInitials = sessionRuntime.deriveInitials(alternateFolder.handle, session.initials);
    const alternateProgress = await storage.loadProgress(alternateFolder.handle, alternateInitials);
    if (!alternateProgress) return null;

    const currentUpdatedAt = extractProgressUpdatedAt(currentProgress);
    const alternateUpdatedAt = extractProgressUpdatedAt(alternateProgress);
    const alternateLabel = alternateFolder.storageMode === "server" ? "serveur" : "local";

    let shouldSwitch = false;
    if (!currentProgress && alternateProgress) {
      shouldSwitch = await confirmAlternateProgress({
        title: "Progression detectee",
        message: `Une progression existe sur le dossier ${alternateLabel}. Voulez-vous l'utiliser maintenant ?`,
        currentLabel: session.storageMode === "server" ? "Version serveur" : "Version locale",
        currentUpdatedAt,
        alternateLabel: alternateFolder.storageMode === "server" ? "Version serveur" : "Version locale",
        alternateUpdatedAt,
        switchLabel: "Utiliser cette version",
      });
    } else if (alternateUpdatedAt && (!currentUpdatedAt || alternateUpdatedAt > currentUpdatedAt)) {
      shouldSwitch = await confirmAlternateProgress({
        title: "Version plus recente detectee",
        message: `Une version ${alternateLabel} plus recente a ete detectee. Voulez-vous l'utiliser maintenant ?`,
        currentLabel: session.storageMode === "server" ? "Version serveur actuelle" : "Version locale actuelle",
        currentUpdatedAt,
        alternateLabel: alternateFolder.storageMode === "server" ? "Version serveur proposee" : "Version locale proposee",
        alternateUpdatedAt,
        switchLabel: "Basculer vers la version recente",
      });
    }

    if (!shouldSwitch) return null;

    let firstName = session.firstName || "";
    try {
      const profile = await storage.loadUserProfile(alternateFolder.handle, alternateInitials, false);
      if (profile && profile.firstName) {
        firstName = storage.normalizeFirstName(profile.firstName);
      }
    } catch {
      // ignore unreadable alternate profile
    }

    const nextSession = {
      ...session,
      rootHandle: alternateFolder.handle,
      initials: alternateInitials,
      firstName,
      storageMode: alternateFolder.storageMode || (session.storageMode === "server" ? "local" : "server"),
    };
    await sessionRuntime.persistResolvedSession(nextSession);
    return {
      rootHandle: nextSession.rootHandle,
      storageMode: nextSession.storageMode,
      firstName: nextSession.firstName,
      progress: alternateProgress,
    };
  }

  async function confirmAlternateProgress(details) {
    const refs = modalRefs;
    if (
      !refs
      || !refs.root
      || !refs.message
      || !refs.stayBtn
      || !refs.switchBtn
    ) {
      if (typeof windowRef.confirm !== "function") return false;
      try {
        return Boolean(windowRef.confirm(details && details.message ? details.message : ""));
      } catch {
        return false;
      }
    }

    const formatUpdatedAt = (value) => {
      const raw = String(value || "").trim();
      if (!raw) return "Non disponible";
      const date = new Date(raw);
      if (Number.isNaN(date.getTime())) return raw;
      return date.toLocaleString("fr-FR");
    };

    return new Promise((resolve) => {
      if (refs.title) refs.title.textContent = details && details.title ? details.title : "Choix de progression";
      refs.message.textContent = details && details.message ? details.message : "";
      if (refs.currentLabel) refs.currentLabel.textContent = details && details.currentLabel ? details.currentLabel : "Version actuelle";
      if (refs.currentUpdatedAt) refs.currentUpdatedAt.textContent = formatUpdatedAt(details && details.currentUpdatedAt);
      if (refs.alternateLabel) refs.alternateLabel.textContent = details && details.alternateLabel ? details.alternateLabel : "Version proposee";
      if (refs.alternateUpdatedAt) refs.alternateUpdatedAt.textContent = formatUpdatedAt(details && details.alternateUpdatedAt);
      if (refs.status) refs.status.textContent = "Choisissez la version a garder pour cette session.";
      refs.switchBtn.textContent = details && details.switchLabel ? details.switchLabel : "Utiliser cette version";

      const close = (result) => {
        refs.root.style.display = "none";
        refs.root.setAttribute("aria-hidden", "true");
        refs.stayBtn.onclick = null;
        refs.switchBtn.onclick = null;
        windowRef.removeEventListener("keydown", onKeydown);
        resolve(result);
      };

      const onKeydown = (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          close(false);
        }
      };

      refs.stayBtn.onclick = () => close(false);
      refs.switchBtn.onclick = () => close(true);
      windowRef.addEventListener("keydown", onKeydown);
      refs.root.style.display = "flex";
      refs.root.setAttribute("aria-hidden", "false");
      refs.switchBtn.focus();
    });
  }

  function extractProgressUpdatedAt(progressObject) {
    if (!progressObject || typeof progressObject !== "object") return "";
    const fromMeta = progressObject.meta && typeof progressObject.meta.updatedAt === "string"
      ? progressObject.meta.updatedAt.trim()
      : "";
    if (fromMeta) return fromMeta;
    return typeof progressObject.updatedAt === "string" ? progressObject.updatedAt.trim() : "";
  }

  async function findAlternateSavedFolder(session) {
    const savedWorkFolders = await storage.getSavedWorkFolders();
    const oppositeMode = session.storageMode === "server" ? "local" : "server";

    for (const folder of savedWorkFolders) {
      if (!folder || !folder.handle) continue;
      if (String(folder.storageMode || "").trim() !== oppositeMode) continue;

      let sameEntry = false;
      try {
        sameEntry = await folder.handle.isSameEntry(session.rootHandle);
      } catch {
        sameEntry = folder.name === (session.rootHandle.name || folder.name);
      }
      if (sameEntry) continue;

      const folderInitials = sessionRuntime.deriveInitials(folder.handle, "");
      if (folderInitials !== session.initials) continue;

      try {
        const profile = await storage.loadUserProfile(folder.handle, folderInitials, false);
        if (profile && profile.firstName && session.firstName) {
          const left = storage.normalizeFirstName(profile.firstName).toLowerCase();
          const right = storage.normalizeFirstName(session.firstName).toLowerCase();
          if (left && right && left !== right) continue;
        }
      } catch {
      }

      return folder;
    }

    return null;
  }

  return {
    buildNotice: buildAlternateProgressNotice,
    maybeResolve: maybeResolveAlternateProgress,
    extractUpdatedAt: extractProgressUpdatedAt,
  };
}

window.createAtelierAlternateProgressRuntime = createAtelierAlternateProgressRuntime;
})();
