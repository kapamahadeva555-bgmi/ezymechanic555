import { ArrowLeft, Compass } from 'lucide-react'
import { Button } from '@/components'

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-electric-500/30 bg-electric-500/15 text-electric-400">
        <Compass className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="mt-6 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-electric-400">
        Error 404
      </p>
      <h1 className="mt-2 text-3xl font-extrabold text-white sm:text-4xl">Route not found</h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-300 sm:text-base">
        The page you requested isn’t part of the EZYMECHANIC foundation yet. Return to the
        homepage to continue exploring.
      </p>
      <div className="mt-8">
        <Button to="/" variant="primary" leftIcon={<ArrowLeft className="h-4 w-4" />}>
          Return Home
        </Button>
      </div>
    </section>
  )
}
