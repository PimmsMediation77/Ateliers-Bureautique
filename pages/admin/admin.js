(() => {
// Tableau de bord /admin : lit les données anonymes du script Google, protégé par mot de passe.
// Le mot de passe est vérifié par le script ; il n'est gardé que le temps de l'onglet.

const D = window.AtelierDashboard;
const PASSWORD_KEY = "atelier-admin-password";
const SVG_NS = "http://www.w3.org/2000/svg";
const ERRORS = {
  "mot-de-passe-incorrect": "Mot de passe incorrect.",
  "trop-d-essais": "Trop d'essais : réessayez dans 15 minutes.",
  "mot-de-passe-non-configure": "Aucun mot de passe n'est réglé dans le script Google (propriété ADMIN_PASSWORD).",
  "parametres-manquants": "Le script Google n'est pas à jour : déployez sa nouvelle version.",
};

const $ = (id) => document.getElementById(id);
const state = { data: null, sort: { key: "lastActivity", dir: -1 }, openCode: "" };

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function formatDate(iso, withTime = false) {
  const time = Date.parse(iso || "");
  if (!Number.isFinite(time)) return "—";
  const options = withTime
    ? { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" }
    : { day: "2-digit", month: "2-digit", year: "numeric" };
  return new Date(time).toLocaleString("fr-FR", options);
}

async function getEndpoint() {
  const response = await fetch("../word/deployment-config.json", { cache: "no-store" });
  const config = await response.json();
  const endpoint = config && config.cloudResume && config.cloudResume.endpoint;
  if (!endpoint) throw new Error("Adresse du script Google absente de deployment-config.json.");
  return endpoint;
}

async function loadDashboard(password) {
  const endpoint = await getEndpoint();
  // text/plain : requête simple, sans pré-vérification CORS (non gérée par Apps Script).
  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ type: "dashboard", password }),
  });
  const data = await response.json();
  if (!data || data.ok !== true) {
    const error = new Error(ERRORS[data && data.error] || "Réponse inattendue du script Google.");
    error.code = data && data.error;
    throw error;
  }
  return data;
}

// --- Info-bulle -----------------------------------------------------------------------------------

function showTooltip(target, value, label) {
  const tooltip = $("tooltip");
  tooltip.replaceChildren(el("strong", "", value), el("span", "", label));
  tooltip.hidden = false;
  const rect = target.getBoundingClientRect();
  const left = Math.min(window.innerWidth - tooltip.offsetWidth - 8, Math.max(8, rect.left + rect.width / 2 - tooltip.offsetWidth / 2));
  tooltip.style.left = `${left + window.scrollX}px`;
  tooltip.style.top = `${rect.top + window.scrollY - tooltip.offsetHeight - 8}px`;
}

function hideTooltip() {
  $("tooltip").hidden = true;
}

function bindTooltip(node, value, label) {
  node.setAttribute("tabindex", "0");
  node.setAttribute("aria-label", `${label} : ${value}`);
  node.addEventListener("pointerenter", () => showTooltip(node, value, label));
  node.addEventListener("focus", () => showTooltip(node, value, label));
  node.addEventListener("pointerleave", hideTooltip);
  node.addEventListener("blur", hideTooltip);
}

// --- Graphiques -----------------------------------------------------------------------------------

function svg(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, String(value)));
  return node;
}

// Barre arrondie en haut seulement, posée sur la ligne de base.
function barPath(x, y, width, height, radius = 4) {
  const r = Math.min(radius, width / 2, height);
  return `M${x},${y + height}V${y + r}Q${x},${y} ${x + r},${y}H${x + width - r}Q${x + width},${y} ${x + width},${y + r}V${y + height}Z`;
}

function niceMax(value) {
  if (value <= 5) return 5;
  const magnitude = 10 ** Math.floor(Math.log10(value));
  return Math.ceil(value / magnitude) * magnitude;
}

