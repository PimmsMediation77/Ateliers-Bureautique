(() => {
// « Bonjour, êtes-vous X ? » : à la première reprise automatique du jour, l'apprenant confirme
// qu'il s'agit bien de sa session (postes partagés). La réponse est mémorisée pour la journée.
function createAtelierIdentityCheckRuntime(config = {}) {
  const storageKey = config.storageKey || "atelier:identity-check";
  const localStorageRef = config.localStorage || null;
  const documentRef = config.documentRef || document;

  function todayKey() {
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${now.getFullYear()}-${month}-${day}`;
  }

  function identityKeyFor(session) {
    return String((session && (session.initials || session.firstName)) || "").trim().toLowerCase();
  }

  return {
    isConfirmedToday(session) {
      try {
        const saved = JSON.parse(localStorageRef.getItem(storageKey) || "null");
        return Boolean(saved && saved.day === todayKey() && saved.user === identityKeyFor(session));
      } catch {
        return false;
      }
    },

    markConfirmed(session) {
      if (!session) return;
      try {
        localStorageRef.setItem(storageKey, JSON.stringify({
          day: todayKey(),
          user: identityKeyFor(session),
        }));
      } catch {
        // Stockage indisponible : la question sera simplement reposée.
      }
    },

    // onConfirm / onSwitch : actions du contrôleur, appelées après fermeture de la fenêtre.
    open(session, { onConfirm, onSwitch } = {}) {
      const modal = documentRef.getElementById("identity-check-modal");
      const title = documentRef.getElementById("identity-check-title");
      const avatar = documentRef.getElementById("identity-check-initials");
      const confirmBtn = documentRef.getElementById("identity-check-confirm-btn");
      const switchBtn = documentRef.getElementById("identity-check-switch-btn");
      if (!modal || !confirmBtn || !switchBtn) return;

      const name = String(session.firstName || session.initials || "").trim();
      if (title) title.textContent = name ? `Bonjour, êtes-vous ${name} ?` : "Bonjour, est-ce bien votre session ?";
      if (avatar) avatar.textContent = String(session.initials || name.slice(0, 2)).toUpperCase();

      const close = () => {
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
        confirmBtn.onclick = null;
        switchBtn.onclick = null;
      };

      confirmBtn.onclick = async () => {
        close();
        if (typeof onConfirm === "function") await onConfirm();
      };

      switchBtn.onclick = async () => {
        close();
        if (typeof onSwitch === "function") await onSwitch();
      };

      modal.style.display = "flex";
      modal.setAttribute("aria-hidden", "false");
      if (typeof confirmBtn.focus === "function") confirmBtn.focus();
    },
  };
}

window.createAtelierIdentityCheckRuntime = createAtelierIdentityCheckRuntime;
})();
