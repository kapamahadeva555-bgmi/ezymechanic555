import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Cpu,
  ShieldCheck,
  Tag,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { BookingRequestForm, Button, ServiceCard, ServiceIcon } from '@/components'
import { getCategoryById, getRelatedServices, getServiceBySlug } from '@/services'
import type { IntegrationDependency } from '@/types/marketplace'

const INTEGRATION_LABELS: Record<
  IntegrationDependency,
  { readonly title: string; readonly detail: string }
> = {
  maps: {
    title: 'Google Maps Dispatch Ready',
    detail:
      'Prepared for live location pinpointing, distance estimation, and nearest-partner routing once Maps API keys are configured.',
  },
  gemini: {
    title: 'Gemini AI Architecture Ready',
    detail:
      'Prepared for AI-assisted symptom triage and predictive maintenance insights through a secure backend Gemini proxy.',
  },
  firebase: {
    title: 'Firebase Cloud Ledger Ready',
    detail:
      'Prepared for persistent vehicle records, inspection attachments, and authenticated owner access via Firebase.',
  },
  razorpay: {
    title: 'Razorpay Billing Ready',
    detail:
      'Prepared for verified checkout and maintenance plan billing once Razorpay backend order APIs are connected.',
  },
}

export function ServiceDetailPage() {
  const { slug = '' } = useParams<{ slug: string }>()
  const service = getServiceBySlug(slug)

  if (!service) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-3xl font-extrabold text-white">Service Not Found</h1>
        <p className="mt-3 text-sm text-slate-300">
          We couldn&apos;t locate that service in the EZYMECHANIC catalogue.
        </p>
        <div className="mt-6">
          <Button to="/services" variant="primary" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Browse All Services
          </Button>
        </div>
      </section>
    )
  }

  const category = getCategoryById(service.categoryId)
  const relatedServices = getRelatedServices(service, 3)
  const integrationInfo = service.integrationDependency
    ? INTEGRATION_LABELS[service.integrationDependency]
    : null

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
        <Link to="/" className="hover:text-white">
          Home
        </Link>
        <span>/</span>
        <Link to="/services" className="hover:text-white">
          All Services
        </Link>
        {category ? (
          <>
            <span>/</span>
            <Link to={`/services?category=${category.id}`} className="hover:text-white">
              {category.shortTitle}
            </Link>
          </>
        ) : null}
        <span>/</span>
        <span className="text-electric-400 font-medium">{service.name}</span>
      </nav>

      {/* Main Content Grid */}
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        {/* Left Details Column */}
        <div className="space-y-8 lg:col-span-7">
          <div className="rounded-3xl em-surface p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-electric-500/40 bg-electric-500/15 text-electric-400">
                <ServiceIcon iconKey={service.iconKey} className="h-7 w-7" />
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white/12 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300">
                  Service #{service.id}
                </span>
                {category ? (
                  <span className="rounded-full border border-electric-500/35 bg-electric-500/10 px-3 py-1 font-mono text-xs text-electric-400">
                    {category.title}
                  </span>
                ) : null}
              </div>
            </div>

            <h1 className="mt-6 text-3xl font-extrabold text-white sm:text-4xl">
              {service.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              {service.fullDescription}
            </p>

            {/* Compatible Vehicles */}
            <div className="mt-6 border-t border-white/10 pt-5">
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-400">
                Supported Vehicle Types
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {service.vehicleTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-lg border border-white/15 bg-navy-950/80 px-3 py-1 font-mono text-xs font-semibold text-white"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>

            {/* Verified Pricing & Duration Transparency */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-white/10 bg-navy-950/75 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Tag className="h-4 w-4 text-electric-400" aria-hidden="true" />
                  <span>Starting Price</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  {service.verifiedPrice ?? 'Verified on inspection / partner rate card'}
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-navy-950/75 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Clock className="h-4 w-4 text-electric-400" aria-hidden="true" />
                  <span>Estimated Duration</span>
                </div>
                <p className="mt-1.5 text-sm font-semibold text-white">
                  {service.verifiedDuration ?? 'Confirmed at partner dispatch'}
                </p>
              </div>
            </div>
          </div>

          {/* Standard Service Checklist */}
          <div className="rounded-3xl em-surface p-6 sm:p-8">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-electric-500" aria-hidden="true" />
              <h2 className="text-xl font-bold text-white">Standard Scope &amp; Checklist</h2>
            </div>
            <ul className="mt-5 space-y-3">
              {service.checklist.map((step) => (
                <li
                  key={step}
                  className="flex items-start gap-3 rounded-xl border border-white/8 bg-navy-950/60 px-4 py-3 text-sm text-slate-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-electric-500"
                    aria-hidden="true"
                  />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Integration Readiness Callout */}
          {integrationInfo ? (
            <div className="rounded-2xl border border-emerald-500/25 bg-emerald-500/8 p-5">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                <span>{integrationInfo.title}</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                {integrationInfo.detail}
              </p>
            </div>
          ) : null}
        </div>

        {/* Right Booking Form Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <BookingRequestForm key={service.slug} service={service} />
          </div>
        </div>
      </div>

      {/* Related Services */}
      {relatedServices.length > 0 ? (
        <section className="mt-16 border-t border-white/10 pt-12">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
                More in {category?.shortTitle ?? 'This Category'}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-white">Related Services</h2>
            </div>
            <Button to="/services" variant="ghost" size="sm">
              Back to All Services &rarr;
            </Button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {relatedServices.map((item) => (
              <ServiceCard key={item.slug} service={item} compact />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
