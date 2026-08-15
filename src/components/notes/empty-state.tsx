import { HiInbox } from "react-icons/hi2";

import { Reveal } from "@/components/ui/reveal";

export function EmptyState() {
  return (
    <Reveal from="zoom">
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white/70 px-6 py-14 text-center">
        <span className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-brand-900/5 text-brand-800 ring-1 ring-brand-900/10">
          <HiInbox className="size-7" aria-hidden />
        </span>
        <h3 className="mt-4 text-lg font-semibold text-brand-950">
          No notes yet
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-slate-600">
          Empty for now — add your first note above and it will show up here.
        </p>
      </div>
    </Reveal>
  );
}
