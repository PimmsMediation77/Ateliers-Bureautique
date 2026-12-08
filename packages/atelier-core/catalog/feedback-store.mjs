// Recueil anonyme des avis de fin d'exercice (difficulté, clarté, autonomie).
//
// Les avis sont lus dans les fichiers de progression des apprenants (dossier ProgressionAtelier),
// qui peuvent se trouver sur des postes ou des clés USB différents. Le recueil est cumulatif :
// on peut fusionner plusieurs collectes successives sans compter deux fois le même avis.
//
// Confidentialité : ni nom, ni dossier, ni commentaire libre, ni date ne sont conservés.
// Chaque avis est identifié par une empreinte (SHA-256 tronquée) qui sert seulement au dédoublonnage.

import crypto from "node:crypto";
import fs from "node:fs/promises";
import { FEEDBACK_VALUES, addFeedbackToCounts, emptyFeedbackCounts } from "./difficulty.mjs";

export const FEEDBACK_STORE_VERSION = 1;

/** Déduit l'atelier depuis l'id d'exercice (`ex-001` = Word, `excel-ex-001`, `powerpoint-ex-001`). */
export function appFromExerciseId(exerciseId) {
  const id = String(exerciseId || "");
  if (/^excel-ex-\d+$/.test(id)) return "excel";
  if (/^powerpoint-ex-\d+$/.test(id)) return "powerpoint";
  if (/^ex-\d+$/.test(id)) return "word";
  return null;
}

export function emptyFeedbackStore() {
  return { version: FEEDBACK_STORE_VERSION, updatedAt: null, entries: {} };
}

function isValidEntry(entry) {
  if (!entry || typeof entry !== "object") return false;
  return Object.entries(FEEDBACK_VALUES).every(([question, values]) => values.includes(entry[question]));
}

function fingerprint(entry) {
  const key = [entry.exerciseId, entry.submittedAt, entry.difficulty, entry.clarity, entry.autonomy].join("|");
  return crypto.createHash("sha256").update(key).digest("hex").slice(0, 16);
}

/**
 * Ajoute au recueil les avis d'un objet de progression (contenu d'un progression-*.json).
 * @returns {{ added: number, duplicates: number, ignored: number }}
 */
export function mergeProgressFeedback(store, progress) {
  const result = { added: 0, duplicates: 0, ignored: 0, remote: 0 };
  const feedback = progress && Array.isArray(progress.feedback) ? progress.feedback : [];
  for (const entry of feedback) {
    // Déjà compté par le script distant au moment de l'avis : ne pas le compter deux fois.
    if (entry && entry.remote === true) {
      result.remote += 1;
      continue;
    }
    const app = appFromExerciseId(entry && entry.exerciseId);
    if (!app || !isValidEntry(entry) || !entry.submittedAt) {
      result.ignored += 1;
      continue;
    }
    const key = fingerprint(entry);
    if (store.entries[key]) {
      result.duplicates += 1;
      continue;
    }
    store.entries[key] = {
      app,
      exerciseId: entry.exerciseId,
      difficulty: entry.difficulty,
      clarity: entry.clarity,
      autonomy: entry.autonomy,
    };
    result.added += 1;
  }
  return result;
}

/** Compteurs d'avis par exercice pour un atelier : Map<exerciseId, counts>. */
export function countFeedbackByExercise(store, app) {
  const byExercise = new Map();
  for (const entry of Object.values((store && store.entries) || {})) {
    if (entry.app !== app) continue;
    if (!byExercise.has(entry.exerciseId)) byExercise.set(entry.exerciseId, emptyFeedbackCounts());
    addFeedbackToCounts(byExercise.get(entry.exerciseId), entry);
  }
  return byExercise;
}

export async function readFeedbackStore(filePath) {
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw.replace(/^﻿/, ""));
    if (!parsed || typeof parsed.entries !== "object") return emptyFeedbackStore();
    return { ...emptyFeedbackStore(), ...parsed };
  } catch (error) {
    if (error && error.code === "ENOENT") return emptyFeedbackStore();
    throw error;
  }
}

export async function writeFeedbackStore(filePath, store) {
  // Clés triées : diffs stables d'une collecte à l'autre.
  const entries = Object.fromEntries(Object.keys(store.entries).sort().map((key) => [key, store.entries[key]]));
  const output = { version: FEEDBACK_STORE_VERSION, updatedAt: new Date().toISOString(), entries };
  await fs.writeFile(filePath, `${JSON.stringify(output, null, 2)}\n`, "utf8");
}
