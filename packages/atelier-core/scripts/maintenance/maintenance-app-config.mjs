// Paramètres propres à chaque atelier pour les scripts de maintenance du contenu
// (scrape-exercises = outil d'import clic-formation, audit-exercises).
// Usage depuis la racine : npm run atelier:import -- <atelier> [--catalogue] [--index <url>] [--label <nom>]
// Depuis apps/<atelier> : npm run scrape:data / audit:data (qui passent « . »).
// Nouvel atelier : ajouter ici une entrée (voir docs/AJOUTER_UN_ATELIER.md).
import path from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "..", "..");

const APPS = {
  word: {
    label: "Word",
    officeExtension: "docx",
    // Page sommaire clic-formation lue par l'import (sections h3, modules, liens d'exercices).
    indexUrl: "https://www.clic-formation.net/word.html",
  },
  excel: {
    label: "Excel",
    officeExtension: "xlsx",
    indexUrl: "https://www.clic-formation.net/tableur.html",
  },
  powerpoint: {
    label: "PowerPoint",
    officeExtension: "pptx",
    // Pas de page sommaire : les 6 exercices (exercice-ppt-N.html) ont été saisis à la main.
    indexUrl: null,
  },
};

function readOption(args, name) {
  const index = args.indexOf(name);
  if (index < 0) return null;
  const value = args[index + 1];
  if (!value || value.startsWith("--")) throw new Error(`Valeur manquante après ${name}.`);
  return value;
}

// Premier argument : clé d'atelier (« word ») ou dossier de l'atelier (« . », « apps/word »).
// --index et --label permettent d'essayer un sommaire avant de l'ajouter dans APPS.
export function resolveMaintenanceApp(argv = process.argv) {
  const args = argv.slice(2);
  const optionsWithValue = new Set(["--index", "--label"]);
  const positional = args.find((arg, i) => !arg.startsWith("--") && !optionsWithValue.has(args[i - 1]));
  const target = positional || ".";
  const looksLikeKey = /^[a-z][a-z0-9-]*$/.test(target);
  const root = looksLikeKey ? path.join(REPO_ROOT, "apps", target) : path.resolve(target);
  const key = path.basename(root);
  const indexOverride = readOption(args, "--index");
  const labelOverride = readOption(args, "--label");
  const known = APPS[key];
  if (!known && !indexOverride) {
    throw new Error(`Atelier inconnu « ${key} » : ajoutez-le dans maintenance-app-config.mjs, ou essayez avec --index <url> --label <nom>.`);
  }
  return {
    root,
    key,
    label: labelOverride || known?.label || key,
    officeExtension: known?.officeExtension || "docx|xlsx|pptx|pub|accdb|pbix",
    indexUrl: indexOverride || known?.indexUrl || null,
    catalogueOnly: args.includes("--catalogue"),
  };
}
