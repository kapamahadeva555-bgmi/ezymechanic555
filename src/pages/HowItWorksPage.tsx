import { ArrowRight, BrainCircuit, CheckCircle2, ClipboardCheck, MapPin, Wrench } from 'lucide-react'
import { Button } from '@/components'

const STEPS = [
  {
    number: '01',
    icon: MapPin,
    title: 'Select Vehicle & Location',
    description:
      'Choose Bike, Scooter, Car, or EV and set your current spot—either roadside, home parking, or workplace.',
    points: [
      'Vehicle-aware service filtering',
      'Prepared for Google Maps Places & GPS pinpointing',
    ],
  },
  {
    number: '02',
    icon: BrainCircuit,
    title: 'Pick a Service or AI Symptom Triage',
    description:
      'Select from 44 specialized services across 6 categories or start with AI Vehicle Diagnosis when unsure.',
    points: [
      'Clear checklist scope before booking',
      'Prepared for Gemini AI fault interpretation',
    ],
  },
  {
    number: '03',
    icon: Wrench,
    title: 'Verified Partner Dispatch or Pickup',
    description:
      'Certified technicians arrive for roadside or doorstep work, or an insured delivery partner handles workshop pickup.',
    points: [
      'Standardized walkaround condition logs',
      'Upfront scope confirmation prior to repair',
    ],
  },
  {
    number: '04',
    icon: ClipboardCheck,
    title: 'Digital Record & Transparent Handover',
    description:
      'Review completed checklist items and preserve every maintenance milestone in your vehicle history.',
    points: [
      'Prepared for Firebase service history storage',
      'Prepared for Razorpay verified checkout',
    ],
  },
] as const

export function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-3xl em-animate-fade-up">
        <span className="inline-flex rounded-full border border-electric-500/35 bg-electric-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
          Platform Workflow
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
          How EZYMECHANIC Works
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-300">
          Built to make vehicle repair, roadside assistance, cleaning, and EV care as clear and
          predictable as booking a ride.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        {STEPS.map(({ number, icon: Icon, title, description, points }) => (
          <div key={number} className="rounded-3xl em-surface p-6 sm:p-8">
            <div className="flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-electric-500/35 bg-electric-500/15 text-electric-400">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <span className="font-mono text-2xl font-bold text-slate-500">{number}</span>
            </div>
            <h2 className="mt-5 text-xl font-bold text-white">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
            <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
              {points.map((point) => (
                <li key={point} className="flex items-center gap-2 text-xs text-slate-300">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-electric-500" aria-hidden="true" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button to="/services" variant="primary" size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
          Browse All 44 Services
        </Button>
        <Button to="/services/ai-vehicle-diagnosis" variant="secondary" size="lg">
          Explore AI Diagnosis
        </Button>
      </div>
    </div>
  )
}
