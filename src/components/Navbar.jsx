import { Link, NavLink } from 'react-router-dom'
import { BrandWordmark } from './BrandWordmark'

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/hospitals', label: 'Hospitals' },
  { to: '/blood-banks', label: 'Blood Banks' },
  { to: '/schemes', label: 'Schemes' },
]

export function Navbar({ isLoggedIn, activeUser, onLogout }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/60 bg-white/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div>
              <p className="text-lg leading-none">
                <BrandWordmark className="text-2xl" />
              </p>
              <p className="text-sm text-slate-500">Smart Emergency Healthcare System</p>
            </div>
          </Link>

          <span className="rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 lg:hidden">
            Emergency Support
          </span>
        </div>

        <nav className="flex flex-wrap items-center gap-2">
          {isLoggedIn &&
            navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `rounded-full px-4 py-2 text-sm font-medium transition ${
                    isActive
                      ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-200'
                      : 'text-blue-700 hover:bg-blue-50 hover:text-blue-800'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 lg:inline-flex">
            Emergency Support
          </span>

          {isLoggedIn ? (
            <>
              <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-600">
                {activeUser?.name || 'Responder'}
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full bg-gradient-to-r from-blue-600 to-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                to="/login"
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-gradient-to-r from-blue-600 to-red-500 px-4 py-2 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-red-600"
              >
                Signup
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
