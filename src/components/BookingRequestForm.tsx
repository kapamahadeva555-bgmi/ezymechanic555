import { Calendar, CheckCircle2, Info, MapPin, ShieldAlert } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { DEMO_LOCATIONS } from '@/data/servicesCatalog'
import { useAppContext } from '@/hooks'
import type { BookingDraft, ServiceItem, VehicleType } from '@/types/marketplace'
import { Button } from './Button'
import { VehicleTypeSelector } from './VehicleTypeSelector'

interface BookingRequestFormProps {
  readonly service: ServiceItem
}

const TIME_WINDOWS = [
  'Immediate / Urgent Dispatch',
  'Today (Next Available Slot)',
  'Tomorrow Morning (9 AM – 12 PM)',
  'Tomorrow Afternoon (12 PM – 4 PM)',
  'Weekend Preferred Slot',
] as const

export function BookingRequestForm({ service }: BookingRequestFormProps) {
  const { selectedVehicle, setSelectedVehicle, customerLocation, setCustomerLocation, serviceStatus } =
    useAppContext()

  const initialVehicle: VehicleType = service.vehicleTypes.includes(selectedVehicle)
    ? selectedVehicle
    : (service.vehicleTypes[0] ?? 'Car')

  const [vehicleType, setVehicleType] = useState<VehicleType>(initialVehicle)
  const [vehicleModel, setVehicleModel] = useState('')
  const [location, setLocation] = useState(customerLocation || DEMO_LOCATIONS[0] || '')
  const [preferredWindow, setPreferredWindow] = useState<string>(TIME_WINDOWS[0])
  const [notes, setNotes] = useState('')
  const [submittedDraft, setSubmittedDraft] = useState<BookingDraft | null>(null)

  const handleVehicleChange = (next: VehicleType | 'all') => {
    if (next === 'all') return
    setVehicleType(next)
    setSelectedVehicle(next)
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setCustomerLocation(location)
    setSubmittedDraft({
      serviceSlug: service.slug,
      serviceName: service.name,
      vehicleType,
      vehicleModel: vehicleModel.trim() || 'Not specified',
      location: location.trim() || 'Location pending',
      preferredWindow,
      notes: notes.trim() || 'None provided',
    })
  }

  return (
    <div id="booking" className="rounded-3xl em-surface p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
        <div>
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-electric-400">
            Booking Structure Preview
          </p>
          <h2 className="mt-1 text-xl font-bold text-white sm:text-2xl">
            Request {service.name}
          </h2>
        </div>
        <span className="rounded-full border border-electric-500/35 bg-electric-500/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-electric-400">
          Demo Form
        </span>
      </div>

      {/* Honest integration notice */}
      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/12 bg-navy-950/75 p-3.5 text-xs leading-relaxed text-slate-300">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" aria-hidden="true" />
        <span>
          This booking form captures your request structure as a preview. Live mechanic dispatch
          ({serviceStatus.firebaseConfigured ? 'Firebase active' : 'Firebase pending'}), map
          coordinates ({serviceStatus.googleMapsConfigured ? 'Maps active' : 'Google Maps pending'}),
          and checkout ({serviceStatus.razorpayConfigured ? 'Razorpay active' : 'Razorpay pending'})
          are not active yet.
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 space-y-5">
        {/* Vehicle Type */}
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-300">
            Vehicle Type
          </label>
          <div className="mt-2">
            <VehicleTypeSelector value={vehicleType} onChange={handleVehicleChange} compact />
          </div>
          {!service.vehicleTypes.includes(vehicleType) ? (
            <p className="mt-2 flex items-center gap-1.5 text-xs text-amber-300">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>
                Note: This service is typically designed for {service.vehicleTypes.join(', ')}.
              </span>
            </p>
          ) : null}
        </div>

        {/* Vehicle Make & Model */}
        <div>
          <label
            htmlFor="booking-vehicle-model"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Vehicle Make &amp; Model
          </label>
          <input
            id="booking-vehicle-model"
            type="text"
            value={vehicleModel}
            onChange={(e) => setVehicleModel(e.target.value)}
            placeholder="e.g., Honda City, Royal Enfield Classic 350, Ather 450X"
            className="mt-2 w-full rounded-xl border border-white/15 bg-navy-950/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
          />
        </div>

        {/* Service Location */}
        <div>
          <label
            htmlFor="booking-location"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Service Location
          </label>
          <div className="relative mt-2">
            <MapPin
              className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-electric-400"
              aria-hidden="true"
            />
            <input
              id="booking-location"
              type="text"
              required
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Enter neighborhood, landmark, or city"
              className="w-full rounded-xl border border-white/15 bg-navy-950/90 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
            />
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {DEMO_LOCATIONS.slice(0, 3).map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setLocation(preset)}
                className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-300 hover:border-electric-500/40 hover:text-white cursor-pointer"
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Preferred Time Window */}
        <div>
          <label
            htmlFor="booking-window"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Preferred Time Window
          </label>
          <div className="relative mt-2">
            <Calendar
              className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-electric-400"
              aria-hidden="true"
            />
            <select
              id="booking-window"
              value={preferredWindow}
              onChange={(e) => setPreferredWindow(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-navy-950/90 pl-10 pr-4 py-2.5 text-sm text-white focus:border-electric-500 focus:outline-none"
            >
              {TIME_WINDOWS.map((slot) => (
                <option key={slot} value={slot}>
                  {slot}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Notes / Symptoms */}
        <div>
          <label
            htmlFor="booking-notes"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-300"
          >
            Issue Symptoms / Notes
          </label>
          <textarea
            id="booking-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Describe any warning lights, noises, parking access notes, or specific requests..."
            className="mt-2 w-full rounded-xl border border-white/15 bg-navy-950/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
          />
        </div>

        <Button type="submit" variant="primary" size="lg" fullWidth>
          Preview Booking Request
        </Button>
      </form>

      {submittedDraft ? (
        <div
          role="status"
          className="mt-6 rounded-2xl border border-emerald-500/35 bg-emerald-500/10 p-5"
        >
          <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Demo Booking Draft Captured (Not Dispatched)</span>
          </div>
          <p className="mt-1.5 text-xs text-slate-300">
            No payment was charged and no mechanic was dispatched. When Firebase and Razorpay are
            connected, this payload will submit to your live order queue:
          </p>
          <dl className="mt-3 grid grid-cols-1 gap-2 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-slate-400">Service</dt>
              <dd className="font-semibold text-white">{submittedDraft.serviceName}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Vehicle</dt>
              <dd className="font-semibold text-white">
                {submittedDraft.vehicleType} — {submittedDraft.vehicleModel}
              </dd>
            </div>
            <div>
              <dt className="text-slate-400">Location</dt>
              <dd className="font-semibold text-white">{submittedDraft.location}</dd>
            </div>
            <div>
              <dt className="text-slate-400">Window</dt>
              <dd className="font-semibold text-white">{submittedDraft.preferredWindow}</dd>
            </div>
          </dl>
        </div>
      ) : null}
    </div>
  )
}
