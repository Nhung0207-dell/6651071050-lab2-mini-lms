interface Props {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export default function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)

  return (
    <nav aria-label="Phân trang" className="mt-8 flex flex-wrap items-center justify-center gap-2">
      <button type="button" className="btn-secondary" disabled={page === 1} onClick={() => onChange(page - 1)}>
        <span aria-hidden="true">‹</span>
        <span className="sr-only">Trang trước</span>
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          aria-label={`Trang ${p}`}
          aria-current={p === page ? 'page' : undefined}
          onClick={() => onChange(p)}
          className={p === page ? 'btn-primary min-w-10' : 'btn-secondary min-w-10'}
        >
          {p}
        </button>
      ))}
      <button type="button" className="btn-secondary" disabled={page === totalPages} onClick={() => onChange(page + 1)}>
        <span aria-hidden="true">›</span>
        <span className="sr-only">Trang sau</span>
      </button>
    </nav>
  )
}
