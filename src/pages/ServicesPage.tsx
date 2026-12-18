import { MapPin, RotateCcw, Search, SlidersHorizontal } from 'lucide-react'
import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Button, ServiceCard, VehicleTypeSelector } from '@/components'
import { SERVICE_CATEGORIES, SERVICES_CATALOG } from '@/data/servicesCatalog'
import { useAppContext } from '@/hooks'
import { filterServices } from '@/services'
import type { ServiceCategoryId, VehicleType } from '@/types/marketplace'

const VALID_VEHICLES: readonly string[] = ['Bike', 'Scooter', 'Car', 'EV']

export function ServicesPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { customerLocation, setCustomerLocation, setSelectedVehicle } = useAppContext()

  const query = searchParams.get('q') ?? ''
  const rawCategory = searchParams.get('category') ?? 'all'
  const rawVehicle = searchParams.get('vehicle') ?? 'all'

  const activeCategory: ServiceCategoryId | 'all' = SERVICE_CATEGORIES.some(
    (c) => c.id === rawCategory,
  )
    ? (rawCategory as ServiceCategoryId)
    : 'all'

  const activeVehicle: VehicleType | 'all' = VALID_VEHICLES.includes(rawVehicle)
    ? (rawVehicle as VehicleType)
    : 'all'

  const filteredServices = useMemo(
    () =>
      filterServices({
        query,
        categoryId: activeCategory,
        vehicleType: activeVehicle,
      }),
    [query, activeCategory, activeVehicle],
  )

  const updateParam = (key: string, value: string) => {
    const next = new URLSearchParams(searchParams)
    if (!value || value === 'all') {
      next.delete(key)
    } else {
      next.set(key, value)
    }
    setSearchParams(next, { replace: true })
  }

  const resetFilters = () => {
    setSearchParams({}, { replace: true })
  }

  const showGrouped =
    activeCategory === 'all' && activeVehicle === 'all' && query.trim().length === 0

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <div className="max-w-3xl em-animate-fade-up">
        <span className="inline-flex items-center rounded-full border border-electric-500/35 bg-electric-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
          Complete Service Catalogue
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
          All Automotive Services
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-300">
          Browse all {SERVICES_CATALOG.length} services across 6 specialized categories. Filter by
          vehicle type, category, or search term to inspect checklists and preview a booking request.
        </p>
      </div>

      {/* Filter & Search Panel */}
      <div className="mt-8 rounded-3xl em-surface p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Search */}
          <div className="relative lg:col-span-5">
            <Search
              className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search services"
              value={query}
              onChange={(e) => updateParam('q', e.target.value)}
              placeholder="Search puncture, AC, EV, detailing, AI..."
              className="h-11 w-full rounded-xl border border-white/15 bg-navy-950/90 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
            />
          </div>

          {/* Location */}
          <div className="relative lg:col-span-4">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-electric-500"
              aria-hidden="true"
            />
            <input
              type="text"
              aria-label="Customer location"
              value={customerLocation}
              onChange={(e) => setCustomerLocation(e.target.value)}
              placeholder="Enter your city or neighborhood"
              className="h-11 w-full rounded-xl border border-white/15 bg-navy-950/90 pl-10 pr-4 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
            />
          </div>

          {/* Result Count + Reset */}
          <div className="flex items-center justify-between gap-3 lg:col-span-3 lg:justify-end">
            <span className="font-mono text-xs text-slate-300">
              Showing <strong className="text-white">{filteredServices.length}</strong> /{' '}
              {SERVICES_CATALOG.length}
            </span>
            {query || activeCategory !== 'all' || activeVehicle !== 'all' ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={resetFilters}
                leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
              >
                Reset
              </Button>
            ) : null}
          </div>
        </div>

        {/* Vehicle Type Filter */}
        <div className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <SlidersHorizontal className="h-3.5 w-3.5 text-electric-400" aria-hidden="true" />
            <span>Vehicle Type:</span>
          </div>
          <VehicleTypeSelector
            value={activeVehicle}
            includeAll
            compact
            onChange={(next) => {
              updateParam('vehicle', next)
              if (next !== 'all') setSelectedVehicle(next)
            }}
          />
        </div>

        {/* Horizontal Scrolling Category Chips on Mobile */}
        <div className="em-no-scrollbar -mx-2 mt-4 flex gap-2 overflow-x-auto px-2 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <button
            type="button"
            onClick={() => updateParam('category', 'all')}
            className={[
              'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
              activeCategory === 'all'
                ? 'border-electric-400 bg-electric-500 text-white'
                : 'border-white/12 bg-navy-950/75 text-slate-300 hover:text-white',
            ].join(' ')}
          >
            All Categories ({SERVICES_CATALOG.length})
          </button>

          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category.id
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => updateParam('category', category.id)}
                className={[
                  'shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap',
                  isSelected
                    ? 'border-electric-400 bg-electric-500 text-white'
                    : 'border-white/12 bg-navy-950/75 text-slate-300 hover:text-white',
                ].join(' ')}
              >
                {category.shortTitle}
              </button>
            )
          })}
        </div>
      </div>

      {/* Results */}
      {filteredServices.length === 0 ? (
        <div className="mt-12 rounded-3xl em-surface p-10 text-center">
          <h2 className="text-xl font-bold text-white">No matching services found</h2>
          <p className="mt-2 text-sm text-slate-400">
            Try clearing your search term or switching vehicle/category filters.
          </p>
          <div className="mt-6">
            <Button type="button" variant="primary" onClick={resetFilters}>
              Show All {SERVICES_CATALOG.length} Services
            </Button>
          </div>
        </div>
      ) : showGrouped ? (
        <div className="mt-12 space-y-14">
          {SERVICE_CATEGORIES.map((category) => {
            const items = filteredServices.filter((s) => s.categoryId === category.id)
            return (
              <section key={category.id} aria-labelledby={`cat-${category.id}`}>
                <div className="flex flex-col justify-between gap-2 border-b border-white/10 pb-4 sm:flex-row sm:items-end">
                  <div>
                    <span className="font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
                      {category.badge}
                    </span>
                    <h2 id={`cat-${category.id}`} className="mt-1 text-2xl font-extrabold text-white">
                      {category.title}
                    </h2>
                    <p className="mt-1 text-sm text-slate-400">{category.description}</p>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((service) => (
                    <ServiceCard key={service.slug} service={service} />
                  ))}
                </div>
              </section>
            )
          })}
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </div>
      )}
    </div>
  )
}
