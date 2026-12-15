interface Props {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: Props) {
  return (
    <div role="search" className="relative">
      <label htmlFor="course-search" className="sr-only">
        Tìm khóa học theo tên, giảng viên hoặc chủ đề
      </label>
      <input
        id="course-search"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Tìm khóa học, giảng viên, chủ đề..."
        autoComplete="off"
        className="field py-3 pl-4 pr-10 text-base"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Xóa từ khóa tìm kiếm"
          className="absolute right-2 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
        >
          <span aria-hidden="true">✕</span>
        </button>
      )}
    </div>
  )
}
