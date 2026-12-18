export type VehicleType = 'Bike' | 'Scooter' | 'Car' | 'EV'

export type ServiceCategoryId =
  | 'emergency-roadside-assistance'
  | 'vehicle-repair-and-maintenance'
  | 'vehicle-cleaning-and-detailing'
  | 'smart-and-ai-vehicle-services'
  | 'electric-vehicle-services'
  | 'vehicle-convenience-services'

export type ServiceIconKey =
  | 'map-pin'
  | 'disc'
  | 'alert-triangle'
  | 'fuel'
  | 'zap'
  | 'battery-charging'
  | 'truck'
  | 'key-round'
  | 'shield-alert'
  | 'wrench'
  | 'cog'
  | 'gauge'
  | 'settings-2'
  | 'wind'
  | 'droplets'
  | 'calendar-check'
  | 'compass'
  | 'activity'
  | 'cpu'
  | 'sparkles'
  | 'bike'
  | 'spray-can'
  | 'car'
  | 'armchair'
  | 'cloud-rain'
  | 'leaf'
  | 'flame'
  | 'brain-circuit'
  | 'heart-pulse'
  | 'radar'
  | 'clipboard-check'
  | 'history'
  | 'lightbulb'
  | 'battery-medium'
  | 'plug-zap'
  | 'shield-check'
  | 'home'
  | 'repeat'
  | 'package-search'
  | 'sliders-horizontal'
  | 'route'
  | 'award'

export type IntegrationDependency = 'firebase' | 'maps' | 'gemini' | 'razorpay'

export interface ServiceCategory {
  readonly id: ServiceCategoryId
  readonly title: string
  readonly shortTitle: string
  readonly description: string
  readonly badge: string
  readonly accentTone: 'orange' | 'navy' | 'emerald'
}

export interface ServiceItem {
  readonly id: number
  readonly slug: string
  readonly name: string
  readonly categoryId: ServiceCategoryId
  readonly shortDescription: string
  readonly fullDescription: string
  readonly vehicleTypes: readonly VehicleType[]
  readonly iconKey: ServiceIconKey
  readonly popular?: boolean
  /** Populated only when pricing is verified by an active partner rate card. */
  readonly verifiedPrice?: string
  /** Populated only when duration is verified for the selected vehicle & service. */
  readonly verifiedDuration?: string
  readonly checklist: readonly string[]
  readonly integrationDependency?: IntegrationDependency
}

export interface BookingDraft {
  readonly serviceSlug: string
  readonly serviceName: string
  readonly vehicleType: VehicleType
  readonly vehicleModel: string
  readonly location: string
  readonly preferredWindow: string
  readonly notes: string
}
