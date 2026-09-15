import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl rounded-[2rem] border border-white/60 bg-white/85 p-10 text-center shadow-[0_24px_60px_rgba(15,23,42,0.08)]">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">404</p>
      <h1 className="mt-4 text-4xl font-black tracking-tight text-slate-950">Page not found</h1>
      <p className="mt-4 text-base leading-7 text-slate-600">
        The requested page is not available in this frontend demo.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex rounded-full bg-gradient-to-r from-blue-600 to-red-500 px-6 py-3 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-red-600"
      >
        Return home
      </Link>
    </div>
  )
}
