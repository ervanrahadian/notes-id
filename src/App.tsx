import { useState } from "react";
import { HiClipboardDocumentList } from "react-icons/hi2";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { EmptyState } from "@/components/notes/empty-state";
import { HeroBanner } from "@/components/notes/hero-banner";
import { NoteCard } from "@/components/notes/note-card";
import { NoteComposer } from "@/components/notes/note-composer";
import { NotesBackupActions } from "@/components/notes/notes-backup-actions";
import { ServiceWorkerRegistrar } from "@/components/pwa/service-worker-registrar";
import { Reveal } from "@/components/ui/reveal";
import {
  createNote,
  loadNotes,
  saveNotes,
  type Note,
} from "@/lib/notes";

export default function App() {
  const [notes, setNotes] = useState<Note[]>(() => loadNotes());

  const persist = (next: Note[]) => {
    setNotes(next);
    saveNotes(next);
  };

  const handleAdd = (text: string) => {
    persist([createNote(text), ...notes]);
  };

  const handleChangeText = (id: string, text: string) => {
    persist(
      notes.map((note) => (note.id === id ? { ...note, note: text } : note)),
    );
  };

  const handleToggleStatus = (id: string, isDone: boolean) => {
    persist(
      notes.map((note) => (note.id === id ? { ...note, isDone } : note)),
    );
  };

  const handleToggleExpand = (id: string) => {
    persist(
      notes.map((note) =>
        note.id === id ? { ...note, isExpanded: !note.isExpanded } : note,
      ),
    );
  };

  const handleDelete = (id: string) => {
    persist(notes.filter((note) => note.id !== id));
  };

  const doneCount = notes.filter((note) => note.isDone).length;

  return (
    <div className="flex min-h-dvh flex-col font-sans">
      <SiteHeader />

      <main className="flex-1 overflow-x-clip">
        <HeroBanner noteCount={notes.length} doneCount={doneCount} />

        <section className="relative z-10 -mt-8 pb-20">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5">
            <NoteComposer onAdd={handleAdd} />

            <Reveal from="up">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-10 items-center justify-center rounded-2xl bg-brand-900/5 text-brand-800 ring-1 ring-brand-900/10">
                    <HiClipboardDocumentList className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h2 className="text-xl font-semibold tracking-tight text-brand-950">
                      Your notes
                    </h2>
                    <p className="text-sm text-slate-600">
                      Edit, mark status, or remove anytime.
                    </p>
                  </div>
                </div>

                <NotesBackupActions notes={notes} onImport={persist} />
              </div>
            </Reveal>

            {notes.length > 0 ? (
              <ul className="flex flex-col gap-4">
                {notes.map((note, index) => (
                  <li key={note.id}>
                    <NoteCard
                      note={note}
                      index={index}
                      onChangeText={handleChangeText}
                      onToggleStatus={handleToggleStatus}
                      onToggleExpand={handleToggleExpand}
                      onDelete={handleDelete}
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState />
            )}
          </div>
        </section>
      </main>

      <SiteFooter />
      <ServiceWorkerRegistrar />
    </div>
  );
}
