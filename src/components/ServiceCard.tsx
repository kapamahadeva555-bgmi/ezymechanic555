import { ArrowRight, Clock, ShieldCheck, Tag } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getCategoryById } from '@/services'
import type { ServiceItem } from '@/types/marketplace'
import { Button } from './Button'
import { ServiceIcon } from './ServiceIcon'

export interface ServiceCardProps {
  readonly service: ServiceItem
  readonly featured?: boolean
  readonly compact?: boolean
}

export function ServiceCard({ service, featured = false, compact = false }: ServiceCardProps) {
  const category = getCategoryById(service.categoryId)
  const isEmergency = service.categoryId === 'emergency-roadside-assistance'

  return (
    <article
      className={[
        'group relative flex flex-col justify-between rounded-2xl transition-all duration-300 ease-out hover:-translate-y-1',
        'em-surface hover:border-electric-500/45',
        compact ? 'p-5' : 'p-6',
        featured
          ? 'ring-1 ring-electric-500/40 bg-gradient-to-b from-navy-800/95 to-navy-900/95'
          : '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div>
        {/* Top Header: Icon + Category Pill */}
        <div className="flex items-start justify-between gap-3">
          <div
            className={[
              'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300',
              isEmergency
                ? 'border-electric-500/40 bg-electric-500/15 text-electric-400 group-hover:bg-electric-500 group-hover:text-white'
                : 'border-white/15 bg-navy-900/90 text-electric-400 group-hover:border-electric-400 group-hover:bg-electric-500 group-hover:text-white',
            ].join(' ')}
          >
            <ServiceIcon iconKey={service.iconKey} className="h-5 w-5" />
          </div>

          <div className="flex flex-wrap justify-end gap-1.5">
            {category ? (
              <span className="inline-flex items-center rounded-full border border-white/12 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-300">
                {category.shortTitle}
              </span>
            ) : null}
          </div>
        </div>

        {/* Service Name & Description */}
        <h3 className="mt-4 text-lg font-bold leading-snug text-white transition-colors group-hover:text-electric-400">
          <Link
            to={`/services/${service.slug}`}
            className="focus-visible:outline-none focus-visible:underline"
          >
            {service.name}
          </Link>
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-slate-300">{service.shortDescription}</p>

        {/* Supported Vehicle Badges */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {service.vehicleTypes.map((type) => (
            <span
              key={type}
              className="rounded-md border border-white/10 bg-navy-950/70 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-300"
            >
              {type}
            </span>
          ))}
        </div>

        {/* Verified Price & Duration Metadata (Displayed honestly — never fabricated) */}
        <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3.5 text-xs">
          <div className="flex items-center gap-2 text-slate-300">
            <Tag className="h-3.5 w-3.5 shrink-0 text-electric-400" aria-hidden="true" />
            {service.verifiedPrice ? (
              <span>
                Starts at <strong className="text-white">{service.verifiedPrice}</strong>
              </span>
            ) : (
              <span className="text-slate-400">Pricing verified on inspection</span>
            )}
          </div>

          <div className="flex items-center gap-2 text-slate-300">
            <Clock className="h-3.5 w-3.5 shrink-0 text-electric-400" aria-hidden="true" />
            {service.verifiedDuration ? (
              <span>
                Est. duration: <strong className="text-white">{service.verifiedDuration}</strong>
              </span>
            ) : (
              <span className="text-slate-400">Duration confirmed at dispatch</span>
            )}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-5 flex items-center gap-2.5 pt-1">
        <Button
          to={`/services/${service.slug}#booking`}
          variant="primary"
          size="sm"
          className="flex-1 whitespace-nowrap"
          rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
        >
          Book Now
        </Button>

        <Button
          to={`/services/${service.slug}`}
          variant="secondary"
          size="sm"
          className="whitespace-nowrap"
        >
          View Details
        </Button>
      </div>

      {service.integrationDependency === 'gemini' ? (
        <div className="mt-3 flex items-center gap-1.5 font-mono text-[10px] text-emerald-300/90">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>AI Diagnosis Architecture Ready</span>
        </div>
      ) : null}
    </article>
  )
}
