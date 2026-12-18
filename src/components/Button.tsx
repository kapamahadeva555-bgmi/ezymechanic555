import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router-dom'

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost'
type ButtonSize = 'sm' | 'md' | 'lg'

interface BaseButtonProps {
  readonly variant?: ButtonVariant
  readonly size?: ButtonSize
  readonly leftIcon?: ReactNode
  readonly rightIcon?: ReactNode
  readonly fullWidth?: boolean
  readonly className?: string
  readonly children: ReactNode
}

type NativeButtonProps = BaseButtonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    readonly to?: never
    readonly href?: never
  }

type RouterLinkButtonProps = BaseButtonProps &
  Omit<LinkProps, keyof BaseButtonProps> & {
    readonly to: LinkProps['to']
    readonly href?: never
  }

type AnchorButtonProps = BaseButtonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    readonly href: string
    readonly to?: never
  }

export type ButtonProps = NativeButtonProps | RouterLinkButtonProps | AnchorButtonProps

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-electric-500 text-white hover:bg-electric-400 active:bg-electric-600 shadow-[0_12px_30px_-10px_rgba(255,90,31,0.55)] hover:shadow-[0_16px_34px_-10px_rgba(255,90,31,0.7)] border border-electric-400/30',
  secondary:
    'bg-navy-800 text-white hover:bg-navy-700 border border-white/15 hover:border-white/25',
  outline:
    'bg-transparent text-white hover:bg-white/8 border border-white/20 hover:border-electric-400/70',
  ghost: 'bg-transparent text-slate-300 hover:text-white hover:bg-white/8 border border-transparent',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5 rounded-lg',
  md: 'h-11 px-5 text-sm sm:text-base gap-2 rounded-xl',
  lg: 'h-12 sm:h-13 px-6 sm:px-7 text-base gap-2.5 rounded-xl',
}

const BASE_CLASSES =
  'inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 ease-out cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]'

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    leftIcon,
    rightIcon,
    fullWidth = false,
    className = '',
    children,
  } = props

  const classes = [
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const content = (
    <>
      {leftIcon ? <span className="inline-flex shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </>
  )

  if ('to' in props && props.to !== undefined) {
    const {
      variant: _variant,
      size: _size,
      leftIcon: _leftIcon,
      rightIcon: _rightIcon,
      fullWidth: _fullWidth,
      className: _className,
      children: _children,
      to,
      ...linkProps
    } = props
    return (
      <Link to={to} className={classes} {...linkProps}>
        {content}
      </Link>
    )
  }

  if ('href' in props && props.href !== undefined) {
    const {
      variant: _variant,
      size: _size,
      leftIcon: _leftIcon,
      rightIcon: _rightIcon,
      fullWidth: _fullWidth,
      className: _className,
      children: _children,
      href,
      ...anchorProps
    } = props
    return (
      <a href={href} className={classes} {...anchorProps}>
        {content}
      </a>
    )
  }

  const {
    variant: _variant,
    size: _size,
    leftIcon: _leftIcon,
    rightIcon: _rightIcon,
    fullWidth: _fullWidth,
    className: _className,
    children: _children,
    type = 'button',
    ...buttonProps
  } = props

  return (
    <button type={type} className={classes} {...buttonProps}>
      {content}
    </button>
  )
}
