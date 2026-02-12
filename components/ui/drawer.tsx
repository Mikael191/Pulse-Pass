"use client";

import { useEffect } from "react";
import clsx from "clsx";

type DrawerProps = {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  side?: "left" | "right";
  children: React.ReactNode;
};

export function Drawer({ isOpen, onClose, title, side = "right", children }: DrawerProps) {
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isOpen, onClose]);

  return (
    <div className={clsx("fixed inset-0 z-50", isOpen ? "pointer-events-auto" : "pointer-events-none")}>
      <button
        type="button"
        aria-label="Fechar menu"
        className={clsx(
          "absolute inset-0 bg-slate-950/40 transition-opacity",
          isOpen ? "opacity-100" : "opacity-0",
        )}
        onClick={onClose}
      />

      <aside
        className={clsx(
          "absolute top-0 h-full w-[88%] max-w-sm bg-white shadow-xl transition-transform",
          side === "right" ? "right-0" : "left-0",
          isOpen ? "translate-x-0" : side === "right" ? "translate-x-full" : "-translate-x-full",
        )}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <header className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-3">
          <h2 className="text-sm font-semibold uppercase tracking-[0.08em]">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm"
          >
            Fechar
          </button>
        </header>
        <div className="h-[calc(100%-56px)] overflow-auto p-4">{children}</div>
      </aside>
    </div>
  );
}
