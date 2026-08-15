export interface Note {
  id: string;
  note: string;
  isDone: boolean;
  isExpanded: boolean;
}

const STORAGE_KEY = "data";

function createId(): string {
  return crypto.randomUUID();
}

/** Migrates legacy notes (index-based, `isResize`) into the typed shape. */
export function normalizeNotes(raw: unknown): Note[] {
  if (!Array.isArray(raw)) {
    return [];
  }

  return raw.map((item) => {
    const record = item as Record<string, unknown>;
    const hasExpandFlag =
      typeof record.isExpanded === "boolean" ||
      typeof record.isResize === "boolean";

    return {
      id: typeof record.id === "string" ? record.id : createId(),
      note: typeof record.note === "string" ? record.note : "",
      isDone: Boolean(record.isDone),
      // New notes without a flag default to expanded so auto-grow is visible.
      isExpanded: hasExpandFlag
        ? Boolean(record.isExpanded ?? record.isResize)
        : true,
    };
  });
}

export function loadNotes(): Note[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return [];
    }

    const parsed = JSON.parse(raw) as unknown;
    const notes = normalizeNotes(parsed);
    const needsMigration =
      Array.isArray(parsed) &&
      parsed.some(
        (item) =>
          !item ||
          typeof item !== "object" ||
          typeof (item as { id?: unknown }).id !== "string" ||
          typeof (item as { isExpanded?: unknown }).isExpanded !== "boolean",
      );

    if (needsMigration) {
      saveNotes(notes);
    }

    return notes;
  } catch {
    return [];
  }
}

export function saveNotes(notes: Note[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

export function createNote(text: string): Note {
  return {
    id: createId(),
    note: text.trim(),
    isDone: false,
    isExpanded: true,
  };
}
