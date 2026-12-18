import { HelpCircle, Mail, ShieldCheck } from 'lucide-react'
import { Button } from '@/components'

const FAQS = [
  {
    q: 'Why are prices and durations not shown as fixed numbers on every card?',
    a: 'EZYMECHANIC only displays verified partner prices and durations. Until active workshop rate cards and live dispatch APIs are connected, service cards state that quotes are verified on inspection or dispatch.',
  },
  {
    q: 'Do live tracking, payments, and login work in this release?',
    a: 'This release provides the UI, 44-service marketplace catalogue, and booking form structure. Firebase Auth, Google Maps live tracking, Gemini AI diagnosis, and Razorpay checkout are architected and clearly marked pending until backend credentials are configured.',
  },
  {
    q: 'Which vehicle types does EZYMECHANIC support?',
    a: 'The platform supports Bikes, Scooters, Cars, and Electric Vehicles (EVs), with specialized EV battery health, charging assistance, and EV breakdown services.',
  },
] as const

export function HelpSupportPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="max-w-2xl">
        <div className="inline-flex items-center gap-2 rounded-full border border-electric-500/35 bg-electric-500/10 px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-electric-400">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Help &amp; Support</span>
        </div>
        <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-5xl">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 text-base text-slate-300">
          Answers about our platform roadmap, service scope, and integration readiness.
        </p>
      </div>

      <div className="mt-10 space-y-4">
        {FAQS.map((faq) => (
          <div key={faq.q} className="rounded-2xl em-surface p-6">
            <h2 className="flex items-start gap-2.5 text-lg font-bold text-white">
              <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-electric-500" aria-hidden="true" />
              <span>{faq.q}</span>
            </h2>
            <p className="mt-2.5 pl-7 text-sm leading-relaxed text-slate-300">{faq.a}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button to="/contact" variant="primary" leftIcon={<Mail className="h-4 w-4" />}>
          Contact Support Team
        </Button>
        <Button to="/services" variant="secondary">
          Explore Services
        </Button>
      </div>
    </div>
  )
}
