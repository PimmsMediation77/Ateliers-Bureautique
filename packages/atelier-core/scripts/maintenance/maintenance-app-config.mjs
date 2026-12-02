// Paramètres propres à chaque atelier pour les scripts de maintenance du contenu
// (scrape-exercises, revise-exercises, audit-exercises), communs à Excel et PowerPoint.
// Usage : node packages/atelier-core/scripts/maintenance/<script>.mjs <dossier-de-l-atelier>
// (depuis apps/<atelier>, `npm run scrape:data` / `revise:data` / `audit:data` passent « . »).
import path from "node:path";

// Les textes de consignes générés restent sans accents, comme les données d'origine.
const APPS = {
  excel: {
    label: "Excel",
    officeExtension: "xlsx",
    blankDocumentLabel: "Classeur vierge",
    newDocument: "un nouveau classeur",
    ofDocument: "du classeur",
    yourWork: "votre feuille",
    toolsHint: "saisie, formules, mise en forme, donnees ou insertion",
    reviewStep: "Relisez le classeur et verifiez la coherence des donnees, calculs et formats avant validation.",
  },
  powerpoint: {
    label: "PowerPoint",
    officeExtension: "pptx",
    blankDocumentLabel: "Presentation vierge",
    newDocument: "une nouvelle presentation",
    ofDocument: "de la presentation",
    yourWork: "vos diapositives",
    toolsHint: "diapositives, texte, mise en forme, images ou animations",
    reviewStep: "Relisez la presentation et verifiez la coherence des textes, images et mises en forme avant validation.",
  },
};

export function resolveMaintenanceApp(argv = process.argv) {
  const root = path.resolve(argv[2] || process.cwd());
  const key = path.basename(root);
  const config = APPS[key];
  if (!config) {
    throw new Error(`Atelier inconnu « ${key} » : passez le dossier apps/excel ou apps/powerpoint.`);
  }
  return { root, key, ...config };
}