function renderWeeklyChart(series) {
  const host = $("weekly-chart");
  const width = 640;
  const height = 240;
  const margin = { top: 12, right: 8, bottom: 28, left: 36 };
  const plotW = width - margin.left - margin.right;
  const plotH = height - margin.top - margin.bottom;
  const max = niceMax(Math.max(...series.map((item) => item.value), 0));
  const step = plotW / series.length;
  const barW = Math.max(4, Math.min(28, step - 2));
  const chart = svg("svg", { viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": "Exercices terminés par semaine" });

  [0, 0.5, 1].forEach((ratio) => {
    const y = margin.top + plotH - plotH * ratio;
    chart.append(svg("line", { x1: margin.left, x2: width - margin.right, y1: y, y2: y, class: ratio === 0 ? "axis" : "gridline" }));
    const tick = svg("text", { x: margin.left - 6, y: y + 4, class: "tick", "text-anchor": "end" });
    tick.textContent = String(Math.round(max * ratio));
    chart.append(tick);
  });

  const labelEvery = Math.ceil(series.length / 8);
  series.forEach((item, index) => {
    const x = margin.left + step * index + (step - barW) / 2;
    const barH = max ? (plotH * item.value) / max : 0;
    const group = svg("g", { class: "bar" });
    group.append(svg("rect", { x: margin.left + step * index, y: margin.top, width: step, height: plotH, class: "hit" }));
    if (barH > 0) group.append(svg("path", { d: barPath(x, margin.top + plotH - barH, barW, barH), class: "mark" }));
    bindTooltip(group, `${item.value} exercice${item.value > 1 ? "s" : ""}`, `semaine du ${item.label}`);
    chart.append(group);
    if (index % labelEvery === 0 || index === series.length - 1) {
      const label = svg("text", { x: x + barW / 2, y: height - 8, class: "tick", "text-anchor": "middle" });
      label.textContent = item.label;
      chart.append(label);
    }
  });
  host.replaceChildren(chart);

  const table = $("weekly-table");
  const head = el("tr");
  head.append(el("th", "", "Semaine du"), el("th", "num", "Exercices terminés"));
  table.replaceChildren(head, ...series.map((item) => {
    const row = el("tr");
    row.append(el("td", "", item.label), el("td", "num", String(item.value)));
    return row;
  }));
}

function renderHBars(hostId, items) {
  const host = $(hostId);
  const max = Math.max(...items.map((item) => item.value), 1);
  host.replaceChildren(...items.map((item) => {
    const row = el("div", "hbar");
    const track = el("div", "hbar-track");
    const fill = el("div", "hbar-fill");
    fill.style.width = `${(item.value / max) * 100}%`;
    if (!item.value) fill.classList.add("empty");
    track.append(fill);
    row.append(el("span", "hbar-label", item.name), track, el("span", "hbar-value", String(item.value)));
    return row;
  }));
}

// --- Chiffres clés et tableau ---------------------------------------------------------------------

function renderTiles(summary, days) {
  const period = days === 365 ? "12 mois" : days === 90 ? "3 mois" : "30 jours";
  const tiles = [
    { value: summary.activeUsers, label: `usagers actifs (${period})`, note: `${summary.users} au total` },
    { value: summary.newcomers, label: `nouveaux usagers (${period})` },
    { value: summary.completed, label: `exercices terminés (${period})` },
    {
      value: summary.autonomyShare == null ? "—" : `${summary.autonomyShare} %`,
      label: `faits en autonomie (${period})`,
    },
    { value: summary.inactiveUsers, label: "inactifs depuis plus de 30 jours" },
  ];
  $("tiles").replaceChildren(...tiles.map((tile) => {
    const node = el("div", "tile");
    node.append(el("strong", "", String(tile.value)), el("span", "", tile.label));
    if (tile.note) node.append(el("span", "muted small", tile.note));
    return node;
  }));
}

function currentLevelText(row) {
  const current = row.currentLevel;
  if (!row.hasStats) return "—";
  if (!current) return "Tous validés";
  const name = D.LEVEL_NAMES[current.level] || `Niveau ${current.level}`;
  return `${name} : ${current.done}/${current.goal}, ${current.autonomous}/${current.autonomyNeeded} en autonomie`;
}

function compareRows(a, b) {
  const { key, dir } = state.sort;
  const va = a[key];
  const vb = b[key];
  if (va == null && vb == null) return 0;
  if (va == null) return 1;
  if (vb == null) return -1;
  if (typeof va === "number") return (va - vb) * dir;
  return String(va).localeCompare(String(vb), "fr") * dir;
}

function detailRow(row) {
  const tr = el("tr", "detail");
  const td = el("td");
  td.colSpan = 9;
  if (!row.hasStats) {
    td.append(el("p", "muted", "Pas encore de bilan : il arrivera au prochain exercice fait par cet usager."));
  } else {
    const autonomy = row.autonomy || { independent: 0, partial: 0, assisted: 0 };
    td.append(el("p", "", `Première activité : ${formatDate(row.firstActivity)}. Avis : ${autonomy.independent} en autonomie, ${autonomy.partial} avec un peu d'aide, ${autonomy.assisted} avec aide.`));
    const list = el("div", "hbars themes");
    renderThemeBars(list, row.themes);
    td.append(list);
  }
  tr.append(td);
  return tr;
}

function renderThemeBars(host, themes) {
  host.replaceChildren(...themes.map((theme) => {
    const row = el("div", "hbar");
    const track = el("div", "hbar-track");
    const fill = el("div", "hbar-fill");
    fill.style.width = `${theme.total ? (theme.done / theme.total) * 100 : 0}%`;
    if (!theme.done) fill.classList.add("empty");
    track.append(fill);
    row.append(el("span", "hbar-label", theme.name), track, el("span", "hbar-value", `${theme.done}/${theme.total}`));
    return row;
  }));
}

function renderUsers(rows) {
  const query = $("search").value.trim().toUpperCase();
  const onlyInactive = $("only-inactive").checked;
  const visible = rows
    .filter((row) => (!query || row.code.includes(query)) && (!onlyInactive || row.inactive))
    .sort(compareRows);
  const body = $("users-table").querySelector("tbody");
  const lines = [];
  visible.forEach((row) => {
    const key = `${row.code}|${row.app}`;
    const tr = el("tr", row.inactive ? "inactive" : "");
    tr.tabIndex = 0;
    tr.setAttribute("aria-expanded", String(state.openCode === key));
    const codeCell = el("td", "code", row.code);
    const lastExercise = row.lastExercise
      ? `Ex. ${row.lastExercise.num} - ${row.lastExercise.title}${row.lastExercise.done ? " (terminé)" : ""}`
      : "—";
    const level = row.hasStats ? D.LEVEL_NAMES[row.validatedLevel] || "—" : "—";
    tr.append(
      codeCell,
      el("td", "", row.appLabel),
      el("td", "num", row.hasStats ? `${row.completed}/${row.total}` : "—"),
      el("td", "", level),
      el("td", "small", currentLevelText(row)),
      el("td", "num", row.autonomyShare == null ? "—" : `${row.autonomyShare} %`),
      el("td", "num", row.hasStats ? String(row.activeDays) : "—"),
      el("td", "small", lastExercise),
      el("td", "", `${formatDate(row.lastActivity)}${row.inactive ? " · inactif" : ""}`),
    );
    const toggle = () => {
      state.openCode = state.openCode === key ? "" : key;
      renderUsers(rows);
    };
    tr.addEventListener("click", toggle);
    tr.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
    lines.push(tr);
    if (state.openCode === key) lines.push(detailRow(row));
  });
  body.replaceChildren(...lines);
  $("users-count").textContent = `${visible.length} ligne${visible.length > 1 ? "s" : ""} (un usager peut suivre plusieurs ateliers). Cliquez sur une ligne pour voir le détail par thème.`;
  document.querySelectorAll("[data-sort]").forEach((button) => {
    const active = button.dataset.sort === state.sort.key;
    button.closest("th").setAttribute("aria-sort", active ? (state.sort.dir > 0 ? "ascending" : "descending") : "none");
  });
}

function render() {
  if (!state.data) return;
  const app = $("filter-app").value;
  const days = Number($("filter-days").value);
  const now = Date.now();
  const rows = D.buildRows(state.data, { app, now });
  const weeks = days === 365 ? 52 : days === 90 ? 13 : 5;
  renderTiles(D.summarize(rows, state.data.journal, { app, days, now }), days);
  renderWeeklyChart(D.weeklySeries(state.data.journal, { app, weeks, now }));
  renderHBars("level-chart", D.levelDistribution(rows));
  renderHBars("bucket-chart", D.progressBuckets(rows));
  renderUsers(rows);
  $("sheet-notice").hidden = state.data.sheetConfigured !== false;
  $("generated-at").textContent = `Données du ${formatDate(state.data.generatedAt, true)}`;
}

// --- Connexion ------------------------------------------------------------------------------------

async function open(password) {
  const message = $("login-message");
  const button = $("login-button");
  message.textContent = "Chargement…";
  button.disabled = true;
  try {
    state.data = await loadDashboard(password);
    sessionStorage.setItem(PASSWORD_KEY, password);
    $("login-panel").hidden = true;
    $("dashboard").hidden = false;
    $("session-actions").hidden = false;
    message.textContent = "";
    render();
  } catch (error) {
    sessionStorage.removeItem(PASSWORD_KEY);
    $("login-panel").hidden = false;
    $("dashboard").hidden = true;
    $("session-actions").hidden = true;
    message.textContent = error.code ? error.message : `Connexion au script Google impossible. ${error.message || ""}`;
  } finally {
    button.disabled = false;
  }
}

$("login-form").addEventListener("submit", (event) => {
  event.preventDefault();
  open($("password").value);
});
$("logout").addEventListener("click", () => {
  sessionStorage.removeItem(PASSWORD_KEY);
  state.data = null;
  $("password").value = "";
  $("dashboard").hidden = true;
  $("session-actions").hidden = true;
  $("login-panel").hidden = false;
});
$("refresh").addEventListener("click", () => {
  const password = sessionStorage.getItem(PASSWORD_KEY);
  if (password) open(password);
});
["filter-app", "filter-days"].forEach((id) => $(id).addEventListener("change", render));
$("search").addEventListener("input", render);
$("only-inactive").addEventListener("change", render);
document.querySelectorAll("[data-sort]").forEach((button) => {
  button.addEventListener("click", () => {
    const key = button.dataset.sort;
    state.sort = state.sort.key === key ? { key, dir: -state.sort.dir } : { key, dir: key === "code" || key === "app" ? 1 : -1 };
    render();
  });
});

const saved = sessionStorage.getItem(PASSWORD_KEY);
if (saved) open(saved);
})();
