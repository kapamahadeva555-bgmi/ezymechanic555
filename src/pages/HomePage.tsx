import {
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  MapPin,
  Search,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
  Users,
  Wrench,
  Zap,
} from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  AppShowcaseMockup,
  AutomotiveHeroVisual,
  Button,
  ServiceCard,
  VehicleTypeSelector,
} from '@/components'
import { DEMO_LOCATIONS, SERVICE_CATEGORIES } from '@/data/servicesCatalog'
import { useAppContext } from '@/hooks'
import { filterServices, getPopularServices } from '@/services'
import type { ServiceCategoryId } from '@/types/marketplace'

const HOW_IT_WORKS_STEPS = [
  {
    step: '01',
    icon: MapPin,
    title: 'Select Vehicle & Location',
    description:
      'Pick Bike, Scooter, Car, or EV and set your location for workshop or doorstep coverage.',
  },
  {
    step: '02',
    icon: BrainCircuit,
    title: 'Choose Service or AI Triage',
    description:
      'Browse 44 structured services or describe symptoms for AI-ready diagnostic guidance.',
  },
  {
    step: '03',
    icon: Wrench,
    title: 'Verified Partner Dispatch',
    description:
      'Certified technicians or insured pickup partners arrive with standardized inspection checklists.',
  },
  {
    step: '04',
    icon: ClipboardCheck,
    title: 'Digital Record & Handover',
    description:
      'Review transparent scope details and store every inspection inside your vehicle service history.',
  },
] as const

const WHY_CHOOSE_ITEMS = [
  {
    icon: ShieldCheck,
    title: 'Verified Scope First',
    description:
      'Clear inspection checklists and upfront scope confirmation—no surprise add-ons or hidden prices.',
  },
  {
    icon: Zap,
    title: 'ICE & EV Specialists',
    description:
      'Dedicated coverage for petrol/diesel vehicles alongside high-voltage EV diagnostics and charging help.',
  },
  {
    icon: BrainCircuit,
    title: 'AI-Assisted Diagnostics',
    description:
      'Gemini-ready fault triage helps translate symptoms and warning lights before a wrench ever turns.',
  },
  {
    icon: Clock,
    title: 'Doorstep & Pickup Flexibility',
    description:
      'Book mobile care at your parking spot, emergency roadside help, or insured pickup and drop.',
  },
] as const

const PARTNER_BENEFITS = [
  'Structured job tickets with pre-captured vehicle & symptom details',
  'Digital inspection logs that build verified workshop trust',
  'Zero-guesswork spare parts compatibility and scheduled pickup routing',
] as const

