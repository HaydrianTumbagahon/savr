import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import InstallPrompt from './InstallPrompt'
import NavBar from './NavBar'
import Footer from './Footer'

export default function AppLayout() {
  const location = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [location.pathname])

  return (
    <div className="min-h-screen text-[var(--text)]">
      <NavBar />
      <InstallPrompt />
      <main className="mx-auto max-w-7xl px-5 py-6 md:px-12 lg:px-16">
        <div className="space-y-10">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
