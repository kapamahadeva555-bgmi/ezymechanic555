import { ArrowRight, MapPin, Menu, UserRound, X } from 'lucide-react'
import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import brandMark from '@/assets/ezymechanic-mark.svg'
import { useAppContext, useScrollPosition } from '@/hooks'
import { Button } from './Button'

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'All Services', to: '/services' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'For Mechanics', to: '/become-a-mechanic' },
  { label: 'Help', to: '/help' },
] as const

export function Header() {
  const {
    brandName,
    selectedVehicle,
    customerLocation,
    isMobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
  } = useAppContext()
  const isScrolled = useScrollPosition(12)
  const location = useLocation()

  useEffect(() => {
    closeMobileMenu()
  }, [location.pathname, closeMobileMenu])

  return (
    <header
      className={[
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-navy-950/92 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/25'
          : 'bg-navy-900/75 backdrop-blur-md border-b border-white/5',
      ].join(' ')}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 rounded-lg"
          aria-label={`${brandName} Home`}
        >
          <img
            src={brandMark}
            alt=""
            className="h-9 w-9 transition-transform duration-300 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold tracking-tight text-white">
              EZY<span className="text-electric-500">MECHANIC</span>
            </span>
            <span className="hidden xl:block font-mono text-[10px] uppercase tracking-[0.16em] text-slate-400 whitespace-nowrap">
              Your Vehicle. Our Responsibility.
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                [
                  'px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors duration-200',
                  isActive
                    ? 'bg-white/10 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-white/5',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Context Pill + Actions */}
        <div className="hidden md:flex shrink-0 items-center gap-2.5">
          <Link
            to="/services"
            className="hidden xl:inline-flex items-center gap-1.5 rounded-full border border-white/12 bg-navy-950/70 px-3 py-1.5 text-xs text-slate-300 hover:border-electric-500/40 hover:text-white transition-colors"
            title="Current selected vehicle and location"
          >
            <MapPin className="h-3.5 w-3.5 text-electric-500" aria-hidden="true" />
            <span className="max-w-[130px] truncate">{customerLocation || 'Set Location'}</span>
            <span className="text-slate-600">&bull;</span>
            <span className="font-semibold text-white">{selectedVehicle}</span>
          </Link>

          <Button
            to="/auth"
            size="sm"
            variant="secondary"
            className="whitespace-nowrap"
            leftIcon={<UserRound className="h-3.5 w-3.5" />}
          >
            Login
          </Button>

          <Button
            to="/services"
            size="sm"
            variant="primary"
            className="whitespace-nowrap"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            Book Service
          </Button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={toggleMobileMenu}
          className="inline-flex lg:hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-navy-800/80 text-white transition-colors hover:bg-navy-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen ? (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-white/10 bg-navy-950/98 backdrop-blur-xl"
        >
          <nav
            className="mx-auto flex max-w-7xl flex-col gap-1.5 px-4 py-4 sm:px-6"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors',
                    isActive
                      ? 'bg-electric-500/15 text-white border border-electric-500/35'
                      : 'text-slate-300 hover:bg-white/5 hover:text-white',
                  ].join(' ')
                }
              >
                <span>{item.label}</span>
              </NavLink>
            ))}

            <div className="grid grid-cols-2 gap-2 pt-2">
              <NavLink
                to="/become-a-delivery-partner"
                className="rounded-xl border border-white/10 bg-navy-900/70 px-3 py-2.5 text-center text-xs font-medium text-slate-300 hover:text-white"
              >
                Delivery Partner
              </NavLink>
              <NavLink
                to="/about"
                className="rounded-xl border border-white/10 bg-navy-900/70 px-3 py-2.5 text-center text-xs font-medium text-slate-300 hover:text-white"
              >
                About Us
              </NavLink>
              <NavLink
                to="/contact"
                className="rounded-xl border border-white/10 bg-navy-900/70 px-3 py-2.5 text-center text-xs font-medium text-slate-300 hover:text-white"
              >
                Contact Us
              </NavLink>
              <NavLink
                to="/auth"
                className="rounded-xl border border-white/10 bg-navy-900/70 px-3 py-2.5 text-center text-xs font-medium text-slate-300 hover:text-white"
              >
                Login / Register
              </NavLink>
            </div>

            <div className="mt-3 pt-3 border-t border-white/10">
              <Button
                to="/services"
                fullWidth
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Book a Service
              </Button>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  )
}
