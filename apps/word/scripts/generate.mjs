// Génère les fichiers non versionnés de l'atelier : data/exercises.js, js/core/ et css/core/.
// Appelé par `npm test` et `npm run sync:app` ; à lancer après un clone ou une modification du core.
import path from "node:path";
import { fileURLToPath } from "node:url";
import { syncBrowserRuntime } from "../../../packages/atelier-core/scripts/sync-browser-runtime.mjs";
import "./build-data-js.mjs";

const SCRIPT_DIR = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SCRIPT_DIR, "..");

const count = syncBrowserRuntime({ appRoot: ROOT, logger: { log() {} } });
console.log(`[generate] exercises.js et ${count} fichier(s) du runtime partagé générés.`);
