import { useEffect, useMemo, useReducer, useState } from 'react'
import CourseCard from '../components/CourseCard'
import FilterPanel from '../components/FilterPanel'
import Pagination from '../components/Pagination'
import SearchBar from '../components/SearchBar'
import { courses, MAX_PRICE } from '../data/courses'
import type { Course, Filters } from '../types'
import { debounce } from '../utils'

const PER_PAGE = 9

const initialFilters: Filters = {
  query: '',
  category: '',
  level: '',
  maxPrice: MAX_PRICE,
  minRating: 0,
  sort: 'popular',
  page: 1,
}

type Action =
  | { type: 'patch'; patch: Partial<Omit<Filters, 'page'>> }
  | { type: 'page'; page: number }
  | { type: 'reset' }

function reducer(state: Filters, action: Action): Filters {
  switch (action.type) {
    case 'patch':
      // đổi bất kỳ bộ lọc nào đều quay về trang 1
      return { ...state, ...action.patch, page: 1 }
    case 'page':
      return { ...state, page: action.page }
    case 'reset':
      return initialFilters
  }
}

// Bỏ dấu tiếng Việt để tìm "react" hay "thiet ke" đều khớp
function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/đ/g, 'd')
    .trim()
}

function applyFilters(list: Course[], f: Filters): Course[] {
  const q = normalize(f.query)
  const result = list.filter((c) => {
    if (f.category && c.category !== f.category) return false
    if (f.level && c.level !== f.level) return false
    if (c.price > f.maxPrice) return false
    if (c.rating < f.minRating) return false
    if (q) {
      const haystack = normalize(`${c.title} ${c.instructor} ${c.category} ${c.description}`)
      if (!haystack.includes(q)) return false
    }
    return true
  })
  switch (f.sort) {
    case 'rating':
      return result.sort((a, b) => b.rating - a.rating)
    case 'price-asc':
      return result.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return result.sort((a, b) => b.price - a.price)
    case 'title':
      return result.sort((a, b) => a.title.localeCompare(b.title, 'vi'))
    case 'popular':
      return result.sort((a, b) => b.students - a.students)
  }
}

export default function ListPage() {
  const [filters, dispatch] = useReducer(reducer, initialFilters)
  const [inputValue, setInputValue] = useState('')

  useEffect(() => {
    document.title = 'EduViet – Nền tảng khóa học trực tuyến'
  }, [])

  // Debounce 300ms: gõ liên tục chỉ lọc 1 lần sau khi dừng gõ
  const debouncedSearch = useMemo(
    () => debounce((value: string) => dispatch({ type: 'patch', patch: { query: value } }), 300),
    [],
  )

  const handleSearch = (value: string) => {
    setInputValue(value)
    debouncedSearch(value)
  }

  const results = useMemo(() => applyFilters(courses, filters), [filters])
  const totalPages = Math.max(1, Math.ceil(results.length / PER_PAGE))
  const page = Math.min(filters.page, totalPages)
  const visible = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)

  const handlePage = (p: number) => {
    dispatch({ type: 'page', page: p })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleReset = () => {
    setInputValue('')
    dispatch({ type: 'reset' })
  }

  return (
    <div>
      <section className="mb-6">
        <h1 className="mb-1 text-2xl font-extrabold tablet:text-3xl">Khóa học trực tuyến</h1>
        <p className="mb-4 text-slate-600 dark:text-slate-300">
          {courses.length} khóa học lập trình, dữ liệu, di động, thiết kế và DevOps.
        </p>
        <SearchBar value={inputValue} onChange={handleSearch} />
      </section>

      <div className="flex flex-col gap-6 desktop:flex-row">
        <aside className="desktop:w-72 desktop:shrink-0">
          <FilterPanel
            filters={filters}
            onChange={(patch) => dispatch({ type: 'patch', patch })}
            onReset={handleReset}
          />
        </aside>

        <section className="flex-1" aria-label="Danh sách khóa học">
          <p role="status" aria-live="polite" className="mb-4 text-sm text-slate-600 dark:text-slate-300">
            Tìm thấy <strong>{results.length}</strong> khóa học
            {totalPages > 1 && (
              <>
                {' '}
                · Trang {page}/{totalPages}
              </>
            )}
          </p>

          {visible.length > 0 ? (
            <ul className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
              {visible.map((c) => (
                <li key={c.id}>
                  <CourseCard course={c} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="card p-10 text-center">
              <p className="mb-4 text-lg font-semibold">Không tìm thấy khóa học phù hợp.</p>
              <button type="button" className="btn-primary" onClick={handleReset}>
                Xóa bộ lọc
              </button>
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} onChange={handlePage} />
        </section>
      </div>
    </div>
  )
}
