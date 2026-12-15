import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <div className="card mx-auto max-w-lg p-10 text-center">
      <h1 className="mb-2 text-2xl font-extrabold">Không tìm thấy trang</h1>
      <p className="mb-6 text-slate-600 dark:text-slate-300">Đường dẫn bạn truy cập không tồn tại hoặc khóa học đã bị xóa.</p>
      <Link to="/" className="btn-primary">
        Về trang chủ
      </Link>
    </div>
  )
}
