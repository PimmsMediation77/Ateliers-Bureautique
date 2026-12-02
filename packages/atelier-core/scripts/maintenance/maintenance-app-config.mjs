// Paramètres propres à chaque atelier pour les scripts de maintenance du contenu
// (scrape-exercises, audit-exercises).
// Usage : node packages/atelier-core/scripts/maintenance/<script>.mjs <dossier-de-l-atelier>
// (depuis apps/<atelier>, `npm run scrape:data` / `audit:data` passent « . »).
// Nouvel atelier : ajouter ici une entrée (voir docs/AJOUTER_UN_ATELIER.md).
import path from "node:path";

const APPS = {
  excel: {
    label: "Excel",
    officeExtension: "xlsx",
    // Page sommaire clic-formation lue par scrape-exercises (modules puis exercices).
    indexUrl: "https://www.clic-formation.net/tableur.html",
  },
  powerpoint: {
    label: "PowerPoint",
    officeExtension: "pptx",
    // Pas de page sommaire : les 6 exercices (exercice-ppt-N.html) ont été saisis à la main.
    indexUrl: null,
  },
};

export function resolveMaintenanceApp(argv = process.argv) {
  const root = path.resolve(argv[2] || process.cwd());
  const key = path.basename(root);
  const config = APPS[key];
  if (!config) {
    throw new Error(`Atelier inconnu « ${key} » : ajoutez-le dans maintenance-app-config.mjs.`);
  }
  return { root, key, ...config };
}
