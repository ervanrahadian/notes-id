import { useState, type FormEvent } from "react";
import {
  HiArrowsPointingIn,
  HiArrowsPointingOut,
  HiPlus,
} from "react-icons/hi2";

import { AutoResizeTextarea } from "@/components/ui/auto-resize-textarea";
import { Reveal } from "@/components/ui/reveal";
import { cn } from "@/lib/utils";

interface NoteComposerProps {
  onAdd: (text: string) => void;
}

export function NoteComposer({ onAdd }: NoteComposerProps) {
  const [text, setText] = useState("");
  const [expanded, setExpanded] = useState(true);
  const canSubmit = text.trim().length > 0;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) {
      return;
    }
    onAdd(text);
    setText("");
    setExpanded(true);
  };

  return (
    <Reveal from="zoom">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-brand-950">New note</h2>
            <p className="mt-1 text-sm text-slate-600">
              Write something worth remembering.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-label={expanded ? "Collapse editor" : "Expand editor"}
            aria-expanded={expanded}
            className="rounded-xl p-2 text-brand-700 transition-colors hover:bg-brand-50"
          >
            {expanded ? (
              <HiArrowsPointingIn className="size-5" aria-hidden />
            ) : (
              <HiArrowsPointingOut className="size-5" aria-hidden />
            )}
          </button>
        </div>

        <label className="sr-only" htmlFor="new-note">
          Note text
        </label>
        <AutoResizeTextarea
          id="new-note"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Write your note right here…"
          minRows={3}
          expanded={expanded}
          className="mt-4 w-full rounded-xl border border-brand-200 bg-brand-50/40 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition-[height,box-shadow,border-color,background-color] duration-300 placeholder:text-slate-400 focus:border-brand-500 focus:bg-white focus:ring-4 focus:ring-brand-500/15"
        />

        <button
          type="submit"
          disabled={!canSubmit}
          className={cn(
            "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all",
            canSubmit
              ? "bg-brand-700 text-white shadow-elevated hover:scale-[1.02] hover:bg-brand-800"
              : "cursor-not-allowed bg-slate-200 text-slate-400",
          )}
        >
          <HiPlus className="size-5" aria-hidden />
          Add note
        </button>
      </form>
    </Reveal>
  );
}
