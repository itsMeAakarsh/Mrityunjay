import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Footer } from './components/Footer'
import { Navbar } from './components/Navbar'
import { useAuth } from './hooks/useAuth'
import { AuthPage } from './pages/AuthPage'
import { BloodBanksPage } from './pages/BloodBanksPage'
import { HomePage } from './pages/HomePage'
import { HospitalsPage } from './pages/HospitalsPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { SchemesPage } from './pages/SchemesPage'

function ProtectedRoute({ isLoggedIn, children }) {
  if (!isLoggedIn) {
    return <Navigate to="/login" replace />
  }

  return children
}

function App() {
  const { isLoggedIn, activeUser, login, logout, signup } = useAuth()

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(239,68,68,0.12),_transparent_22%),linear-gradient(180deg,_#f8fbff_0%,_#f4f7fb_100%)] text-slate-900">
        <Navbar isLoggedIn={isLoggedIn} activeUser={activeUser} onLogout={logout} />

        <main className="page-enter mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
          <Routes>
            <Route
              path="/"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <HomePage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/hospitals"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <HospitalsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/blood-banks"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <BloodBanksPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/schemes"
              element={
                <ProtectedRoute isLoggedIn={isLoggedIn}>
                  <SchemesPage />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<AuthPage mode="login" onSubmit={login} isLoggedIn={isLoggedIn} />} />
            <Route path="/signup" element={<AuthPage mode="signup" onSubmit={signup} isLoggedIn={isLoggedIn} />} />
            <Route
              path="*"
              element={isLoggedIn ? <NotFoundPage /> : <Navigate to="/login" replace />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
