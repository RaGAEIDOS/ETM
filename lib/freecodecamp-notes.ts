"use client";

/**
 * Personal notes for the freeCodeCamp engineering track.
 *
 * Notes are free text keyed by lesson id ("fcc-el-01"…"fcc-drv-06").
 * They are private learning data, so they live under their own localStorage key
 * and are included in "Export my data" / "Delete my data" alongside the progress file.
 */

export const FREECODECAMP_NOTES_KEY = "etm-freecodecamp-notes-v1";

export interface FreecodecampNote {
  text: string;
  updatedAt: string;
}

export type FreecodecampNotesMap = Record<string, FreecodecampNote>;

function isNote(v: unknown): v is FreecodecampNote {
  return (
    !!v &&
    typeof v === "object" &&
    typeof (v as FreecodecampNote).text === "string" &&
    typeof (v as FreecodecampNote).updatedAt === "string"
  );
}

export function loadFreecodecampNotes(): FreecodecampNotesMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(FREECODECAMP_NOTES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object") return {};
    const out: FreecodecampNotesMap = {};
    for (const [k, v] of Object.entries(parsed as Record<string, unknown>)) {
      if (isNote(v)) out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

export function saveFreecodecampNote(lessonId: string, text: string): FreecodecampNote | null {
  if (typeof window === "undefined") return null;
  const all = loadFreecodecampNotes();
  const note: FreecodecampNote = { text, updatedAt: new Date().toISOString() };
  if (text.trim() === "") {
    delete all[lessonId];
  } else {
    all[lessonId] = note;
  }
  try {
    window.localStorage.setItem(FREECODECAMP_NOTES_KEY, JSON.stringify(all));
  } catch {
    /* storage may be blocked */
  }
  return text.trim() === "" ? null : note;
}

/** Union merge; when both sides have a note for a lesson, the newer one wins. */
export function mergeFreecodecampNotes(
  a: FreecodecampNotesMap,
  b: FreecodecampNotesMap,
): FreecodecampNotesMap {
  const out: FreecodecampNotesMap = { ...a };
  for (const [k, v] of Object.entries(b)) {
    const existing = out[k];
    if (!existing || v.updatedAt > existing.updatedAt) out[k] = v;
  }
  return out;
}

/** Merge an exported notes payload into the device's notes. Returns how many
 *  notes were taken from the file. Never throws. */
export function importFreecodecampNotes(raw: unknown): number {
  if (!raw || typeof raw !== "object") return 0;
  const clean: FreecodecampNotesMap = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
    if (isNote(v)) clean[k] = v;
  }
  const merged = mergeFreecodecampNotes(loadFreecodecampNotes(), clean);
  try {
    window.localStorage.setItem(FREECODECAMP_NOTES_KEY, JSON.stringify(merged));
  } catch {
    /* ignore */
  }
  return Object.keys(clean).length;
}

export function deleteFreecodecampNotes(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(FREECODECAMP_NOTES_KEY);
  } catch {
    /* ignore */
  }
}