export function HomePage() {
  const navigate = useNavigate()
  const { selectedVehicle, setSelectedVehicle, customerLocation, setCustomerLocation } =
    useAppContext()

  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategoryId, setActiveCategoryId] = useState<ServiceCategoryId>(
    SERVICE_CATEGORIES[0].id,
  )

  const popularServices = useMemo(() => {
    const vehicleMatches = getPopularServices(12).filter((service) =>
      service.vehicleTypes.includes(selectedVehicle),
    )
    return (vehicleMatches.length > 0 ? vehicleMatches : getPopularServices(6)).slice(0, 6)
  }, [selectedVehicle])

  const emergencyServices = useMemo(
    () =>
      filterServices({ categoryId: 'emergency-roadside-assistance' }).slice(0, 4),
    [],
  )

  const activeCategoryServices = useMemo(
    () => filterServices({ categoryId: activeCategoryId }).slice(0, 6),
    [activeCategoryId],
  )

  const activeCategoryMeta = useMemo(
    () => SERVICE_CATEGORIES.find((cat) => cat.id === activeCategoryId) ?? SERVICE_CATEGORIES[0],
    [activeCategoryId],
  )

  const handleHeroSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const params = new URLSearchParams()
    if (searchQuery.trim()) params.set('q', searchQuery.trim())
    if (selectedVehicle) params.set('vehicle', selectedVehicle)
    navigate(`/services${params.toString() ? `?${params.toString()}` : ''}`)
  }

  return (
    <div className="relative overflow-x-clip">
      {/* 1 & 2 & 3 & 4: Hero Section with Location Search, Service Search & Vehicle Selector */}
      <section className="relative em-grid-backdrop border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-22">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Left */}
            <div className="lg:col-span-7 em-animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-electric-500/35 bg-electric-500/12 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-electric-400">
                <span className="h-2 w-2 rounded-full bg-electric-500 em-animate-pulse-soft" />
                <span>Your Vehicle. Our Responsibility.</span>
              </div>

              <h1 className="mt-5 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Vehicle Problems?{' '}
                <span className="bg-gradient-to-r from-electric-400 via-electric-500 to-orange-300 bg-clip-text text-transparent">
                  We&apos;ve Got You Covered.
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                On-demand mechanics, emergency roadside rescue, doorstep cleaning, AI-ready
                diagnostics, and EV care—all inside one accountable platform for Bikes, Scooters,
                Cars, and Electric Vehicles.
              </p>

              {/* Vehicle Type Selector */}
              <div className="mt-7">
                <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                  1. Select Your Vehicle
                </p>
                <VehicleTypeSelector
                  value={selectedVehicle}
                  onChange={(next) => {
                    if (next !== 'all') setSelectedVehicle(next)
                  }}
                />
              </div>

              {/* Location + Service Search Bar */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-6 rounded-2xl border border-white/15 bg-navy-950/85 p-3 shadow-xl backdrop-blur-md"
              >
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-12">
                  {/* Location Input / Selector */}
                  <div className="relative sm:col-span-5">
                    <MapPin
                      className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-electric-500"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      list="ezymechanic-demo-locations"
                      aria-label="Customer location"
                      value={customerLocation}
                      onChange={(e) => setCustomerLocation(e.target.value)}
                      placeholder="Location (Demo / Google Maps Ready)"
                      className="h-11 w-full rounded-xl border border-white/12 bg-navy-900/90 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
                    />
                    <datalist id="ezymechanic-demo-locations">
                      {DEMO_LOCATIONS.map((loc) => (
                        <option key={loc} value={loc} />
                      ))}
                    </datalist>
                  </div>

                  {/* Service Search Input */}
                  <div className="relative sm:col-span-4">
                    <Search
                      className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      aria-label="Search vehicle services"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search puncture, AC, EV..."
                      className="h-11 w-full rounded-xl border border-white/12 bg-navy-900/90 pl-10 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
                    />
                  </div>

                  {/* Submit */}
                  <div className="sm:col-span-3">
                    <Button
                      type="submit"
                      variant="primary"
                      size="md"
                      fullWidth
                      className="whitespace-nowrap"
                    >
                      Find Service
                    </Button>
                  </div>
                </div>

                {/* Quick search shortcuts */}
                <div className="mt-3 flex flex-wrap items-center gap-2 px-1 text-xs text-slate-400">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Popular searches:
                  </span>
                  {['Puncture', 'Battery Jumpstart', 'Oil Change', 'Car Wash', 'AI Diagnosis'].map(
                    (term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() =>
                          navigate(`/services?q=${encodeURIComponent(term)}&vehicle=${selectedVehicle}`)
                        }
                        className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300 transition-colors hover:border-electric-500/40 hover:text-white cursor-pointer"
                      >
                        {term}
                      </button>
                    ),
                  )}
                </div>
              </form>
            </div>

            {/* Hero Right Visual */}
            <div className="lg:col-span-5 em-animate-fade-up em-animate-delay-2">
              <AutomotiveHeroVisual
                selectedVehicle={selectedVehicle}
                location={customerLocation}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5: Popular Services Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-electric-400">
              Most Requested
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
              Popular Services for {selectedVehicle}s
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
              Quick-access services tailored for your selected vehicle type. Switch vehicle above or
              explore the full 44-service marketplace.
            </p>
          </div>
          <Button
            to="/services"
            variant="secondary"
            size="md"
            className="self-start whitespace-nowrap sm:self-auto"
            rightIcon={<ArrowRight className="h-4 w-4" />}
          >
            View All 44 Services
          </Button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {popularServices.map((service, index) => (
            <ServiceCard key={service.slug} service={service} featured={index === 0} />
          ))}
        </div>
      </section>

      {/* 6: Emergency Assistance Section */}
      <section className="border-y border-electric-500/25 bg-gradient-to-r from-navy-950 via-navy-900 to-navy-950">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-electric-500/35 bg-gradient-to-br from-electric-500/14 via-navy-900/95 to-navy-950 p-6 sm:p-10">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-electric-500/40 bg-electric-500/15 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Emergency Roadside SOS</span>
                </div>
                <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-4xl">
                  Stranded on the Road? Immediate Assistance Structure Ready.
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  From flat tires and dead batteries to emergency fuel, lockouts, and flatbed
                  towing—choose your emergency service to preview dispatch intake.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  to="/services/find-a-nearby-mechanic#booking"
                  variant="primary"
                  size="lg"
                  className="whitespace-nowrap"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Request SOS Help
                </Button>
                <Button
                  to="/services?category=emergency-roadside-assistance"
                  variant="outline"
                  size="lg"
                  className="whitespace-nowrap"
                >
                  All 9 Emergency Services
                </Button>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {emergencyServices.map((item) => (
                <Link
                  key={item.slug}
                  to={`/services/${item.slug}`}
                  className="group rounded-2xl border border-white/12 bg-navy-950/80 p-4 transition-all hover:-translate-y-0.5 hover:border-electric-500/50"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-electric-400">
                      SOS #{item.id}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-electric-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-2 text-base font-bold text-white group-hover:text-electric-400">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {item.shortDescription}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7: Explore All Services by Category (Horizontal Scrolling on Mobile) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-electric-400">
            Complete Marketplace
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            Explore All 6 Service Categories
          </h2>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Swipe horizontally on mobile or select a category tab to preview services across all 44
            offerings.
          </p>
        </div>

        {/* Horizontal scrolling category tabs on mobile */}
        <div
          className="em-no-scrollbar -mx-4 mt-7 flex gap-2.5 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0"
          role="tablist"
          aria-label="Service categories"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isActive = category.id === activeCategoryId
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategoryId(category.id)}
                className={[
                  'shrink-0 rounded-xl border px-4 py-2.5 text-left transition-all cursor-pointer',
                  isActive
                    ? 'border-electric-400 bg-electric-500 text-white shadow-[0_10px_24px_-10px_rgba(255,90,31,0.65)]'
                    : 'border-white/12 bg-navy-850 text-slate-300 hover:border-white/25 hover:text-white',
                ].join(' ')}
              >
                <span className="block text-sm font-bold whitespace-nowrap">
                  {category.shortTitle}
                </span>
                <span
                  className={[
                    'block font-mono text-[10px]',
                    isActive ? 'text-white/90' : 'text-slate-400',
                  ].join(' ')}
                >
                  {category.badge}
                </span>
              </button>
            )
          })}
        </div>

        {/* Active category header + cards */}
        <div className="mt-6 flex flex-col justify-between gap-3 rounded-2xl border border-white/10 bg-navy-950/60 p-5 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-lg font-bold text-white">{activeCategoryMeta.title}</h3>
            <p className="mt-1 text-sm text-slate-300">{activeCategoryMeta.description}</p>
          </div>
          <Button
            to={`/services?category=${activeCategoryMeta.id}`}
            variant="outline"
            size="sm"
            className="self-start whitespace-nowrap sm:self-center"
            rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            Browse Category
          </Button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {activeCategoryServices.map((service) => (
            <ServiceCard key={service.slug} service={service} compact />
          ))}
        </div>
      </section>

      {/* 8: How EZYMECHANIC Works */}
      <section className="border-y border-white/10 bg-navy-950/65">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-electric-400">
                Simple Workflow
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                How EZYMECHANIC Works
              </h2>
            </div>
            <Button to="/how-it-works" variant="ghost" size="sm">
              Full process overview &rarr;
            </Button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map(({ step, icon: Icon, title, description }) => (
              <div key={step} className="rounded-2xl em-surface p-6">
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric-500/35 bg-electric-500/15 text-electric-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xl font-bold text-slate-500">{step}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9: Why Choose EZYMECHANIC */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-electric-400">
            Built Around Trust
          </p>
          <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
            Why Choose EZYMECHANIC
          </h2>
          <p className="mt-2 text-sm text-slate-300 sm:text-base">
            Designed to bring ride-hailing speed and modern AI intelligence to everyday vehicle
            maintenance.
          </p>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_ITEMS.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-2xl border border-white/10 bg-navy-850/75 p-6">
              <Icon className="h-6 w-6 text-electric-500" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 10: Benefits for Mechanics and Service Partners */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 rounded-3xl border border-white/12 bg-gradient-to-br from-navy-800 via-navy-850 to-navy-950 p-7 sm:p-11 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Partner Ecosystem</span>
            </div>

            <h2 className="mt-4 text-2xl font-extrabold text-white sm:text-4xl">
              Grow With EZYMECHANIC as a Mechanic or Delivery Partner
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              We equip skilled independent mechanics, EV specialists, multi-brand garages, and
              vehicle pickup drivers with structured booking queues and digital workflows.
            </p>

            <ul className="mt-5 space-y-2.5">
              {PARTNER_BENEFITS.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-200">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-electric-500"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap gap-3">
              <Button
                to="/become-a-mechanic"
                variant="primary"
                size="md"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Become a Mechanic
              </Button>
              <Button
                to="/become-a-delivery-partner"
                variant="secondary"
                size="md"
                leftIcon={<Truck className="h-4 w-4" />}
              >
                Become a Delivery Partner
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-navy-950/85 p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-electric-400">
                Partner Portal Preview
              </p>
              <div className="mt-4 space-y-3">
                {[
                  { label: 'Onboarding Flow', value: 'Skill & Workshop Verification' },
                  { label: 'Job Intake', value: 'Vehicle + Symptom Briefs' },
                  { label: 'Payout Layer', value: 'Razorpay Integration Ready' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-navy-900/80 px-4 py-3 text-xs"
                  >
                    <span className="text-slate-400">{row.label}</span>
                    <span className="font-semibold text-white">{row.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11: Customer Testimonials Section (Honest Demo Preview — No Invented Reviews) */}
      <section className="border-t border-white/10 bg-navy-950/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-electric-400">
                Demo Layout Preview
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                Verified Customer Feedback
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-300">
                To keep our platform transparent, we do not publish fabricated customer reviews or
                invented ratings. Verified post-service feedback will appear here once live orders
                begin.
              </p>
            </div>
            <span className="self-start rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-slate-300">
              Awaiting Live Launch Reviews
            </span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                category: 'Emergency Roadside Slot',
                note: 'Verified driver feedback on response clarity and roadside care will display here after live dispatch launches.',
              },
              {
                category: 'Periodic Servicing Slot',
                note: 'Verified owner feedback on inspection checklists and service transparency will display here.',
              },
              {
                category: 'EV & AI Diagnostics Slot',
                note: 'Verified EV owner feedback on battery health reporting and AI triage accuracy will display here.',
              },
            ].map((slot) => (
              <div
                key={slot.category}
                className="rounded-2xl border border-dashed border-white/18 bg-navy-900/55 p-6"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-electric-400">
                    Demo Placeholder
                  </span>
                  <Sparkles className="h-4 w-4 text-slate-500" aria-hidden="true" />
                </div>
                <h3 className="mt-3 text-base font-bold text-white">{slot.category}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{slot.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 12: Download Our App Promotional Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 rounded-3xl border border-electric-500/25 bg-gradient-to-br from-navy-850 via-navy-900 to-navy-950 p-7 sm:p-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-electric-500/35 bg-electric-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
              <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mobile Experience Preview</span>
            </div>
            <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">
              EZYMECHANIC Mobile App — Coming Soon
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Keep your vehicle health records, roadside SOS button, and doorstep booking timeline
              in your pocket. Mobile apps for iOS and Android are planned alongside our Firebase
              and Google Maps rollout.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <Button to="/contact" variant="primary" size="md">
                Notify Me at Launch
              </Button>
              <Button
                to="/services/ai-vehicle-diagnosis"
                variant="outline"
                size="md"
                leftIcon={<Compass className="h-4 w-4" />}
              >
                Preview AI Diagnosis
              </Button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs text-slate-400">
              <span className="rounded-xl border border-white/12 bg-navy-950/75 px-3.5 py-2">
                Google Play &bull; Upcoming
              </span>
              <span className="rounded-xl border border-white/12 bg-navy-950/75 px-3.5 py-2">
                Apple App Store &bull; Upcoming
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <AppShowcaseMockup />
          </div>
        </div>
      </section>
    </div>
  )
}
