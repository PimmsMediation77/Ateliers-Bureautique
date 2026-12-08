// Collecte les avis de fin d'exercice dans des dossiers d'apprenants (poste, clé USB, partage)
// et les ajoute, anonymisés et dédoublonnés, au recueil reports/avis-apprenants.json.
//
// Usage :
//   npm run feedback:collect -- "E:\\" "D:\\Ateliers\\Fatima"
//   npm run feedback:collect -- --dry-run "E:\\"
//
// Le script cherche récursivement les fichiers progression-word.json, progression-excel.json,
// progression-powerpoint.json (et progression-atelier.json). On peut le relancer pour chaque clé :
// un avis déjà recueilli n'est pas compté deux fois.

import fs from "node:fs/promises";
import path from "node:path";
import {
  mergeProgressFeedback,
  readFeedbackStore,
  writeFeedbackStore,
} from "../packages/atelier-core/catalog/feedback-store.mjs";

const ROOT = process.cwd();
const STORE_PATH = path.join(ROOT, "reports", "avis-apprenants.json");
const PROGRESS_FILE = /^progression-(word|excel|powerpoint|atelier)\.json$/i;
const SKIPPED_DIRS = new Set(["node_modules", ".git", "$RECYCLE.BIN", "System Volume Information", "AppData"]);
const MAX_DEPTH = 8;

function parseArgs(argv) {
  const options = { dryRun: false, folders: [] };
  for (const arg of argv) {
    if (arg === "--dry-run") options.dryRun = true;
    else if (arg === "--help" || arg === "-h") options.help = true;
    else options.folders.push(arg);
  }
  return options;
}

async function findProgressFiles(dir, depth = 0, found = []) {
  if (depth > MAX_DEPTH) return found;
  let entries = [];
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return found; // dossier illisible (droits, lecteur retiré) : on passe
  }
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!SKIPPED_DIRS.has(entry.name)) await findProgressFiles(fullPath, depth + 1, found);
    } else if (PROGRESS_FILE.test(entry.name)) {
      found.push(fullPath);
    }
  }
  return found;
}

const options = parseArgs(process.argv.slice(2));
if (options.help || !options.folders.length) {
  console.log("Usage : npm run feedback:collect -- [--dry-run] <dossier> [<dossier> ...]");
  process.exit(options.help ? 0 : 1);
}

const store = await readFeedbackStore(STORE_PATH);
const before = Object.keys(store.entries).length;
const totals = { files: 0, unreadable: 0, added: 0, duplicates: 0, ignored: 0, remote: 0 };

for (const folder of options.folders) {
  const files = await findProgressFiles(path.resolve(folder));
  console.log(`${folder} : ${files.length} fichier(s) de progression`);
  for (const file of files) {
    totals.files += 1;
    try {
      const progress = JSON.parse((await fs.readFile(file, "utf8")).replace(/^\uFEFF/, ""));
      const result = mergeProgressFeedback(store, progress);
      totals.added += result.added;
      totals.duplicates += result.duplicates;
      totals.ignored += result.ignored;
      totals.remote += result.remote;
    } catch {
      totals.unreadable += 1;
      console.warn(`  Illisible, ignoré : ${file}`);
    }
  }
}

console.log("");
console.log(`Fichiers lus        : ${totals.files - totals.unreadable} / ${totals.files}`);
console.log(`Nouveaux avis       : ${totals.added}`);
console.log(`Déjà recueillis     : ${totals.duplicates}`);
console.log(`Avis incomplets     : ${totals.ignored}`);
console.log(`Déjà envoyés en ligne : ${totals.remote} (comptés par le script distant)`);
console.log(`Total dans le recueil : ${before} → ${Object.keys(store.entries).length}`);

if (options.dryRun) {
  console.log("\n--dry-run : rien n'a été écrit.");
} else if (totals.added > 0) {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await writeFeedbackStore(STORE_PATH, store);
  console.log(`\nRecueil mis à jour : ${path.relative(ROOT, STORE_PATH)}`);
} else {
  console.log("\nAucun nouvel avis : recueil inchangé.");
}
