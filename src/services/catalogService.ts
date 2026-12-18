import { SERVICE_CATEGORIES, SERVICES_CATALOG } from '@/data/servicesCatalog'
import type { ServiceCategory, ServiceCategoryId, ServiceItem, VehicleType } from '@/types/marketplace'

export interface ServiceFilterOptions {
  readonly query?: string
  readonly categoryId?: ServiceCategoryId | 'all'
  readonly vehicleType?: VehicleType | 'all'
}

export function getAllCategories(): readonly ServiceCategory[] {
  return SERVICE_CATEGORIES
}

export function getAllServices(): readonly ServiceItem[] {
  return SERVICES_CATALOG
}

export function getCategoryById(categoryId: ServiceCategoryId): ServiceCategory | undefined {
  return SERVICE_CATEGORIES.find((cat) => cat.id === categoryId)
}

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_CATALOG.find((service) => service.slug === slug)
}

export function getPopularServices(limit = 6): readonly ServiceItem[] {
  return SERVICES_CATALOG.filter((service) => service.popular).slice(0, limit)
}

export function getRelatedServices(service: ServiceItem, limit = 3): readonly ServiceItem[] {
  return SERVICES_CATALOG.filter(
    (item) => item.categoryId === service.categoryId && item.slug !== service.slug,
  ).slice(0, limit)
}

export function filterServices({
  query = '',
  categoryId = 'all',
  vehicleType = 'all',
}: ServiceFilterOptions): readonly ServiceItem[] {
  const normalizedQuery = query.trim().toLowerCase()

  return SERVICES_CATALOG.filter((service) => {
    const matchesCategory = categoryId === 'all' || service.categoryId === categoryId
    const matchesVehicle =
      vehicleType === 'all' || service.vehicleTypes.includes(vehicleType)
    const matchesQuery =
      normalizedQuery.length === 0 ||
      service.name.toLowerCase().includes(normalizedQuery) ||
      service.shortDescription.toLowerCase().includes(normalizedQuery) ||
      service.fullDescription.toLowerCase().includes(normalizedQuery)

    return matchesCategory && matchesVehicle && matchesQuery
  })
}
