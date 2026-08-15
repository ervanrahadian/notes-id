import {
  HiArrowsPointingIn,
  HiArrowsPointingOut,
  HiChevronDown,
  HiTrash,
} from "react-icons/hi2";

import { AutoResizeTextarea } from "@/components/ui/auto-resize-textarea";
import { Reveal } from "@/components/ui/reveal";
import type { Note } from "@/lib/notes";
import { cn } from "@/lib/utils";

interface NoteCardProps {
  note: Note;
  index: number;
  onChangeText: (id: string, text: string) => void;
  onToggleStatus: (id: string, isDone: boolean) => void;
  onToggleExpand: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NoteCard({
  note,
  index,
  onChangeText,
  onToggleStatus,
  onToggleExpand,
  onDelete,
}: NoteCardProps) {
  return (
    <Reveal from="up" delay={(index % 4) * 0.06}>
      <article
        className={cn(
          "rounded-2xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-elevated sm:p-6",
          note.isDone ? "border-emerald-200" : "border-amber-200",
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <span
            className={cn(
              "inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold",
              note.isDone
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                : "bg-amber-50 text-amber-700 ring-1 ring-amber-200",
            )}
          >
            {note.isDone ? "Done" : "In Progress"}
          </span>

          <button
            type="button"
            onClick={() => onToggleExpand(note.id)}
            aria-label={note.isExpanded ? "Collapse note" : "Expand note"}
            aria-expanded={note.isExpanded}
            className={cn(
              "rounded-xl p-2 transition-colors",
              note.isDone
                ? "text-emerald-700 hover:bg-emerald-50"
                : "text-amber-700 hover:bg-amber-50",
            )}
          >
            {note.isExpanded ? (
              <HiArrowsPointingIn className="size-5" aria-hidden />
            ) : (
              <HiArrowsPointingOut className="size-5" aria-hidden />
            )}
          </button>
        </div>

        <label className="sr-only" htmlFor={`note-${note.id}`}>
          Note content
        </label>
        <AutoResizeTextarea
          id={`note-${note.id}`}
          value={note.note}
          onChange={(event) => onChangeText(note.id, event.target.value)}
          placeholder="Oops, your note is empty"
          minRows={3}
          expanded={note.isExpanded}
          className={cn(
            "mt-4 w-full rounded-xl border bg-slate-50/60 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition-[height,box-shadow,border-color,background-color] duration-300 placeholder:text-slate-400 focus:bg-white focus:ring-4",
            note.isDone
              ? "border-emerald-200 focus:border-emerald-500 focus:ring-emerald-500/15"
              : "border-amber-200 focus:border-amber-500 focus:ring-amber-500/15",
          )}
        />

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
          <label className="sr-only" htmlFor={`status-${note.id}`}>
            Note status
          </label>
          <div className="relative sm:flex-1">
            <select
              id={`status-${note.id}`}
              value={note.isDone ? "done" : "ongoing"}
              onChange={(event) =>
                onToggleStatus(note.id, event.target.value === "done")
              }
              className={cn(
                "w-full appearance-none rounded-full border bg-white py-2.5 pl-4 pr-10 text-sm font-semibold outline-none transition-colors",
                note.isDone
                  ? "border-emerald-300 text-emerald-700 hover:bg-emerald-50"
                  : "border-amber-300 text-amber-700 hover:bg-amber-50",
              )}
            >
              <option value="ongoing">In Progress</option>
              <option value="done">Done</option>
            </select>
            <HiChevronDown
              className={cn(
                "pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2",
                note.isDone ? "text-emerald-700" : "text-amber-700",
              )}
              aria-hidden
            />
          </div>

          <button
            type="button"
            onClick={() => onDelete(note.id)}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-rose-300 px-4 py-2.5 text-sm font-semibold text-rose-600 transition-colors hover:bg-rose-50 sm:flex-1"
          >
            <HiTrash className="size-4" aria-hidden />
            Delete
          </button>
        </div>
      </article>
    </Reveal>
  );
}
