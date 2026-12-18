import { createContext } from 'react'
import type { ServiceStatus } from '@/services'
import type { VehicleType } from '@/types/marketplace'

export interface AppContextValue {
  readonly brandName: string
  readonly tagline: string
  readonly isMobileMenuOpen: boolean
  readonly setMobileMenuOpen: (open: boolean) => void
  readonly toggleMobileMenu: () => void
  readonly closeMobileMenu: () => void
  readonly selectedVehicle: VehicleType
  readonly setSelectedVehicle: (vehicle: VehicleType) => void
  readonly customerLocation: string
  readonly setCustomerLocation: (location: string) => void
  readonly serviceStatus: ServiceStatus
}

export const AppContext = createContext<AppContextValue | undefined>(undefined)
