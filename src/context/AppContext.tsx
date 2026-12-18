import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { DEMO_LOCATIONS } from '@/data/servicesCatalog'
import { getPlatformStatus } from '@/services'
import type { VehicleType } from '@/types/marketplace'
import { AppContext, type AppContextValue } from './appContextValue'

interface AppProviderProps {
  readonly children: ReactNode
}

/**
 * Provides global application state including selected vehicle type, customer location,
 * responsive menu state, and backend integration readiness.
 */
export function AppProvider({ children }: AppProviderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>('Car')
  const [customerLocation, setCustomerLocation] = useState<string>(DEMO_LOCATIONS[0] ?? '')

  const toggleMobileMenu = useCallback(() => {
    setIsMobileMenuOpen((prev) => !prev)
  }, [])

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false)
  }, [])

  const value = useMemo<AppContextValue>(
    () => ({
      brandName: 'EZYMECHANIC',
      tagline: 'Your Vehicle. Our Responsibility.',
      isMobileMenuOpen,
      setMobileMenuOpen: setIsMobileMenuOpen,
      toggleMobileMenu,
      closeMobileMenu,
      selectedVehicle,
      setSelectedVehicle,
      customerLocation,
      setCustomerLocation,
      serviceStatus: getPlatformStatus(),
    }),
    [
      isMobileMenuOpen,
      toggleMobileMenu,
      closeMobileMenu,
      selectedVehicle,
      customerLocation,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
