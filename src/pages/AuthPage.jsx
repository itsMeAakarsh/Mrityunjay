import { Link, Navigate, useNavigate } from 'react-router-dom'
import { BrandWordmark } from '../components/BrandWordmark'

export function AuthPage({ mode, onSubmit, isLoggedIn }) {
  const navigate = useNavigate()
  const isLogin = mode === 'login'

  if (isLoggedIn) {
    return <Navigate to="/" replace />
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const payload = {
      name: formData.get('name')?.toString().trim(),
      email: formData.get('email')?.toString().trim() || '',
      password: formData.get('password')?.toString().trim() || '',
    }

    onSubmit(payload)
    navigate('/')
  }

  return (
    <div className="mx-auto max-w-6xl">
      <section className="grid overflow-hidden rounded-[2rem] border border-blue-100/70 bg-white shadow-[0_30px_85px_rgba(37,99,235,0.18)] lg:min-h-[78vh] lg:grid-cols-[1.5fr_1fr]">
        <div className="relative min-h-[340px] overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&w=1200&q=80"
            alt="Doctor and patient discussing treatment"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-blue-950/60 to-blue-900/45" />

          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <p className="text-4xl font-black tracking-tight">
              <BrandWordmark className="text-5xl drop-shadow-[0_5px_18px_rgba(37,99,235,0.45)]" />
            </p>
            <p className="mt-3 text-lg font-semibold text-cyan-200">Smart Emergency Healthcare Support System</p>
            <p className="mt-4 max-w-lg text-sm leading-7 text-blue-100">
              Connecting patients to care in seconds
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center bg-gradient-to-b from-white to-blue-50/60 p-6 md:p-10">
          <div className="w-full max-w-md rounded-[1.75rem] border border-white/70 bg-white/60 p-6 shadow-[0_20px_60px_rgba(37,99,235,0.14)] backdrop-blur-xl">
          <div className="mb-7 flex rounded-2xl border border-blue-100 bg-white p-1">
            <Link
              to="/login"
              className={`w-1/2 rounded-xl px-3 py-2 text-center text-sm font-semibold transition ${
                isLogin
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
                  : 'text-slate-600 hover:bg-blue-50'
              }`}
            >
              Sign In
            </Link>
            <Link
              to="/signup"
              className={`w-1/2 rounded-xl px-3 py-2 text-center text-sm font-semibold transition ${
                !isLogin
                  ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white'
                  : 'text-slate-600 hover:bg-blue-50'
              }`}
            >
              Sign Up
            </Link>
          </div>

          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">
              {isLogin ? 'Sign In' : 'Sign Up'}
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-blue-950">
              {isLogin ? 'Continue to dashboard' : 'Create your account'}
            </h2>
          </div>

          <form className="space-y-4 transition-all duration-300" onSubmit={handleSubmit}>
            {!isLogin && (
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-semibold text-slate-700">
                  Full name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Aarav Singh"
                  className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-blue-400"
                />
              </div>
            )}

            {!isLogin && (
              <div>
                <label htmlFor="mobile" className="mb-2 block text-sm font-semibold text-slate-700">
                  Mobile number
                </label>
                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  placeholder="+91 9876543210"
                  className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-blue-400"
                />
              </div>
            )}

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-slate-700">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="name@example.com"
                required
                className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-blue-400"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-700">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                placeholder="Enter your password"
                required
                className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-blue-400"
              />
            </div>

            {!isLogin && (
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-slate-700"
                >
                  Confirm password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="Confirm your password"
                  required
                  className="w-full rounded-2xl border border-blue-100 bg-white px-4 py-3 text-slate-700 outline-none transition focus:border-blue-400"
                />
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-cyan-600"
            >
              {isLogin ? 'Login' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-sm text-slate-500">
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <Link
              to={isLogin ? '/signup' : '/login'}
              className="font-semibold text-blue-700 transition hover:text-blue-800"
            >
              {isLogin ? 'Sign Up' : 'Sign In'}
            </Link>
          </p>
          </div>
        </div>
      </section>
    </div>
  )
}
