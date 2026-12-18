import { CheckCircle2, Info, ShieldCheck, Wrench } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components'

const BENEFITS = [
  'Pre-structured customer job tickets with vehicle type & symptom intake',
  'Dedicated categories for ICE repair, doorstep care, and EV specialists',
  'Digital inspection & service history workflow built for workshop trust',
] as const

export function BecomeMechanicPage() {
  const [name, setName] = useState('')
  const [city, setCity] = useState('')
  const [specialty, setSpecialty] = useState('Multi-Brand Car & EV')
  const [previewSubmitted, setPreviewSubmitted] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setPreviewSubmitted(true)
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-electric-500/35 bg-electric-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
            <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Mechanic &amp; Garage Partner Program</span>
          </div>
          <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
            Partner With EZYMECHANIC
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Independent certified mechanics, mobile service vans, and multi-brand workshops can
            register interest for our upcoming partner network.
          </p>

          <ul className="mt-6 space-y-3">
            {BENEFITS.map((benefit) => (
              <li
                key={benefit}
                className="flex items-start gap-3 rounded-2xl border border-white/10 bg-navy-850/75 p-4 text-sm text-slate-200"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-electric-500" aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-3xl em-surface p-6 sm:p-8">
            <h2 className="text-xl font-bold text-white">Partner Interest Form (Demo)</h2>
            <p className="mt-1.5 flex items-start gap-2 text-xs text-slate-400">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric-400" aria-hidden="true" />
              <span>Preview intake structure—live onboarding connects via Firebase later.</span>
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label htmlFor="mech-name" className="block text-xs font-semibold text-slate-300">
                  Mechanic / Workshop Name
                </label>
                <input
                  id="mech-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter workshop or technician name"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-navy-950/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="mech-city" className="block text-xs font-semibold text-slate-300">
                  Operating City / Zone
                </label>
                <input
                  id="mech-city"
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g., Bengaluru South"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-navy-950/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="mech-spec" className="block text-xs font-semibold text-slate-300">
                  Primary Specialization
                </label>
                <select
                  id="mech-spec"
                  value={specialty}
                  onChange={(e) => setSpecialty(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-navy-950/90 px-4 py-2.5 text-sm text-white focus:border-electric-500 focus:outline-none"
                >
                  <option>Multi-Brand Car &amp; EV</option>
                  <option>Two-Wheeler &amp; Scooter Specialist</option>
                  <option>Emergency Roadside &amp; Towing</option>
                  <option>Car Detailing &amp; Doorstep Wash</option>
                </select>
              </div>

              <Button type="submit" variant="primary" size="md" fullWidth>
                Preview Partner Application
              </Button>
            </form>

            {previewSubmitted ? (
              <div className="mt-4 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
                <div className="flex items-center gap-2 font-semibold">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Demo Preview Captured for {name || 'Partner'}</span>
                </div>
                <p className="mt-1 text-slate-300">
                  City: {city || 'Pending'} &bull; Focus: {specialty}. No data was transmitted yet.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}
