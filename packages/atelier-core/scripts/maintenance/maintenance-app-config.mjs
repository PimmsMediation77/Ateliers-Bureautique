// Paramètres propres à chaque atelier pour les scripts de maintenance du contenu
// (scrape-exercises, revise-exercises, audit-exercises), communs à Excel et PowerPoint.
// Usage : node packages/atelier-core/scripts/maintenance/<script>.mjs <dossier-de-l-atelier>
// (depuis apps/<atelier>, `npm run scrape:data` / `revise:data` / `audit:data` passent « . »).
import path from "node:path";

const APPS = {
  excel: { label: "Excel", officeExtension: "xlsx", blankDocumentLabel: "Classeur vierge" },
  powerpoint: { label: "PowerPoint", officeExtension: "pptx", blankDocumentLabel: "Presentation vierge" },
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
