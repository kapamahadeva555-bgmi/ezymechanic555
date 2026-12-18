import { Bike, Car, Zap } from 'lucide-react'
import { VEHICLE_TYPES } from '@/data/servicesCatalog'
import type { VehicleType } from '@/types/marketplace'

interface VehicleTypeSelectorProps {
  readonly value: VehicleType | 'all'
  readonly onChange: (vehicle: VehicleType | 'all') => void
  readonly includeAll?: boolean
  readonly compact?: boolean
}

function getVehicleBadgeIcon(type: VehicleType) {
  switch (type) {
    case 'Bike':
    case 'Scooter':
      return Bike
    case 'EV':
      return Zap
    case 'Car':
    default:
      return Car
  }
}

export function VehicleTypeSelector({
  value,
  onChange,
  includeAll = false,
  compact = false,
}: VehicleTypeSelectorProps) {
  const options: readonly (VehicleType | 'all')[] = includeAll
    ? ['all', ...VEHICLE_TYPES]
    : VEHICLE_TYPES

  return (
    <div
      className="flex flex-wrap items-center gap-2"
      role="group"
      aria-label="Select vehicle type"
    >
      {options.map((option) => {
        const isSelected = value === option
        const Icon = option === 'all' ? Car : getVehicleBadgeIcon(option)

        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            aria-pressed={isSelected}
            className={[
              'inline-flex items-center gap-1.5 rounded-xl border font-semibold transition-all duration-200 cursor-pointer',
              compact ? 'px-3 py-1.5 text-xs' : 'px-3.5 py-2 text-xs sm:text-sm',
              isSelected
                ? 'border-electric-400 bg-electric-500 text-white shadow-[0_8px_20px_-8px_rgba(255,90,31,0.7)]'
                : 'border-white/12 bg-navy-900/75 text-slate-300 hover:border-white/25 hover:bg-navy-800 hover:text-white',
            ].join(' ')}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{option === 'all' ? 'All Vehicles' : option}</span>
          </button>
        )
      })}
    </div>
  )
}
