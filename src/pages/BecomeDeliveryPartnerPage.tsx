import { CheckCircle2, Info, ShieldCheck, Truck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components'

const DELIVERY_ROLES = [
  'Insured Vehicle Pickup & Drop Specialists',
  'Emergency Fuel, Battery & Puncture Runner Fleet',
  'Genuine Spare Parts & Accessory Delivery',
] as const

export function BecomeDeliveryPartnerPage() {
  const [fullName, setFullName] = useState('')
  const [city, setCity] = useState('')
  const [vehicleMode, setVehicleMode] = useState('Two-Wheeler Rider')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-electric-500/35 bg-electric-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
            <Truck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Logistics &amp; Pickup Fleet</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
            Become a Delivery &amp; Pickup Partner
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Power doorstep spare-part deliveries and verified workshop pickup &amp; drop logistics
            across Bikes, Scooters, Cars, and EVs.
          </p>

          <ul className="mt-6 space-y-3">
            {DELIVERY_ROLES.map((role) => (
              <li
                key={role}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-navy-850/75 p-4 text-sm text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" aria-hidden="true" />
                <span>{role}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl em-surface p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">Delivery Partner Preview Form</h2>
            <p className="mt-1.5 flex items-start gap-2 text-xs text-slate-400">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric-400" aria-hidden="true" />
              <span>Demo intake UI—KYC verification &amp; GPS routing activate after Firebase/Maps setup.</span>
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="dp-name" className="block text-xs font-semibold text-slate-300">
                  Full Name
                </label>
                <input
                  id="dp-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter your full name"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-navy-950/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="dp-city" className="block text-xs font-semibold text-slate-300">
                  City / Operating Zone
                </label>
                <input
                  id="dp-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Pune West"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-navy-950/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="dp-mode" className="block text-xs font-semibold text-slate-300">
                  Partner Role
                </label>
                <select
                  id="dp-mode"
                  value={vehicleMode}
                  onChange={(e) => setVehicleMode(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-navy-950/90 px-4 py-2.5 text-sm text-white focus:border-electric-500 focus:outline-none"
                >
                  <option>Two-Wheeler Rider</option>
                  <option>Licensed Car Pickup &amp; Drop Driver</option>
                  <option>Flatbed / Recovery Operator</option>
                </select>
              </div>

              <Button type="submit" variant="primary" size="md" fullWidth>
                Preview Partner Registration
              </Button>
            </form>

            {submitted ? (
              <div className="mt-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
                <div className="flex items-center gap-2 font-semibold">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Demo Intake Preview Saved Locally</span>
                </div>
                <p className="mt-1 text-slate-300">
                  {fullName || 'Applicant'} &bull; {city || 'City'} &bull; {vehicleMode}.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
