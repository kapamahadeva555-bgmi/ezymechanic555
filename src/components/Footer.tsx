import { Mail, MapPin, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import brandMark from '@/assets/ezymechanic-mark.svg'
import { SERVICE_CATEGORIES } from '@/data/servicesCatalog'
import { useAppContext } from '@/hooks'

const COMPANY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'All Services (44)', to: '/services' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'About Us', to: '/about' },
] as const

const PARTNER_AND_SUPPORT_LINKS = [
  { label: 'Become a Mechanic', to: '/become-a-mechanic' },
  { label: 'Become a Delivery Partner', to: '/become-a-delivery-partner' },
  { label: 'Help & Support', to: '/help' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'Login & Registration', to: '/auth' },
] as const

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  const { brandName, tagline, serviceStatus } = useAppContext()

  return (
    <footer className="border-t border-white/10 bg-navy-950/95">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <img src={brandMark} alt="" className="h-9 w-9" />
              <span className="font-display text-xl font-extrabold tracking-tight text-white">
                EZY<span className="text-electric-500">MECHANIC</span>
              </span>
            </Link>

            <p className="mt-3 font-display text-sm font-semibold text-electric-400">{tagline}</p>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
              AI-powered automotive service marketplace connecting Bikes, Scooters, Cars, and EVs
              with verified mechanics, emergency roadside dispatch, and doorstep care.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-navy-900 px-3.5 py-1.5 text-xs text-slate-300">
              <ShieldCheck className="h-4 w-4 text-electric-500" aria-hidden="true" />
              <span>
                Integrations:{' '}
                <strong className="font-medium text-white">
                  {serviceStatus.firebaseConfigured ? 'Cloud Connected' : 'Firebase / Maps / AI / Razorpay Ready'}
                </strong>
              </span>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Service Categories
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_CATEGORIES.map((category) => (
                <li key={category.id}>
                  <Link
                    to={`/services?category=${category.id}`}
                    className="text-sm text-slate-300 transition-colors hover:text-electric-400"
                  >
                    {category.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Platform
            </h3>
            <ul className="mt-4 space-y-2.5">
              {COMPANY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-300 transition-colors hover:text-electric-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Partners & Support */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-400">
              Partners &amp; Support
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PARTNER_AND_SUPPORT_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-slate-300 transition-colors hover:text-electric-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-electric-500" aria-hidden="true" />
                <a href="mailto:hello@ezymechanic.com" className="hover:text-white">
                  hello@ezymechanic.com
                </a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-electric-500" aria-hidden="true" />
                <span>Multi-city marketplace architecture</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {brandName}. All rights reserved.
          </p>
          <p className="font-mono text-slate-400">
            Marketplace Preview &bull; Demo catalog active (live bookings &amp; payments pending)
          </p>
        </div>
      </div>
    </footer>
  )
}
