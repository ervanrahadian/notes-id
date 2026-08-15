import { HiClipboardDocumentList } from "react-icons/hi2";

import { cn } from "@/lib/utils";
import { useScrolled } from "@/hooks/use-scrolled";

export function SiteHeader() {
  const scrolled = useScrolled(16);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "bg-brand-950/90 shadow-elevated backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5"
      >
        <a
          href="#home"
          className="inline-flex items-center gap-2 text-lg font-bold text-white"
        >
          <HiClipboardDocumentList className="size-6" aria-hidden />
          Notes.id
        </a>

        <span className="hidden text-sm font-medium text-white/70 sm:inline">
          Notes Your Future
        </span>
      </nav>
    </header>
  );
}
