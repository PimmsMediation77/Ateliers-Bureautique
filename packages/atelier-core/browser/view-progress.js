(() => {
// Page « Mes progrès » (anneau, paliers, thèmes, courbe, ressenti) et notification de fin d'exercice.
const { SVG_NS, escapeHtml, frenchTypography, shortDate, formatProgressLine, renderProgressRing, renderLevelScale } = window.AtelierViewHelpers;

function createAtelierProgressView(config = {}) {
  const documentRef = config.documentRef || document;
  const windowRef = config.windowRef || window;
  const byId = (id) => documentRef.getElementById(id);
  const refs = {
    progressCompleted: byId("progress-stat-completed"),
    progressLevel: byId("progress-stat-level"),
    progressCurve: byId("progress-curve"),
    progressRing: byId("progress-ring"),
    progressLevelScale: byId("progress-level-scale"),
    progressThemeList: byId("progress-theme-list"),
    progressUsabilitySummary: byId("progress-usability-summary"),
    progressUsabilityList: byId("progress-usability-list"),
  };
  const state = { toast: null, toastTimer: null };

  function render(vm) {
    if (refs.progressCompleted) refs.progressCompleted.textContent = frenchTypography(formatProgressLine(vm));
    if (refs.progressLevel) refs.progressLevel.textContent = vm.level;
    if (refs.progressRing) refs.progressRing.innerHTML = renderProgressRing(vm.percent);
    if (refs.progressLevelScale) refs.progressLevelScale.innerHTML = renderLevelScale(vm.levels, vm.level);
    renderThemeProgress(vm.themeRows);
    if (refs.progressCurve) renderCurve(vm.curveSeries);
    renderUsabilityReport(vm.usabilityReport);
  }

  function renderThemeProgress(rows) {
    if (!refs.progressThemeList) return;
    const list = Array.isArray(rows) ? rows : [];
    if (!list.length) {
      refs.progressThemeList.innerHTML = `<li class="empty">Aucun thème disponible.</li>`;
      return;
    }
    refs.progressThemeList.innerHTML = list
      .map((row) => {
        const complete = row.total > 0 && row.done >= row.total;
        const href = `#affinity/${encodeURIComponent(row.affinityId || "")}/${encodeURIComponent(row.id)}`;
        const label = `${row.name} : ${row.done} exercice${row.done > 1 ? "s" : ""} terminé${row.done > 1 ? "s" : ""} sur ${row.total}`;
        return `
          <li>
            <a class="progress-theme-row${complete ? " is-complete" : ""}" href="${href}" aria-label="${escapeHtml(frenchTypography(label))}">
              <span class="progress-theme-name">${escapeHtml(frenchTypography(row.name))}</span>
              <span class="progress-theme-bar" aria-hidden="true"><span style="width:${row.percent}%"></span></span>
              <span class="progress-theme-count" aria-hidden="true">${row.done}/${row.total}${complete ? " ✓" : ""}</span>
            </a>
          </li>`;
      })
      .join("");
  }

  // « Mon ressenti » : réponses du QCM de fin d'exercice, formulées pour l'apprenant.
  // Le rapport détaillé (moyennes, vigilance) reste exporté pour le formateur.
  function renderUsabilityReport(report) {
    if (!refs.progressUsabilitySummary || !refs.progressUsabilityList) return;
    const safeReport = report && typeof report === "object" ? report : {};
    const totalFeedback = Number(safeReport.totalFeedback || 0);

    if (!totalFeedback || !safeReport.counts) {
      refs.progressUsabilitySummary.innerHTML = "";
      refs.progressUsabilitySummary.hidden = true;
      refs.progressUsabilityList.innerHTML = `<li>Votre ressenti apparaîtra ici après votre premier exercice terminé.</li>`;
      return;
    }

    const { autonomy = {}, difficulty = {} } = safeReport.counts;
    const tiles = [
      ["💪", "En autonomie", autonomy.independent],
      ["🤝", "Avec un peu d'aide", autonomy.partial],
      ["🙋", "Avec de l'aide", autonomy.assisted],
      ["😓", "Trouvés difficiles", difficulty.hard],
    ];
    refs.progressUsabilitySummary.hidden = false;
    refs.progressUsabilitySummary.innerHTML = tiles
      .map(([icon, label, count]) => `
        <div class="stat feeling-stat">
          <p><span aria-hidden="true">${icon}</span> ${escapeHtml(label)}</p>
          <strong>${Number(count || 0)}</strong>
        </div>`)
      .join("");

    const flagLabels = {
      "difficulte elevee": "trouvé difficile",
      "clarte faible": "consignes peu claires",
      "autonomie faible": "fait avec de l'aide",
    };
    const flagged = Array.isArray(safeReport.flaggedExercises) ? safeReport.flaggedExercises : [];
    if (!flagged.length) {
      refs.progressUsabilityList.innerHTML = "<li>Aucun exercice à revoir : continuez comme ça !</li>";
      return;
    }
    refs.progressUsabilityList.innerHTML = [
      `<li class="feeling-list-head">À revoir si vous le souhaitez :</li>`,
      ...flagged.map((row) => `
        <li>
          <a href="#exercise/${encodeURIComponent(row.exerciseId)}"><strong>${escapeHtml(frenchTypography(row.exerciseLabel))}</strong></a>
          — ${escapeHtml(row.flags.map((flag) => flagLabels[flag] || flag).join(", "))}
          ${row.comment ? `<br><em>${escapeHtml(row.comment)}</em>` : ""}
        </li>`),
    ].join("");
  }

  // Notification de fin d'exercice : survit au passage à l'exercice suivant.
  function showCompletionToast(vm) {
    if (!state.toast) {
      const toast = documentRef.createElement("div");
      toast.className = "completion-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      toast.hidden = true;
      toast.addEventListener("click", (event) => {
        if (event.target.closest(".completion-toast-close, .completion-toast-link")) hideCompletionToast();
      });
      documentRef.body.appendChild(toast);
      state.toast = toast;
    }
    const title = vm.exerciseNum ? `Exercice ${vm.exerciseNum} terminé` : "Exercice terminé";
    state.toast.innerHTML = `
      <span class="completion-toast-icon" aria-hidden="true">✓</span>
      <span class="completion-toast-text">
        <strong>${escapeHtml(title)}</strong>
        <span>${escapeHtml(frenchTypography(`Palier : ${vm.level} · ${vm.percent} % de l'atelier`))}</span>
      </span>
      <a class="completion-toast-link" href="#progress">📊 Voir mes progrès</a>
      <button class="completion-toast-close" type="button" aria-label="Fermer la notification">×</button>`;
    state.toast.hidden = false;
    windowRef.clearTimeout(state.toastTimer);
    state.toastTimer = windowRef.setTimeout(() => hideCompletionToast(), 10000);
  }

  function hideCompletionToast() {
    windowRef.clearTimeout(state.toastTimer);
    if (state.toast) state.toast.hidden = true;
  }

  function renderCurve(series) {
    const svg = refs.progressCurve;
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    if (!series || series.length === 0) return;

    const width = 860;
    const height = 220;
    const left = 46;
    const right = 16;
    const top = 14;
    const bottom = 28;
    const chartW = width - left - right;
    const chartH = height - top - bottom;

    const maxValue = Math.max(8, ...series.map((p) => p.value));
    for (let i = 0; i <= 4; i += 1) {
      const y = top + (i / 4) * chartH;
      addLine(svg, left, y, left + chartW, y, "#e7dfd4", 1);
      const val = Math.round(maxValue - (i / 4) * maxValue);
      addText(svg, 8, y + 4, String(val), "#738292", 11);
    }

    const points = series.map((entry, index) => {
      const x = left + (index / (series.length - 1)) * chartW;
      const y = top + chartH - (entry.value / maxValue) * chartH;
      return { x, y, value: entry.value, day: entry.day };
    });

    const poly = documentRef.createElementNS(SVG_NS, "polyline");
    poly.setAttribute("points", points.map((p) => `${p.x},${p.y}`).join(" "));
    poly.setAttribute("fill", "none");
    poly.setAttribute("stroke", "#2e6f76");
    poly.setAttribute("stroke-width", "3");
    poly.setAttribute("stroke-linecap", "round");
    poly.setAttribute("stroke-linejoin", "round");
    svg.appendChild(poly);

    const first = points[0];
    const last = points[points.length - 1];
    addCircle(svg, first.x, first.y, 4, "#bc6f34");
    addCircle(svg, last.x, last.y, 5, "#2e6f76");
    addText(svg, last.x - 5, Math.max(12, last.y - 10), String(last.value), "#2e6f76", 11, "700");
    addText(svg, left, height - 8, shortDate(first.day), "#6c7b8a", 11);
    addText(svg, width - 46, height - 8, shortDate(last.day), "#6c7b8a", 11);
  }

  function addLine(svg, x1, y1, x2, y2, color, width) {
    const line = documentRef.createElementNS(SVG_NS, "line");
    line.setAttribute("x1", String(x1));
    line.setAttribute("y1", String(y1));
    line.setAttribute("x2", String(x2));
    line.setAttribute("y2", String(y2));
    line.setAttribute("stroke", color);
    line.setAttribute("stroke-width", String(width));
    svg.appendChild(line);
  }

  function addCircle(svg, x, y, r, fill) {
    const dot = documentRef.createElementNS(SVG_NS, "circle");
    dot.setAttribute("cx", String(x));
    dot.setAttribute("cy", String(y));
    dot.setAttribute("r", String(r));
    dot.setAttribute("fill", fill);
    svg.appendChild(dot);
  }

  function addText(svg, x, y, text, fill, size, weight) {
    const label = documentRef.createElementNS(SVG_NS, "text");
    label.setAttribute("x", String(x));
    label.setAttribute("y", String(y));
    label.setAttribute("fill", fill);
    label.setAttribute("font-size", String(size));
    if (weight) label.setAttribute("font-weight", weight);
    label.textContent = text;
    svg.appendChild(label);
  }

  return {
    render,
    renderThemeProgress,
    renderUsabilityReport,
    renderCurve,
    showCompletionToast,
    hideCompletionToast,
  };
}

window.createAtelierProgressView = createAtelierProgressView;
})();
