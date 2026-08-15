import { useEffect, useId, useRef, useState, type ChangeEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  HiArrowDownTray,
  HiArrowUpTray,
  HiXMark,
} from "react-icons/hi2";

import {
  applyImport,
  downloadNotesJson,
  readNotesFromFile,
  type ImportMode,
} from "@/lib/backup";
import type { Note } from "@/lib/notes";
import { cn } from "@/lib/utils";

interface NotesBackupActionsProps {
  notes: Note[];
  onImport: (next: Note[]) => void;
}

export function NotesBackupActions({
  notes,
  onImport,
}: NotesBackupActionsProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();
  const [pendingNotes, setPendingNotes] = useState<Note[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const closeDialog = () => {
    setPendingNotes(null);
    setError(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  useEffect(() => {
    if (!pendingNotes) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDialog();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pendingNotes]);

  const handleExport = () => {
    setError(null);
    downloadNotesJson(notes);
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    try {
      const imported = await readNotesFromFile(file);
      setError(null);
      setPendingNotes(imported);
    } catch (err) {
      setPendingNotes(null);
      setError(err instanceof Error ? err.message : "Could not read that file.");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  const handleConfirm = (mode: ImportMode) => {
    if (!pendingNotes) {
      return;
    }

    onImport(applyImport(notes, pendingNotes, mode));
    closeDialog();
  };

  return (
    <>
      <div className="relative flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleExport}
          disabled={notes.length === 0}
          className={cn(
            "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors",
            notes.length === 0
              ? "cursor-not-allowed border-slate-200 text-slate-400"
              : "border-brand-200 text-brand-800 hover:bg-brand-50",
          )}
        >
          <HiArrowDownTray className="size-4" aria-hidden />
          Export
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-full border border-brand-200 px-4 py-2 text-sm font-semibold text-brand-800 transition-colors hover:bg-brand-50"
        >
          <HiArrowUpTray className="size-4" aria-hidden />
          Import
        </button>

        {/* Decorative only — Import button is the accessible control. */}
        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          tabIndex={-1}
          aria-hidden="true"
          className="pointer-events-none absolute h-px w-px overflow-hidden opacity-0"
          onChange={handleFileChange}
        />
      </div>

      {error ? (
        <p role="alert" className="mt-2 text-sm font-medium text-rose-600">
          {error}
        </p>
      ) : null}

      <AnimatePresence>
        {pendingNotes ? (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-brand-950/50 p-5 backdrop-blur-sm"
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            onClick={closeDialog}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-elevated"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3
                    id={titleId}
                    className="text-lg font-semibold text-brand-950"
                  >
                    Import notes
                  </h3>
                  <p className="mt-2 text-sm text-slate-600">
                    Found{" "}
                    <span className="font-semibold text-brand-800">
                      {pendingNotes.length}
                    </span>{" "}
                    note{pendingNotes.length === 1 ? "" : "s"}. How should they
                    be applied?
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeDialog}
                  aria-label="Close"
                  className="rounded-xl p-1.5 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800"
                >
                  <HiXMark className="size-5" aria-hidden />
                </button>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => handleConfirm("merge")}
                  className="rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-800"
                >
                  Merge — keep mine and add imported
                </button>
                <button
                  type="button"
                  onClick={() => handleConfirm("replace")}
                  className="rounded-full border border-rose-300 px-5 py-3 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50"
                >
                  Replace — overwrite all current notes
                </button>
                <button
                  type="button"
                  onClick={closeDialog}
                  className="rounded-full px-5 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
