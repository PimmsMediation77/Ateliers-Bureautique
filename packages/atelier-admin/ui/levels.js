// Tableau de contrôle des niveaux (admin local). Aucune dépendance.
(() => {
  const APPS = ["word", "excel", "powerpoint"];
  const state = {
    app: APPS.includes(location.hash.slice(1)) ? location.hash.slice(1) : "word",
    view: null,
    pending: new Map(), // id → niveau choisi, non enregistré
    moduleFilter: "",
  };

  const $ = (id) => document.getElementById(id);
  const refs = {
    status: $("load-status"),
    summary: $("summary"),
    modules: $("modules-overview"),
    rows: $("rows"),
    count: $("table-count"),
    search: $("filter-search"),
    module: $("filter-module"),
    level: $("filter-level"),
    alerts: $("filter-alerts"),
    pendingOnly: $("filter-pending"),
    hideInactive: $("filter-hide-inactive"),
    savebar: $("savebar"),
    savebarText: $("savebar-text"),
    save: $("btn-save"),
    reset: $("btn-reset"),
  };

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }

  function setStatus(message, kind = "") {
    refs.status.textContent = message;
    refs.status.className = `status ${kind}`.trim();
  }

  function levelInfo(level) {
    return (state.view && state.view.levels.find((entry) => entry.level === level)) || null;
  }

  function pill(level, suffix = "") {
    const info = levelInfo(level);
    if (!info) return `<span class="pill" data-level="0">Sans niveau</span>`;
    const stars = "★".repeat(level);
    return `<span class="pill" data-level="${level}" title="${escapeHtml(info.label)}">${level} · ${escapeHtml(info.name)} <span aria-hidden="true">${stars}</span>${suffix}</span>`;
  }

  function effectiveLevel(row) {
    return state.pending.has(row.id) ? state.pending.get(row.id) : row.level;
  }

  function percent(ratio) {
    return `${Math.round(ratio * 100)} %`;
  }

  // --- Synthèse ------------------------------------------------------------------------------

  function renderSummary() {
    const rows = state.view.rows.filter((row) => row.active);
    const total = rows.length;
    const counts = new Map(state.view.levels.map((entry) => [entry.level, 0]));
    let missing = 0;
    for (const row of rows) {
      const level = effectiveLevel(row);
      if (counts.has(level)) counts.set(level, counts.get(level) + 1);
      else missing += 1;
    }
    const alerts = rows.filter((row) => row.proposal.alerts.length).length;
    const withVotes = rows.filter((row) => row.feedback.votes > 0).length;

    const cards = state.view.levels.map((entry) => {
      const n = counts.get(entry.level);
      const width = total ? (n / total) * 100 : 0;
      return `<div class="stat">
        <span class="stat-value">${n}</span>
        <span class="stat-label">${pill(entry.level)}</span>
        <div class="stat-bar" aria-hidden="true"><span class="bg-${entry.level}" style="width:${width}%"></span></div>
      </div>`;
    });
    cards.push(`<div class="stat"><span class="stat-value">${missing}</span><span class="stat-label">Sans niveau</span></div>`);
    cards.push(`<div class="stat"><span class="stat-value">${alerts}</span><span class="stat-label">Exercices avec alerte</span></div>`);
    const updated = state.view.feedbackUpdatedAt
      ? `Dernière collecte par clé : ${new Date(state.view.feedbackUpdatedAt).toLocaleDateString("fr-FR")}`
      : "Aucune collecte par clé";
    const remote = state.view.feedbackRemote || { status: "absent", votes: 0, message: "" };
    const remoteLine = remote.status === "ok"
      ? `dont ${remote.votes} reçu(s) en ligne`
      : `<span class="stat-warning">${escapeHtml(remote.message)}</span>`;
    cards.push(`<div class="stat"><span class="stat-value">${state.view.feedbackTotal}</span><span class="stat-label">Avis recueillis sur ${withVotes} exercice(s)<br>${remoteLine}<br>${escapeHtml(updated)}</span></div>`);
    refs.summary.innerHTML = cards.join("");
  }

  // --- Répartition par module ----------------------------------------------------------------

  function renderModules() {
    const html = state.view.modules.map((mod) => {
      const rows = state.view.rows.filter((row) => row.moduleId === mod.id);
      const total = rows.length || 1;
      const segments = [1, 2, 3, 4, null].map((level) => {
        const n = rows.filter((row) => (effectiveLevel(row) ?? null) === level).length;
        if (!n) return "";
        const cls = level ? `bg-${level}` : "bg-0";
        const label = level ? `niveau ${level}` : "sans niveau";
        return `<span class="${cls}" style="width:${(n / total) * 100}%" title="${n} exercice(s) ${label}"></span>`;
      }).join("");
      const alerts = rows.filter((row) => row.proposal.alerts.length).length;
      const pressed = state.moduleFilter === mod.id;
      const levels = rows.map((row) => effectiveLevel(row) ?? "–").join(" ");
      return `<button type="button" class="module-row${mod.active ? "" : " inactive"}" data-module="${escapeHtml(mod.id)}" aria-pressed="${pressed}"
          aria-label="${escapeHtml(mod.name)} : ${rows.length} exercice(s), niveaux ${levels}, ${alerts} alerte(s)${mod.active ? "" : ", module inactif"}">
        <span>${escapeHtml(mod.name)}${mod.active ? "" : " <em>(inactif)</em>"}</span>
        <span class="module-bar" aria-hidden="true">${segments}</span>
        <span class="module-meta">${rows.length} ex.</span>
        <span class="module-meta">${alerts ? `${alerts} alerte(s)` : ""}</span>
      </button>`;
    }).join("");
    refs.modules.innerHTML = html;
  }

  // --- Tableau -------------------------------------------------------------------------------

  function matchesFilters(row) {
    const search = refs.search.value.trim().toLowerCase();
    if (search && !`${row.title} ${row.id}`.toLowerCase().includes(search)) return false;
    const moduleId = refs.module.value;
    if (moduleId && row.moduleId !== moduleId) return false;
    const level = refs.level.value;
    if (level === "none" && row.level) return false;
    if (level && level !== "none" && row.level !== Number(level)) return false;
    if (refs.alerts.checked && !row.proposal.alerts.length) return false;
    if (refs.pendingOnly.checked && !state.pending.has(row.id)) return false;
    if (refs.hideInactive.checked && !row.active) return false;
    return true;
  }

  function renderFeedback(feedback) {
    if (!feedback.votes) return `<span class="feedback-detail">Aucun avis</span>`;
    const easy = feedback.easyRatio * 100;
    const hard = feedback.hardRatio * 100;
    const adapted = Math.max(0, 100 - easy - hard);
    return `<div>
      <strong>${feedback.votes}</strong> avis${feedback.reliable ? "" : ` <span class="feedback-detail">(insuffisant)</span>`}
      <div class="feedback-bar" aria-hidden="true">
        <span class="easy" style="width:${easy}%"></span><span class="adapted" style="width:${adapted}%"></span><span class="hard" style="width:${hard}%"></span>
      </div>
      <div class="feedback-detail">${percent(feedback.easyRatio)} trop facile · ${percent(feedback.hardRatio)} difficile</div>
      <div class="feedback-detail">${percent(feedback.assistedRatio)} aidés · ${percent(feedback.unclearRatio)} pas clair</div>
    </div>`;
  }

  function renderRow(row) {
    const current = effectiveLevel(row);
    const isPending = state.pending.has(row.id);
    const options = [`<option value=""${current ? " disabled" : " selected"}>— Sans niveau —</option>`]
      .concat(state.view.levels.map((entry) => `<option value="${entry.level}"${entry.level === current ? " selected" : ""}>${escapeHtml(entry.label)}</option>`))
      .join("");
    const notions = row.computed.notions.length
      ? `<ul class="notions" aria-label="Notions détectées">${row.computed.notions.map((n) => `<li title="suggère le niveau ${n.level}">${escapeHtml(n.label)}</li>`).join("")}</ul>`
      : `<div class="feedback-detail">Aucune notion repérée</div>`;
    const proposalDiffers = row.proposal.level && row.proposal.level !== current;
    const apply = proposalDiffers
      ? `<br><button type="button" class="btn btn-secondary btn-small" data-apply="${escapeHtml(row.id)}" data-level="${row.proposal.level}">Appliquer</button>`
      : "";
    const alerts = row.proposal.alerts.length
      ? `<div class="alerts">${row.proposal.alerts.map((a) => `<span class="alert-chip" data-code="${escapeHtml(a.code)}">${escapeHtml(a.label)}</span>`).join("")}</div>
         <ul class="reasons">${row.proposal.reasons.map((r) => `<li>${escapeHtml(r)}</li>`).join("")}</ul>`
      : "";
    const source = row.pageUrl
      ? ` · <a href="${escapeHtml(row.pageUrl)}" target="_blank" rel="noopener noreferrer">énoncé source</a>`
      : "";
    const classes = [row.active ? "" : "inactive", isPending ? "pending" : ""].filter(Boolean).join(" ");

    return `<tr class="${classes}">
      <td>
        <div class="ex-title">Ex. ${row.num} – ${escapeHtml(row.title)}</div>
        <div class="ex-meta">${escapeHtml(row.id)}${row.active ? "" : " · <em>inactif</em>"}${source}</div>
      </td>
      <td>
        <select class="level-select" data-id="${escapeHtml(row.id)}" aria-label="Niveau de l'exercice ${row.num} ${escapeHtml(row.title)}">${options}</select>
        ${isPending ? `<div class="feedback-detail">Était : ${row.level ? `niveau ${row.level}` : "sans niveau"}</div>` : ""}
      </td>
      <td>${pill(row.computed.level)}${notions}</td>
      <td>${renderFeedback(row.feedback)}</td>
      <td>${pill(row.proposal.level)}${apply}</td>
      <td>${alerts}</td>
    </tr>`;
  }

  function renderRows() {
    const moduleNames = new Map(state.view.modules.map((mod) => [mod.id, mod.name]));
    const visible = state.view.rows.filter(matchesFilters);
    let lastModule = null;
    const html = [];
    for (const row of visible) {
      if (row.moduleId !== lastModule) {
        lastModule = row.moduleId;
        html.push(`<tr class="module-separator"><td colspan="6">${escapeHtml(moduleNames.get(row.moduleId) || row.moduleId)}</td></tr>`);
      }
      html.push(renderRow(row));
    }
    refs.rows.innerHTML = html.join("") || `<tr><td colspan="6">Aucun exercice ne correspond aux filtres.</td></tr>`;
    refs.count.textContent = `${visible.length} exercice(s) affiché(s) sur ${state.view.rows.length}.`;
  }

  function renderSavebar() {
    const n = state.pending.size;
    refs.savebar.hidden = n === 0;
    refs.savebarText.textContent = `${n} modification(s) non enregistrée(s) — ${state.view ? state.view.appLabel : ""}`;
  }

  function renderAll() {
    renderSummary();
    renderModules();
    renderRows();
    renderSavebar();
  }

  function fillFilterOptions() {
    refs.module.innerHTML = `<option value="">Tous les modules</option>` + state.view.modules
      .map((mod) => `<option value="${escapeHtml(mod.id)}">${escapeHtml(mod.name)}${mod.active ? "" : " (inactif)"}</option>`).join("");
    refs.module.value = state.moduleFilter;
    refs.level.innerHTML = `<option value="">Tous</option><option value="none">Sans niveau</option>` + state.view.levels
      .map((entry) => `<option value="${entry.level}">${escapeHtml(entry.label)}</option>`).join("");
  }

  // --- Chargement / enregistrement ------------------------------------------------------------

  async function load(app) {
    setStatus("Chargement…");
    document.querySelectorAll(".app-tab").forEach((tab) => {
      if (tab.dataset.app === app) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    try {
      const response = await fetch(`/api/levels/${app}`);
      if (!response.ok) throw new Error((await response.json()).error || response.statusText);
      state.app = app;
      state.view = await response.json();
      state.pending.clear();
      state.moduleFilter = "";
      fillFilterOptions();
      renderAll();
      document.title = `Niveaux ${state.view.appLabel} · Admin des ateliers`;
      setStatus(`${state.view.appLabel} : ${state.view.rows.length} exercices.`);
    } catch (error) {
      setStatus(`Impossible de charger ${app} : ${error.message}`, "error");
    }
  }

  function setPending(id, level) {
    const row = state.view.rows.find((r) => r.id === id);
    if (!row) return;
    if (level === row.level) state.pending.delete(id);
    else state.pending.set(id, level);
    renderAll();
  }

  async function save() {
    const changes = [...state.pending].map(([id, level]) => ({ id, level }));
    if (!changes.length) return;
    refs.save.disabled = true;
    try {
      const response = await fetch(`/api/levels/${state.app}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Atelier-Admin": "1" },
        body: JSON.stringify({ changes }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error((result.errors || [result.error]).join(" ; "));
      await load(state.app);
      setStatus(`${result.applied.length} niveau(x) enregistré(s) dans exercises.structured.json. Pour publier : npm run do sync, puis commit.`, "success");
    } catch (error) {
      setStatus(`Échec de l'enregistrement : ${error.message}`, "error");
    } finally {
      refs.save.disabled = false;
    }
  }

  // --- Événements ----------------------------------------------------------------------------

  document.querySelectorAll(".app-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      if (tab.dataset.app === state.app) return;
      if (state.pending.size && !confirm("Des modifications ne sont pas enregistrées. Changer d'atelier quand même ?")) return;
      location.hash = tab.dataset.app;
      load(tab.dataset.app);
    });
  });

  refs.rows.addEventListener("change", (event) => {
    const select = event.target.closest(".level-select");
    if (select && select.value) setPending(select.dataset.id, Number(select.value));
  });

  refs.rows.addEventListener("click", (event) => {
    const button = event.target.closest("[data-apply]");
    if (button) setPending(button.dataset.apply, Number(button.dataset.level));
  });

  refs.modules.addEventListener("click", (event) => {
    const button = event.target.closest("[data-module]");
    if (!button) return;
    state.moduleFilter = state.moduleFilter === button.dataset.module ? "" : button.dataset.module;
    refs.module.value = state.moduleFilter;
    renderModules();
    renderRows();
  });

  refs.module.addEventListener("change", () => {
    state.moduleFilter = refs.module.value;
    renderModules();
    renderRows();
  });

  for (const input of [refs.search, refs.level, refs.alerts, refs.pendingOnly, refs.hideInactive]) {
    input.addEventListener(input.type === "search" ? "input" : "change", renderRows);
  }

  refs.save.addEventListener("click", save);
  refs.reset.addEventListener("click", () => {
    state.pending.clear();
    renderAll();
  });

  window.addEventListener("beforeunload", (event) => {
    if (state.pending.size) event.preventDefault();
  });

  load(state.app);
})();
