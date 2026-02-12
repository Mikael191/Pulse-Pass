import Link from "next/link";
import clsx from "clsx";

type PaginationProps = {
  currentPage: number;
  totalPages: number;
  buildHref: (page: number) => string;
};

export function Pagination({ currentPage, totalPages, buildHref }: PaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  const pages: number[] = [];
  const start = Math.max(1, currentPage - 2);
  const end = Math.min(totalPages, currentPage + 2);

  for (let page = start; page <= end; page += 1) {
    pages.push(page);
  }

  return (
    <nav aria-label="Paginação de eventos" className="flex flex-wrap items-center gap-2">
      <Link
        href={buildHref(Math.max(1, currentPage - 1))}
        className={clsx(
          "rounded-full border px-3 py-1.5 text-sm",
          currentPage === 1
            ? "pointer-events-none border-[var(--color-border)] text-slate-400"
            : "border-[var(--color-border-strong)] bg-white hover:border-[var(--color-accent)]",
        )}
      >
        Anterior
      </Link>

      {pages.map((page) => (
        <Link
          key={page}
          href={buildHref(page)}
          className={clsx(
            "rounded-full border px-3 py-1.5 text-sm",
            page === currentPage
              ? "border-[var(--color-accent)] bg-blue-50 text-[var(--color-accent)]"
              : "border-[var(--color-border-strong)] bg-white hover:border-[var(--color-accent)]",
          )}
        >
          {page}
        </Link>
      ))}

      <Link
        href={buildHref(Math.min(totalPages, currentPage + 1))}
        className={clsx(
          "rounded-full border px-3 py-1.5 text-sm",
          currentPage === totalPages
            ? "pointer-events-none border-[var(--color-border)] text-slate-400"
            : "border-[var(--color-border-strong)] bg-white hover:border-[var(--color-accent)]",
        )}
      >
        Próxima
      </Link>
    </nav>
  );
}
