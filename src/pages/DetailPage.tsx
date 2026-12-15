import { useCallback, useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import CourseCard from '../components/CourseCard'
import Modal from '../components/Modal'
import { courses, thumbs } from '../data/courses'
import { formatCurrency, validateEmail } from '../utils'
import NotFoundPage from './NotFoundPage'

export default function DetailPage() {
  const { id } = useParams<{ id: string }>()
  const course = courses.find((c) => String(c.id) === id)

  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [enrolledIds, setEnrolledIds] = useState<number[]>([])

  const closeModal = useCallback(() => setOpen(false), [])

  useEffect(() => {
    window.scrollTo(0, 0)
    document.title = course ? `${course.title} – EduViet` : 'Không tìm thấy – EduViet'
  }, [course])

  const related = useMemo(
    () => (course ? courses.filter((c) => c.category === course.category && c.id !== course.id).slice(0, 3) : []),
    [course],
  )

  if (!course) return <NotFoundPage />

  const enrolled = enrolledIds.includes(course.id)

  const openModal = () => {
    setError('')
    setOpen(true)
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!validateEmail(email)) {
      setError('Email chưa hợp lệ, ví dụ: ten@example.com')
      return
    }
    setEnrolledIds((ids) => [...ids, course.id])
    setOpen(false)
  }

  return (
    <article>
      <nav aria-label="Breadcrumb" className="mb-4 text-sm">
        <Link to="/" className="link-brand">
          ← Tất cả khóa học
        </Link>
      </nav>

      <div className="grid gap-6 desktop:grid-cols-[1fr_22rem]">
        <div>
          <img
            src={thumbs[course.thumb]}
            alt={`Ảnh minh họa khóa học ${course.title}`}
            width={800}
            height={450}
            className="mb-6 aspect-video w-full rounded-xl object-cover"
          />
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-dark dark:text-emerald-400">
            {course.category}
          </p>
          <h1 className="mb-3 text-2xl font-extrabold tablet:text-3xl">{course.title}</h1>
          <p className="mb-6 text-lg text-slate-700 dark:text-slate-200">{course.description}</p>

          <h2 className="mb-3 text-xl font-bold">Nội dung khóa học</h2>
          <ol className="card divide-y divide-slate-200 dark:divide-slate-700">
            {course.syllabus.map((item, i) => (
              <li key={item} className="flex items-center gap-3 p-4">
                <span
                  aria-hidden="true"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-light text-sm font-bold text-brand-darker"
                >
                  {i + 1}
                </span>
                <span>
                  <span className="sr-only">Chương {i + 1}: </span>
                  {item}
                </span>
              </li>
            ))}
          </ol>
        </div>

        <aside className="card h-fit p-5">
          <p className="mb-1 text-3xl font-extrabold text-brand-dark dark:text-emerald-400">
            {formatCurrency(course.price)}
          </p>
          <dl className="mb-5 mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">Giảng viên</dt>
              <dd className="font-medium">{course.instructor}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">Trình độ</dt>
              <dd className="font-medium">{course.level}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">Thời lượng</dt>
              <dd className="font-medium">{course.hours} giờ</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">Đánh giá</dt>
              <dd className="font-medium">{course.rating.toFixed(1)} / 5</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-slate-600 dark:text-slate-300">Học viên</dt>
              <dd className="font-medium">{course.students.toLocaleString('vi-VN')}</dd>
            </div>
          </dl>
          <div aria-live="polite">
            {enrolled ? (
              <p className="rounded-lg bg-brand-light p-3 text-center font-semibold text-brand-darker">
                Bạn đã đăng ký khóa học này
              </p>
            ) : (
              <button type="button" className="btn-primary w-full py-3" onClick={openModal}>
                Đăng ký học
              </button>
            )}
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-10" aria-labelledby="related-title">
          <h2 id="related-title" className="mb-4 text-xl font-bold">
            Khóa học liên quan
          </h2>
          <ul className="grid grid-cols-1 gap-6 tablet:grid-cols-2 desktop:grid-cols-3">
            {related.map((c) => (
              <li key={c.id}>
                <CourseCard course={c} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <Modal open={open} title="Đăng ký khóa học" onClose={closeModal}>
        <form onSubmit={handleSubmit} noValidate>
          <p className="mb-4 text-sm text-slate-700 dark:text-slate-200">
            {course.title} – {formatCurrency(course.price)}
          </p>
          <label htmlFor="enroll-email" className="mb-1 block text-sm font-medium">
            Email nhận thông tin khóa học
          </label>
          <input
            id="enroll-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? 'enroll-error' : undefined}
            className="field"
          />
          {error && (
            <p id="enroll-error" role="alert" className="mt-1 text-sm text-red-700 dark:text-red-400">
              {error}
            </p>
          )}
          <div className="mt-5 flex justify-end gap-2">
            <button type="button" className="btn-secondary" onClick={closeModal}>
              Hủy
            </button>
            <button type="submit" className="btn-primary">
              Xác nhận
            </button>
          </div>
        </form>
      </Modal>
    </article>
  )
}
