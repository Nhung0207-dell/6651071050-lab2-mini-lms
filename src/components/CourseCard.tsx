import { Link } from 'react-router-dom'
import { thumbs } from '../data/courses'
import type { Course } from '../types'
import { formatCurrency, truncateText } from '../utils'

export default function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <img
        src={thumbs[course.thumb]}
        alt={`Ảnh minh họa khóa học ${course.title}`}
        width={800}
        height={450}
        loading="lazy"
        className="aspect-video w-full object-cover"
      />
      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-dark dark:text-emerald-400">
          {course.category}
        </p>
        <h3 className="text-base font-bold leading-snug">
          <Link to={`/item/${course.id}`} className="hover:underline">
            {course.title}
          </Link>
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300">{truncateText(course.description, 90)}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2 text-sm">
          <span className="text-slate-700 dark:text-slate-200">
            <span aria-hidden="true" className="text-amber-700 dark:text-amber-400">
              ★
            </span>{' '}
            <span className="sr-only">Đánh giá </span>
            {course.rating.toFixed(1)} · {course.level}
          </span>
          <span className="font-bold text-brand-dark dark:text-emerald-400">{formatCurrency(course.price)}</span>
        </div>
      </div>
    </article>
  )
}
