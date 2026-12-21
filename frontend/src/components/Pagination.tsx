type Props = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null;

  const base =
    "min-w-10 rounded-xl border border-[var(--line)] bg-[var(--card)] px-3 py-2 text-sm font-bold transition-colors hover:border-[var(--acc)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acc)] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-[var(--line)]";

  return (
    <nav aria-label="Phân trang" className="mt-6 flex flex-wrap items-center justify-center gap-2">
      <button type="button" className={base} disabled={page === 1} onClick={() => onChange(page - 1)}>
        ← Trước
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === page ? "page" : undefined}
          className={`${base} ${p === page ? "!border-[var(--acc)] text-[var(--acc)]" : ""}`}
          onClick={() => onChange(p)}
        >
          {p}
        </button>
      ))}
      <button type="button" className={base} disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        Sau →
      </button>
    </nav>
  );
}