import { BrainCircuit, CheckCircle2, Cpu, MapPin, ShieldCheck, Wrench, Zap } from 'lucide-react'
import type { VehicleType } from '@/types/marketplace'

interface AutomotiveHeroVisualProps {
  readonly selectedVehicle: VehicleType
  readonly location: string
}

export function AutomotiveHeroVisual({
  selectedVehicle,
  location,
}: AutomotiveHeroVisualProps) {
  return (
    <div className="relative rounded-3xl em-surface p-5 sm:p-7 overflow-hidden">
      {/* Subtle top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-56 w-56 rounded-full bg-electric-500/20 blur-3xl"
      />

      {/* Top status bar */}
      <div className="relative flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-electric-500/15 border border-electric-500/35 text-electric-400">
            <Cpu className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-white">
              Vehicle Care Command
            </p>
            <p className="font-mono text-[11px] text-slate-400">
              DEMO PREVIEW // {selectedVehicle.toUpperCase()} PROFILE
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-navy-900/90 px-3 py-1 font-mono text-[11px] text-slate-300">
          <MapPin className="h-3 w-3 text-electric-500" aria-hidden="true" />
          <span className="max-w-[160px] truncate">{location || 'Select Location'}</span>
        </span>
      </div>

      {/* Custom Precision Automotive Wireframe SVG Illustration */}
      <div className="relative my-5 rounded-2xl border border-white/10 bg-navy-950/90 p-4 sm:p-5">
        <svg
          viewBox="0 0 560 220"
          className="h-auto w-full"
          role="img"
          aria-label="Connected automotive diagnostic illustration"
        >
          <defs>
            <linearGradient id="emCarBody" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#1A2D4F" />
              <stop offset="50%" stopColor="#263F6B" />
              <stop offset="100%" stopColor="#111F38" />
            </linearGradient>
            <linearGradient id="emOrangeBeam" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FF5A1F" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#FF5A1F" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#FF7A45" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Subtle blueprint floor grid */}
          <line x1="20" y1="184" x2="540" y2="184" stroke="#243B64" strokeWidth="1.5" />
          <line
            x1="40"
            y1="196"
            x2="520"
            y2="196"
            stroke="#FF5A1F"
            strokeOpacity="0.35"
            strokeWidth="1"
            strokeDasharray="6 6"
          />

          {/* Diagnostic scan arc */}
          <path
            d="M80 155 C135 55, 425 55, 480 155"
            fill="none"
            stroke="url(#emOrangeBeam)"
            strokeWidth="2"
            strokeDasharray="5 5"
          />

          {/* Sleek Automotive Silhouette */}
          <path
            d="M72 146 L94 114 C112 94, 152 74, 212 70 L328 70 C376 72, 418 92, 456 116 L490 128 C502 132, 508 142, 506 154 L486 158 L72 158 Z"
            fill="url(#emCarBody)"
            stroke="#64748B"
            strokeWidth="2"
          />

          {/* Cabin Glass */}
          <path
            d="M168 106 L208 80 L324 80 L376 106 Z"
            fill="#081021"
            stroke="#94A3B8"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <line
            x1="274"
            y1="80"
            x2="274"
            y2="106"
            stroke="#94A3B8"
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />

          {/* Electric Orange Accent Trim & Headlight */}
          <path d="M466 130 L500 136 L492 144 L462 140 Z" fill="#FF5A1F" />
          <path d="M74 134 L94 130 L94 140 L74 142 Z" fill="#FF7A45" />
          <line x1="184" y1="138" x2="380" y2="138" stroke="#FF5A1F" strokeWidth="2.5" />

          {/* Front & Rear Wheels */}
          <g>
            <circle cx="148" cy="158" r="28" fill="#060D1B" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="148" cy="158" r="16" fill="#111F38" stroke="#FF5A1F" strokeWidth="2" />
            <circle cx="148" cy="158" r="5" fill="#FFFFFF" />
          </g>
          <g>
            <circle cx="422" cy="158" r="28" fill="#060D1B" stroke="#CBD5E1" strokeWidth="2.5" />
            <circle cx="422" cy="158" r="16" fill="#111F38" stroke="#FF5A1F" strokeWidth="2" />
            <circle cx="422" cy="158" r="5" fill="#FFFFFF" />
          </g>

          {/* Telemetry Callout Nodes */}
          <circle cx="274" cy="118" r="5" fill="#FF5A1F" />
          <circle cx="274" cy="118" r="11" fill="none" stroke="#FF5A1F" strokeOpacity="0.5" />
          <line x1="274" y1="118" x2="274" y2="42" stroke="#FF7A45" strokeDasharray="3 3" />
          <rect
            x="208"
            y="18"
            width="132"
            height="24"
            rx="12"
            fill="#111F38"
            stroke="#FF5A1F"
            strokeOpacity="0.6"
          />
          <text
            x="274"
            y="34"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="10"
            fontFamily="JetBrains Mono, monospace"
          >
            AI DIAGNOSTIC READY
          </text>
        </svg>
      </div>

      {/* Capability Highlights */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-navy-900/75 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Wrench className="h-3.5 w-3.5 text-electric-500" aria-hidden="true" />
            <span>44 Services</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">6 specialized categories</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-navy-900/75 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <BrainCircuit className="h-3.5 w-3.5 text-electric-500" aria-hidden="true" />
            <span>Gemini AI Ready</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">Smart fault triage layer</p>
        </div>

        <div className="rounded-xl border border-white/10 bg-navy-900/75 p-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Zap className="h-3.5 w-3.5 text-electric-500" aria-hidden="true" />
            <span>EV &amp; ICE Care</span>
          </div>
          <p className="mt-1 text-[11px] text-slate-400">Bike, Scooter, Car, EV</p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2 text-[11px] text-slate-400">
        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" aria-hidden="true" />
        <span>
          Platform UI Preview — live dispatch, Google Maps, Gemini AI &amp; Razorpay activate on
          backend connection.
        </span>
      </div>
    </div>
  )
}

export function AppShowcaseMockup() {
  return (
    <div className="mx-auto w-full max-w-[300px] rounded-[2rem] border-2 border-white/15 bg-navy-950 p-3 shadow-2xl">
      <div className="rounded-[1.5rem] border border-white/10 bg-navy-900 p-4">
        <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-white/15" />

        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-extrabold text-white">
            EZY<span className="text-electric-500">MECHANIC</span>
          </span>
          <span className="rounded-full bg-electric-500/15 px-2 py-0.5 font-mono text-[10px] text-electric-400">
            DEMO UI
          </span>
        </div>

        <div className="mt-4 rounded-xl border border-electric-500/35 bg-electric-500/10 p-3">
          <p className="font-mono text-[10px] uppercase tracking-wider text-electric-400">
            Instant Assistance
          </p>
          <p className="mt-1 text-sm font-bold text-white">Roadside &amp; Doorstep</p>
          <p className="mt-0.5 text-[11px] text-slate-300">
            Pick your vehicle, describe the issue, and track progress once connected.
          </p>
        </div>

        <div className="mt-3 space-y-2">
          {['Emergency SOS', 'Periodic Servicing', 'AI Vehicle Diagnosis', 'Doorstep Wash'].map(
            (item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-lg border border-white/10 bg-navy-950/80 px-3 py-2 text-xs text-slate-200"
              >
                <span>{item}</span>
                <CheckCircle2 className="h-3.5 w-3.5 text-electric-500" aria-hidden="true" />
              </div>
            ),
          )}
        </div>
      </div>
    </div>
  )
}
