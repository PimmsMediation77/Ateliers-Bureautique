// Lecture / écriture des fichiers du catalogue d'un atelier, en préservant leur format
// (JSON indenté sur 2 espaces, fin de ligne LF, saut de ligne final) pour des diffs lisibles.

import fs from "node:fs/promises";
import path from "node:path";
import vm from "node:vm";

export const APPS = Object.freeze(["word", "excel", "powerpoint"]);

export const APP_LABELS = Object.freeze({ word: "Word", excel: "Excel", powerpoint: "PowerPoint" });

export function assertApp(app) {
  if (!APPS.includes(app)) throw new Error(`Atelier inconnu : ${app}`);
}

export function catalogPath(root, app) {
  assertApp(app);
  return path.join(root, "apps", app, "data", "exercises.structured.json");
}

export async function readCatalog(root, app) {
  const raw = await fs.readFile(catalogPath(root, app), "utf8");
  return JSON.parse(raw.replace(/^﻿/, ""));
}

export function serializeCatalog(catalog) {
  return `${JSON.stringify(catalog, null, 2)}\n`;
}

/** Écrit le catalogue de façon atomique (fichier temporaire puis renommage). */
export async function writeCatalog(root, app, catalog) {
  const target = catalogPath(root, app);
  const temp = `${target}.tmp-${process.pid}`;
  await fs.writeFile(temp, serializeCatalog(catalog), "utf8");
  await fs.rename(temp, target);
}

/**
 * Lit availability-overrides.js (script navigateur `window.<APP>_ATELIER_AVAILABILITY_OVERRIDES = {...}`)
 * dans un bac à sable. Renvoie { modules: Set<id inactif>, exercises: Set<id inactif> }.
 */
export async function readInactiveIds(root, app) {
  assertApp(app);
  const file = path.join(root, "apps", app, "data", "availability-overrides.js");
  const inactive = { modules: new Set(), exercises: new Set() };
  let source = "";
  try {
    source = await fs.readFile(file, "utf8");
  } catch (error) {
    if (error && error.code === "ENOENT") return inactive;
    throw error;
  }
  const sandbox = { window: {} };
  vm.runInNewContext(source, sandbox, { timeout: 1000 });
  const overrides = Object.values(sandbox.window)[0] || {};
  for (const kind of ["modules", "exercises"]) {
    for (const [id, value] of Object.entries(overrides[kind] || {})) {
      if (value && value.active === false) inactive[kind].add(id);
    }
  }
  return inactive;
}
