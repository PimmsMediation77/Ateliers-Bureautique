// Admin local des ateliers (voir packages/atelier-core/docs/FEATURE_ADMIN_CATALOGUE.md).
// Lancement : `npm run admin` à la racine du dépôt, puis ouvrir http://127.0.0.1:8790/
//
// Sécurité : écoute uniquement sur 127.0.0.1 ; l'en-tête Host est vérifié (protection contre le
// « DNS rebinding ») et les écritures exigent l'en-tête X-Atelier-Admin, qu'une page tierce ne peut
// pas envoyer sans pré-vérification CORS (jamais acceptée ici).

import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { APPS } from "../atelier-core/catalog/fs-store.mjs";
import { buildLevelsView, saveLevels } from "./lib/levels-service.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(HERE, "..", "..");
const UI_DIR = path.join(HERE, "ui");
const HOST = "127.0.0.1";
const PORT = Number(process.env.ATELIER_ADMIN_PORT) || 8790;
const MAX_BODY = 256 * 1024;

const CONTENT_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
};

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" });
  res.end(JSON.stringify(payload));
}

function isAllowedHost(hostHeader) {
  return hostHeader === `${HOST}:${PORT}` || hostHeader === `localhost:${PORT}`;
}

async function readJsonBody(req) {
  let size = 0;
  const chunks = [];
  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY) throw Object.assign(new Error("Requête trop volumineuse"), { status: 413 });
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}");
  } catch {
    throw Object.assign(new Error("JSON invalide"), { status: 400 });
  }
}

async function serveStatic(res, pathname) {
  const relative = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
  const filePath = path.resolve(UI_DIR, relative);
  if (!filePath.startsWith(UI_DIR + path.sep)) return sendJson(res, 404, { error: "Introuvable" });
  try {
    const body = await fs.readFile(filePath);
    res.writeHead(200, {
      "Content-Type": CONTENT_TYPES[path.extname(filePath)] || "application/octet-stream",
      "Cache-Control": "no-store",
    });
    res.end(body);
  } catch {
    sendJson(res, 404, { error: "Introuvable" });
  }
}

async function handle(req, res) {
  if (!isAllowedHost(req.headers.host)) return sendJson(res, 403, { error: "Hôte refusé" });
  const url = new URL(req.url, `http://${req.headers.host}`);
  const levelsMatch = url.pathname.match(/^\/api\/levels\/([a-z]+)$/);

  if (url.pathname === "/api/apps" && req.method === "GET") {
    return sendJson(res, 200, { apps: APPS });
  }

  if (levelsMatch) {
    const app = levelsMatch[1];
    if (!APPS.includes(app)) return sendJson(res, 404, { error: `Atelier inconnu : ${app}` });

    if (req.method === "GET") {
      return sendJson(res, 200, await buildLevelsView(REPO_ROOT, app));
    }
    if (req.method === "POST") {
      if (req.headers["x-atelier-admin"] !== "1") return sendJson(res, 403, { error: "En-tête X-Atelier-Admin manquant" });
      const body = await readJsonBody(req);
      const result = await saveLevels(REPO_ROOT, app, body.changes);
      return sendJson(res, result.ok ? 200 : 422, result);
    }
    return sendJson(res, 405, { error: "Méthode non autorisée" });
  }

  if (req.method === "GET" && !url.pathname.startsWith("/api/")) return serveStatic(res, url.pathname);
  return sendJson(res, 404, { error: "Introuvable" });
}

const server = http.createServer((req, res) => {
  handle(req, res).catch((error) => {
    console.error(error);
    sendJson(res, error.status || 500, { error: error.status ? error.message : "Erreur interne" });
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Admin des ateliers : http://${HOST}:${PORT}/`);
  console.log("Ctrl+C pour arrêter.");
});
