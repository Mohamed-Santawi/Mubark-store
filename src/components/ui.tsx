import { Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'
import { cn } from '../lib/utils'

export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link to="/" className={cn('flex items-center gap-2.5', className)} aria-label="عَبَق — الصفحة الرئيسية">
      <svg viewBox="0 0 64 64" className="size-10 shrink-0">
        <rect width="64" height="64" rx="16" fill={light ? '#FAF6EF' : '#5B1A2B'} />
        <path
          d="M32 10c8 11 16 20 16 30a16 16 0 0 1-32 0c0-10 8-19 16-30z"
          fill="none"
          stroke="#C9A24B"
          strokeWidth="4"
        />
        <circle cx="32" cy="40" r="6" fill="#C9A24B" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className={cn('font-display text-2xl font-bold', light ? 'text-cream' : 'text-wine')}>عَبَق</span>
        <span className={cn('mt-1 text-[10px] tracking-[0.35em]', light ? 'text-gold-light' : 'text-gold-dark')}>ABAQ</span>
      </span>
    </Link>
  )
}

export function Stars({ value, size = 'size-4' }: { value: number; size?: string }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`التقييم ${value} من 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={cn(size, i <= Math.round(value) ? 'fill-gold text-gold' : 'fill-sand text-sand')}
        />
      ))}
    </span>
  )
}

export function SectionTitle({
  eyebrow,
  title,
  subtitle,
  center = true,
  action,
}: {
  eyebrow?: string
  title: ReactNode
  subtitle?: string
  center?: boolean
  action?: ReactNode
}) {
  return (
    <div className={cn('mb-10 flex flex-col gap-3', center ? 'items-center text-center' : 'sm:flex-row sm:items-end sm:justify-between')}>
      <div className={cn(center && 'flex flex-col items-center')}>
        {eyebrow && (
          <span className="mb-2 inline-flex items-center gap-2 text-sm font-bold text-gold-dark">
            <span className="h-px w-6 bg-gold" />
            {eyebrow}
            <span className="h-px w-6 bg-gold" />
          </span>
        )}
        <h2 className="text-3xl font-bold text-wine sm:text-4xl">{title}</h2>
        {subtitle && <p className="mt-3 max-w-2xl text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function PageHeader({ title, subtitle, crumb }: { title: string; subtitle?: string; crumb?: string }) {
  return (
    <section className="pattern-bg relative overflow-hidden bg-wine text-cream">
      <div className="container-x py-14 sm:py-20">
        <nav className="mb-3 text-sm text-gold-light/80">
          <Link to="/" className="hover:text-gold-light">
            الرئيسية
          </Link>
          <span className="mx-2">/</span>
          <span>{crumb ?? title}</span>
        </nav>
        <h1 className="text-4xl font-bold sm:text-5xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-cream/80">{subtitle}</p>}
      </div>
    </section>
  )
}

export function Meter({ value, label }: { value: number; label: string }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="font-bold">{label}</span>
        <span className="text-muted">{value} / 5</span>
      </div>
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((i) => (
          <span key={i} className={cn('h-2 flex-1 rounded-full', i <= value ? 'bg-gold' : 'bg-sand')} />
        ))}
      </div>
    </div>
  )
}

export const SocialIcons = {
  instagram: (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <path d="M16 3c.3 2.2 1.8 3.8 4 4v3c-1.5 0-2.9-.5-4-1.2V15a6 6 0 1 1-6-6v3a3 3 0 1 0 3 3V3h3z" />
    </svg>
  ),
  snapchat: (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
      <path d="M12 3c3 0 5 2.2 5 5v3l2 .5c.5.2.4.8 0 1l-2 .8c.4 1.5 1.6 2.7 3 3.2-.3.8-1.6 1-2.6 1.1-.3.8-.4 1.4-1.4 1.2-1.6-.3-2.6.2-4 1.2-1.4-1-2.4-1.5-4-1.2-1 .2-1.1-.4-1.4-1.2C5.6 18.5 4.3 18.3 4 17.5c1.4-.5 2.6-1.7 3-3.2l-2-.8c-.4-.2-.5-.8 0-1L7 11V8c0-2.8 2-5 5-5z" />
    </svg>
  ),
}
