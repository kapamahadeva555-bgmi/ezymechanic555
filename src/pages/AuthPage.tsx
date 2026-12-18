import { Info, Lock, ShieldAlert, UserRound } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Button } from '@/components'
import { useAppContext } from '@/hooks'

export function AuthPage() {
  const { serviceStatus } = useAppContext()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [accountRole, setAccountRole] = useState<'customer' | 'partner'>('customer')
  const [emailOrPhone, setEmailOrPhone] = useState('')
  const [noticeVisible, setNoticeVisible] = useState(false)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNoticeVisible(true)
  }

  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6 sm:py-20">
      <div className="rounded-3xl em-surface p-6 sm:p-8">
        <div className="flex items-center justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-electric-500/35 bg-electric-500/15 text-electric-400">
            <UserRound className="h-5 w-5" aria-hidden="true" />
          </div>
          <span className="rounded-full border border-amber-400/35 bg-amber-400/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
            UI Template Only
          </span>
        </div>

        <h1 className="mt-5 text-2xl font-extrabold text-white sm:text-3xl">
          {mode === 'login' ? 'Sign In to EZYMECHANIC' : 'Create EZYMECHANIC Account'}
        </h1>
        <p className="mt-2 text-sm text-slate-300">
          Prepared for Firebase Authentication (OTP &amp; Email sign-in). No accounts are created
          or authenticated in this demo preview.
        </p>

        {/* Login / Register Toggle */}
        <div className="mt-6 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-navy-950/80 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login')
              setNoticeVisible(false)
            }}
            className={[
              'rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer',
              mode === 'login' ? 'bg-electric-500 text-white' : 'text-slate-400 hover:text-white',
            ].join(' ')}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register')
              setNoticeVisible(false)
            }}
            className={[
              'rounded-lg py-2 text-xs font-bold transition-colors cursor-pointer',
              mode === 'register' ? 'bg-electric-500 text-white' : 'text-slate-400 hover:text-white',
            ].join(' ')}
          >
            Register
          </button>
        </div>

        {/* Role Selector */}
        <div className="mt-4 flex gap-2">
          {(['customer', 'partner'] as const).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setAccountRole(role)}
              className={[
                'flex-1 rounded-xl border px-3 py-2 text-xs font-semibold capitalize transition-colors cursor-pointer',
                accountRole === role
                  ? 'border-electric-400 bg-electric-500/15 text-white'
                  : 'border-white/10 bg-navy-950/60 text-slate-400 hover:text-white',
              ].join(' ')}
            >
              {role} Portal
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="auth-identifier" className="block text-xs font-semibold text-slate-300">
              Email or Mobile Number
            </label>
            <input
              id="auth-identifier"
              type="text"
              required
              value={emailOrPhone}
              onChange={(e) => setEmailOrPhone(e.target.value)}
              placeholder="name@example.com or +91 ..."
              className="mt-1.5 w-full rounded-xl border border-white/15 bg-navy-950/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-electric-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="auth-secret" className="block text-xs font-semibold text-slate-300">
              Password (Disabled Until Firebase Auth Active)
            </label>
            <div className="relative mt-1.5">
              <Lock
                className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-500"
                aria-hidden="true"
              />
              <input
                id="auth-secret"
                type="password"
                disabled
                placeholder="Activates when Firebase Auth is configured"
                className="w-full rounded-xl border border-white/10 bg-navy-950/50 pl-10 pr-4 py-2.5 text-sm text-slate-500 placeholder:text-slate-600 cursor-not-allowed"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" size="md" fullWidth>
            {mode === 'login' ? 'Preview Login Flow' : 'Preview Registration Flow'}
          </Button>
        </form>

        {noticeVisible ? (
          <div className="mt-5 rounded-xl border border-amber-400/35 bg-amber-400/10 p-4 text-xs text-amber-100">
            <div className="flex items-center gap-2 font-bold text-amber-300">
              <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Authentication Not Connected Yet</span>
            </div>
            <p className="mt-1 text-slate-300">
              Firebase status:{' '}
              <strong>{serviceStatus.firebaseConfigured ? 'Configured' : 'Pending setup'}</strong>.
              No credentials were submitted and no fake session was created for{' '}
              <code>{emailOrPhone || accountRole}</code>.
            </p>
          </div>
        ) : (
          <div className="mt-5 flex items-start gap-2 text-xs text-slate-400">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-electric-400" aria-hidden="true" />
            <span>
              We do not simulate fake login sessions. Connect Firebase Auth in{' '}
              <code>src/services/firebase.ts</code> to enable real sign-in.
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
