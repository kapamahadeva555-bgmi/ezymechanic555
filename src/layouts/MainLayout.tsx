import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer, Header } from '@/components'

/**
 * Primary application shell containing persistent Header, routed main content, and Footer.
 */
export function MainLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [pathname, hash])

  return (
    <div className="flex min-h-screen flex-col bg-navy-900 text-white">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
