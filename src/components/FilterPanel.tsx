import { categories, levels, MAX_PRICE } from '../data/courses'
import type { Filters, SortKey } from '../types'
import { formatCurrency } from '../utils'

interface Props {
  filters: Filters
  onChange: (patch: Partial<Omit<Filters, 'page'>>) => void
  onReset: () => void
}

export default function FilterPanel({ filters, onChange, onReset }: Props) {
  return (
    <form
      aria-label="Bộ lọc khóa học"
      onSubmit={(e) => e.preventDefault()}
      className="card flex flex-col gap-4 p-4"
    >
      <h2 className="text-lg font-bold">Bộ lọc</h2>

      <div>
        <label htmlFor="f-category" className="mb-1 block text-sm font-medium">
          Danh mục
        </label>
        <select
          id="f-category"
          className="field"
          value={filters.category}
          onChange={(e) => onChange({ category: e.target.value })}
        >
          <option value="">Tất cả danh mục</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="f-level" className="mb-1 block text-sm font-medium">
          Trình độ
        </label>
        <select id="f-level" className="field" value={filters.level} onChange={(e) => onChange({ level: e.target.value })}>
          <option value="">Mọi trình độ</option>
          {levels.map((l) => (
            <option key={l} value={l}>
              {l}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="f-price" className="mb-1 block text-sm font-medium">
          Giá tối đa: <span className="font-bold">{formatCurrency(filters.maxPrice)}</span>
        </label>
        <input
          id="f-price"
          type="range"
          min={200000}
          max={MAX_PRICE}
          step={50000}
          value={filters.maxPrice}
          onChange={(e) => onChange({ maxPrice: Number(e.target.value) })}
          className="w-full accent-brand-dark"
        />
      </div>

      <div>
        <label htmlFor="f-rating" className="mb-1 block text-sm font-medium">
          Đánh giá tối thiểu
        </label>
        <select
          id="f-rating"
          className="field"
          value={filters.minRating}
          onChange={(e) => onChange({ minRating: Number(e.target.value) })}
        >
          <option value={0}>Tất cả</option>
          <option value={4}>Từ 4.0 sao</option>
          <option value={4.5}>Từ 4.5 sao</option>
          <option value={4.8}>Từ 4.8 sao</option>
        </select>
      </div>

      <div>
        <label htmlFor="f-sort" className="mb-1 block text-sm font-medium">
          Sắp xếp
        </label>
        <select
          id="f-sort"
          className="field"
          value={filters.sort}
          onChange={(e) => onChange({ sort: e.target.value as SortKey })}
        >
          <option value="popular">Phổ biến nhất</option>
          <option value="rating">Đánh giá cao nhất</option>
          <option value="price-asc">Giá tăng dần</option>
          <option value="price-desc">Giá giảm dần</option>
          <option value="title">Tên A–Z</option>
        </select>
      </div>

      <button type="button" onClick={onReset} className="btn-secondary">
        Xóa bộ lọc
      </button>
    </form>
  )
}
