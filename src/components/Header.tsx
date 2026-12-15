import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur dark:border-slate-700 dark:bg-slate-900/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-extrabold text-brand-dark dark:text-emerald-400">
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand text-white">
            E
          </span>
          EduViet
        </Link>
        <nav aria-label="Điều hướng chính" className="flex items-center gap-3">
          <Link to="/" className="link-brand text-sm">
            Khóa học
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
