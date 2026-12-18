import { ArrowLeft, Mail, MessageSquare } from 'lucide-react'
import { Button } from '@/components'

export function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="rounded-3xl em-surface p-8 sm:p-12 em-animate-fade-up">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-electric-500/15 text-electric-400 border border-electric-500/30">
          <MessageSquare className="h-6 w-6" aria-hidden="true" />
        </div>

        <h1 className="mt-6 text-3xl font-extrabold text-white sm:text-4xl">
          Contact EZYMECHANIC
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300">
          Have questions about fleet partnerships, workshop onboarding, or launch availability?
          Live support ticketing activates with Firebase integration; until then, email our team
          directly.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Button
            href="mailto:hello@ezymechanic.com"
            variant="primary"
            leftIcon={<Mail className="h-4 w-4" />}
          >
            hello@ezymechanic.com
          </Button>
          <Button to="/help" variant="outline">
            Help &amp; FAQs
          </Button>
          <Button to="/" variant="secondary" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to Home
          </Button>
        </div>
      </div>
    </section>
  )
}
