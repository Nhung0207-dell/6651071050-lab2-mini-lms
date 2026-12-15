import { Route, Routes } from 'react-router-dom'
import ThemeProvider from './components/ThemeProvider'
import Header from './components/Header'
import Footer from './components/Footer'
import ListPage from './pages/ListPage'
import DetailPage from './pages/DetailPage'
import NotFoundPage from './pages/NotFoundPage'

export default function App() {
  return (
    <ThemeProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2 focus:text-slate-900"
      >
        Bỏ qua điều hướng
      </a>
      <Header />
      <main id="main" className="mx-auto min-h-[70vh] max-w-7xl px-4 py-6">
        <Routes>
          <Route path="/" element={<ListPage />} />
          <Route path="/item/:id" element={<DetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </ThemeProvider>
  )
}
