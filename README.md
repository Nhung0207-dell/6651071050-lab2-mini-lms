# EduViet – Mini LMS (LAB2 Thiết kế web)

Sinh viên: Nguyễn Thị Hồng Nhung – MSSV 6651071050

## Biến thể cá nhân hóa

| Mục | Kết quả |
|---|---|
| S (tổng các chữ số) | 6+6+5+1+0+7+1+0+5+0 = **31** |
| D = 31 mod 15 | **1** → Nền tảng khóa học trực tuyến (mini LMS), tự tạo `data.json` |
| F = 50 mod 10 | **0** → Tìm kiếm + lọc nâng cao (debounce 300ms) · Phân trang · Dark/Light mode (localStorage) |
| C = 6 mod 5 | **1** → Emerald `#059669` |

## Công nghệ
TypeScript (strict, không dùng `any`) · Vite · React 18 (Hooks) · Tailwind CSS 3 · React Router v6 · useReducer + Context · ESLint · Vitest.

## Chạy dự án
```bash
npm install
npm run dev        # http://localhost:5173
npx tsc --noEmit   # 0 lỗi
npx eslint .       # 0 lỗi, 0 cảnh báo
npm run test       # vitest
npm run build
```

## Triển khai
- **Vercel / Netlify** (khuyến nghị): kết nối repo GitHub, build command `npm run build`, output `dist`. Đã có sẵn `vercel.json` và `public/_redirects` để route `/item/:id` không bị 404 khi tải lại trang.
- **GitHub Pages**: đặt `base: '/<ten-repo>/'` trong `vite.config.ts` và đổi `BrowserRouter` thành `HashRouter` trong `src/main.tsx`.

## Cấu trúc
```
src/
├── assets/thumbs/     ảnh minh họa theo danh mục (SVG)
├── components/        Header, Footer, CourseCard, SearchBar, FilterPanel, Pagination, Modal, ThemeProvider...
├── pages/             ListPage (/), DetailPage (/item/:id), NotFoundPage
├── data/              data.json (24 khóa học) + courses.ts
├── utils.ts           formatCurrency, truncateText, validateEmail, debounce
├── utils.test.ts      file test do đề cấp, giữ nguyên
├── App.tsx, main.tsx
design/                đặt ảnh wireframe vào đây
```
