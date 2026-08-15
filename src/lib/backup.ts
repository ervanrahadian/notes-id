import type { Note } from "@/lib/notes";
import { normalizeNotes } from "@/lib/notes";

export const BACKUP_VERSION = 1;

export interface NotesBackup {
  version: number;
  exportedAt: string;
  notes: Note[];
}

export type ImportMode = "replace" | "merge";

function createId(): string {
  return crypto.randomUUID();
}

export function buildBackup(notes: Note[]): NotesBackup {
  return {
    version: BACKUP_VERSION,
    exportedAt: new Date().toISOString(),
    notes,
  };
}

export function downloadNotesJson(notes: Note[]): void {
  const backup = buildBackup(notes);
  const blob = new Blob([JSON.stringify(backup, null, 2)], {
    type: "application/json",
  });
  const url = URL.createObjectURL(blob);
  const stamp = new Date().toISOString().slice(0, 10);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `notes-id-backup-${stamp}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}

/** Accepts either a versioned backup object or a bare notes array. */
export function parseNotesBackup(raw: unknown): Note[] {
  if (Array.isArray(raw)) {
    return normalizeNotes(raw);
  }

  if (!raw || typeof raw !== "object") {
    throw new Error("Invalid backup file.");
  }

  const record = raw as Record<string, unknown>;
  if (!Array.isArray(record.notes)) {
    throw new Error("Backup file is missing a notes list.");
  }

  return normalizeNotes(record.notes);
}

export async function readNotesFromFile(file: File): Promise<Note[]> {
  const text = await file.text();
  let parsed: unknown;

  try {
    parsed = JSON.parse(text) as unknown;
  } catch {
    throw new Error("That file is not valid JSON.");
  }

  const notes = parseNotesBackup(parsed);
  if (notes.length === 0) {
    throw new Error("That backup has no notes.");
  }

  return notes;
}

export function applyImport(
  current: Note[],
  imported: Note[],
  mode: ImportMode,
): Note[] {
  if (mode === "replace") {
    return imported;
  }

  const existingIds = new Set(current.map((note) => note.id));

  const mergedIncoming = imported.map((note) =>
    existingIds.has(note.id) ? { ...note, id: createId() } : note,
  );

  return [...mergedIncoming, ...current];
}
