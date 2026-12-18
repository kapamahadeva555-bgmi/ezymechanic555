import { ArrowLeft, BrainCircuit, Layers, Shield } from 'lucide-react'
import { Button } from '@/components'
import { useAppContext } from '@/hooks'

const PRINCIPLES = [
  {
    icon: Shield,
    title: 'Radical Accountability',
    description:
      'Every Bike, Scooter, Car, and EV entrusted to EZYMECHANIC follows standardized inspection checklists and transparent scope confirmation.',
  },
  {
    icon: BrainCircuit,
    title: 'AI-First Triage',
    description:
      'Architected for Gemini AI symptom analysis and predictive maintenance guidance—helping drivers understand vehicle issues before repair starts.',
  },
  {
    icon: Layers,
    title: 'Cloud & Payment Ready',
    description:
      'Clean service abstractions prepare the marketplace for Firebase Auth/Firestore, Google Maps live tracking, and Razorpay checkout.',
  },
] as const

export function AboutPage() {
  const { tagline } = useAppContext()

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="max-w-3xl em-animate-fade-up">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-electric-400">
          About EZYMECHANIC
        </p>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">{tagline}</h1>
        <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
          EZYMECHANIC is building an AI-powered automotive service marketplace that combines
          on-demand convenience with workshop accountability—spanning emergency roadside assistance,
          repairs, doorstep detailing, EV care, and smart vehicle health records.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3 em-animate-fade-up em-animate-delay-1">
        {PRINCIPLES.map(({ icon: Icon, title, description }) => (
          <div key={title} className="rounded-2xl em-surface p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-electric-500/15 text-electric-400 border border-electric-500/30">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-white">{title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{description}</p>
          </div>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Button to="/services" variant="primary">
          Explore All 44 Services
        </Button>
        <Button to="/" variant="secondary" leftIcon={<ArrowLeft className="h-4 w-4" />}>
          Back to Home
        </Button>
      </div>
    </section>
  )
}
