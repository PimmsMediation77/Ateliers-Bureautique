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
const state = { data: null, sort: { key: "lastActivity", dir: -1 }, openCode: "", view: "active" };
// Mêmes logos que la page d'accueil.
const APP_LOGOS = {
  word: "https://commons.wikimedia.org/wiki/Special:FilePath/Microsoft%20Office%20Word%20%282025%E2%80%93present%29.svg",
  excel: "https://commons.wikimedia.org/wiki/Special:FilePath/Microsoft%20Office%20Excel%20%282025%E2%80%93present%29.svg",
  powerpoint: "https://commons.wikimedia.org/wiki/Special:FilePath/Microsoft%20Office%20PowerPoint%20%282025%E2%80%93present%29.svg",
};
const VIEW_LABELS = { active: "actifs", inactive: "inactifs", all: "" };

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
  if (!series.some((item) => item.value)) {
    host.append(el("p", "chart-empty", "Aucun exercice terminé sur la période. Les données arrivent quand les usagers ouvrent leur atelier."));
  }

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
    { value: summary.activeUsers, label: `Usagers actifs (${period})`, note: `${summary.users} au total` },
    { value: summary.newcomers, label: `Nouveaux usagers (${period})`, delta: summary.newcomers - summary.previousNewcomers },
    { value: summary.completed, label: `Exercices terminés (${period})`, delta: summary.completed - summary.previousCompleted },
    {
      value: summary.autonomyShare == null ? "—" : `${summary.autonomyShare} %`,
      label: `Faits en autonomie (${period})`,
    },
    { value: summary.inactiveUsers, label: "Sans connexion depuis plus de 3 semaines", warn: summary.inactiveUsers > 0, view: "inactive" },
  ];
  $("tiles").replaceChildren(...tiles.map((tile) => {
    const node = el(tile.view ? "button" : "div", `tile${tile.warn ? " tile-warn" : ""}${tile.view ? " tile-link" : ""}`);
    if (tile.view) {
      node.type = "button";
      node.title = "Voir la liste des usagers inactifs";
      node.addEventListener("click", () => {
        state.view = tile.view;
        state.openCode = "";
        $("search").value = "";
        render();
        $("users-table").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
    node.append(el("span", "tile-label", tile.label), el("strong", "tile-value", String(tile.value)));
    if (tile.delta != null) {
      const sign = tile.delta > 0 ? "▲ +" : tile.delta < 0 ? "▼ " : "= ";
      const delta = el("span", `tile-delta ${tile.delta > 0 ? "up" : tile.delta < 0 ? "down" : "flat"}`,
        `${sign}${tile.delta === 0 ? "" : tile.delta} vs période précédente`);
      node.append(delta);
    } else if (tile.note) {
      node.append(el("span", "tile-note", tile.note));
    }
    return node;
  }));
}

// Petit histogramme par semaine, à la couleur de l'atelier (même info-bulle que le grand graphique).
function sparkBars(series, label) {
  const width = 260;
  const height = 56;
  const max = Math.max(...series.map((item) => item.value), 1);
  const step = width / series.length;
  const barW = Math.max(2, Math.min(14, step - 2));
  const chart = svg("svg", { viewBox: `0 0 ${width} ${height}`, role: "img", "aria-label": label, class: "spark", preserveAspectRatio: "none" });
  chart.append(svg("line", { x1: 0, x2: width, y1: height - 0.5, y2: height - 0.5, class: "axis" }));
  series.forEach((item, index) => {
    const barH = (height - 4) * (item.value / max);
    const x = step * index + (step - barW) / 2;
    const group = svg("g", { class: "bar" });
    group.append(svg("rect", { x: step * index, y: 0, width: step, height, class: "hit" }));
    if (barH > 0) group.append(svg("path", { d: barPath(x, height - barH, barW, barH, 2), class: "mark" }));
    bindTooltip(group, `${item.value} exercice${item.value > 1 ? "s" : ""}`, `semaine du ${item.label}`);
    chart.append(group);
  });
  return chart;
}

// Barre empilée des niveaux validés (du plus clair, aucun niveau, au plus foncé, Expert), avec légende.
function levelStack(levels) {
  const total = levels.reduce((sum, item) => sum + item.value, 0);
  const wrap = el("div", "level-stack");
  const bar = el("div", "level-stack-bar");
  if (!total) bar.classList.add("empty");
  levels.forEach((item) => {
    if (!item.value) return;
    const part = el("span", `seg seg-${item.level}`);
    part.style.flexGrow = String(item.value);
    bindTooltip(part, `${item.value} usager${item.value > 1 ? "s" : ""}`, item.level ? item.name : "aucun niveau validé");
    bar.append(part);
  });
  const legend = el("ul", "level-legend");
  levels.forEach((item) => {
    const entry = el("li");
    entry.append(el("span", `key seg-${item.level}`), el("span", "", `${item.level ? item.name : "Aucun"} ${item.value}`));
    legend.append(entry);
  });
  wrap.append(bar, legend);
  return wrap;
}

function renderAppSummary(summaries, { allRows, journal, weeks, now }) {
  $("app-summary").replaceChildren(...summaries.map((item) => {
    const card = el("div", `app-card app-${item.app}`);
    const head = el("div", "app-card-head");
    const logo = el("img");
    logo.src = APP_LOGOS[item.app];
    logo.alt = "";
    head.append(logo, el("h3", "", item.label));
    const figures = el("div", "app-figures");
    [
      [item.activeUsers, "actifs"],
      [item.completed, "exercices"],
      [item.autonomyShare == null ? "—" : `${item.autonomyShare} %`, "en autonomie"],
    ].forEach(([value, label]) => {
      const figure = el("div", "app-figure");
      figure.append(el("strong", "", String(value)), el("span", "", label));
      figures.append(figure);
    });
    const appRows = allRows.filter((row) => row.app === item.app);
    card.append(
      head,
      figures,
      el("p", "app-caption", "Exercices terminés par semaine"),
      sparkBars(D.weeklySeries(journal, { app: item.app, weeks, now }), `${item.label} : exercices terminés par semaine`),
      el("p", "app-caption", `Niveau validé (${item.users} usager${item.users > 1 ? "s" : ""})`),
      levelStack(D.levelDistribution(appRows)),
    );
    return card;
  }));
}

// --- Petits éléments du tableau des usagers -------------------------------------------------------

function appChip(row) {
  return el("span", `app-chip app-${row.app}`, row.appLabel);
}

function miniBar(done, total, text) {
  const wrap = el("div", "mini");
  const track = el("div", "mini-track");
  const fill = el("div", "mini-fill");
  fill.style.width = `${total ? Math.min(100, (done / total) * 100) : 0}%`;
  track.append(fill);
  wrap.append(el("span", "mini-text", text), track);
  return wrap;
}

function levelPill(level) {
  const pill = el("span", `level-pill level-${level}`);
  const dots = el("span", "level-dots");
  dots.setAttribute("aria-hidden", "true");
  dots.textContent = level > 0 ? "●".repeat(level) + "○".repeat(4 - level) : "○○○○";
  pill.append(dots, el("span", "", level > 0 ? D.LEVEL_NAMES[level] : "Aucun"));
  return pill;
}

function relativeDays(days) {
  if (days == null) return "—";
  if (days === 0) return "aujourd'hui";
  if (days === 1) return "hier";
  return `il y a ${days} j`;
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
  td.colSpan = 10;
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
  // Onglets : un usager est inactif s'il ne s'est connecté à aucun atelier depuis 3 semaines.
  // La recherche par code porte sur tous les usagers, quel que soit l'onglet.
  const inactive = D.inactiveCodes(rows);
  const allCodes = new Set(rows.map((row) => row.code));
  $("count-active").textContent = String(allCodes.size - inactive.size);
  $("count-inactive").textContent = String(inactive.size);
  $("count-all").textContent = String(allCodes.size);
  document.querySelectorAll("[data-view]").forEach((tab) => {
    tab.setAttribute("aria-selected", String(tab.dataset.view === state.view));
  });
  const inView = (row) => state.view === "all"
    || (state.view === "inactive" ? inactive.has(row.code) : !inactive.has(row.code));
  const matches = (row) => row.code.includes(query) || (row.lastWorkstation || "").toUpperCase().includes(query);
  const visible = rows
    .filter((row) => (query ? matches(row) : inView(row)))
    .sort(compareRows);
  const body = $("users-table").querySelector("tbody");
  const lines = [];
  visible.forEach((row) => {
    const key = `${row.code}|${row.app}`;
    const tr = el("tr", `row-${row.app}${row.inactive ? " inactive" : ""}`);
    tr.tabIndex = 0;
    tr.setAttribute("aria-expanded", String(state.openCode === key));
    const lastExercise = row.lastExercise
      ? `Ex. ${row.lastExercise.num} - ${row.lastExercise.title}${row.lastExercise.done ? " (terminé)" : ""}`
      : "—";
    const cell = (className, content) => {
      const td = el("td", className);
      if (content instanceof Node) td.append(content);
      else td.textContent = content;
      return td;
    };
    const current = row.currentLevel;
    const currentCell = !row.hasStats
      ? "—"
      : !current
        ? "Tous validés"
        : miniBar(current.done, current.goal,
          `${D.LEVEL_NAMES[current.level] || `Niveau ${current.level}`} ${current.done}/${current.goal} · ${current.autonomous}/${current.autonomyNeeded} autonomie`);
    const days = D.daysSince(row.lastActivity);
    const activity = el("div", "activity");
    activity.append(el("span", "activity-date", row.lastActivity ? formatDate(row.lastActivity) : "—"), el("span", "activity-ago", relativeDays(days)));
    if (row.inactive) activity.append(el("span", "badge-inactive", "Inactif"));
    activity.title = formatDate(row.lastActivity, true);
    const lastCell = cell("small last-exercise", lastExercise);
    lastCell.title = lastExercise;
    tr.append(
      cell("code", row.code),
      cell("", appChip(row)),
      cell("", row.hasStats ? miniBar(row.completed, row.total, `${row.completed}/${row.total}`) : "—"),
      cell("", row.hasStats ? levelPill(row.validatedLevel) : "—"),
      cell("small", currentCell),
      cell("num", row.autonomyShare == null ? "—" : `${row.autonomyShare} %`),
      cell("num", row.hasStats ? String(row.activeDays) : "—"),
      lastCell,
      cell("workstation", row.lastWorkstation || "—"),
      cell("", activity),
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
  const shownUsers = new Set(visible.map((row) => row.code)).size;
  const scope = query ? "trouvé" + (shownUsers > 1 ? "s" : "") + " dans tous les usagers" : VIEW_LABELS[state.view];
  $("users-count").textContent = `${shownUsers} usager${shownUsers > 1 ? "s" : ""} ${scope}, ${visible.length} ligne${visible.length > 1 ? "s" : ""} (une par atelier suivi). Inactif : aucune connexion depuis 3 semaines (${D.INACTIVE_DAYS} jours). Cliquez sur une ligne pour le détail par thème.`.replace(/  +/g, " ");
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
  const allRows = D.buildRows(state.data, { now });
  renderAppSummary(D.appSummaries(allRows, state.data.journal, { days, now }), { allRows, journal: state.data.journal, weeks, now });
  renderWeeklyChart(D.weeklySeries(state.data.journal, { app, weeks, now }));
  renderHBars("level-chart", D.levelDistribution(rows));
  renderHBars("bucket-chart", D.progressBuckets(rows));
  renderUsers(rows);
  $("sheet-notice").hidden = state.data.sheetConfigured !== false;
  $("generated-at").textContent = `Données du ${formatDate(state.data.generatedAt, true)}`;
}

// --- Version du site (comme la page d'accueil) ---------------------------------------------------

async function loadVersion() {
  try {
    const response = await fetch("../releases/releases.json", { cache: "no-store" });
    const data = await response.json();
    if (data && data.version) $("global-version-value").textContent = `v${data.version}`;
  } catch {
    $("global-version-value").textContent = "v?";
  }
}

loadVersion();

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
document.querySelectorAll("[data-view]").forEach((tab) => {
  tab.addEventListener("click", () => {
    state.view = tab.dataset.view;
    state.openCode = "";
    render();
  });
});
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
