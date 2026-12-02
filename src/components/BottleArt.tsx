import { useId, type ReactNode } from 'react'
import type { Product } from '../data/products'

interface Props {
  art: Product['art']
  className?: string
  showLabel?: boolean
  plain?: boolean
}

/** رسم توضيحي (SVG) لقارورة العطر — يُولَّد لكل منتج حسب الشكل واللون */
export default function BottleArt({ art, className, showLabel = true, plain = false }: Props) {
  const uid = useId().replace(/:/g, '')
  const liq = `liq-${uid}`
  const glass = `glass-${uid}`
  const clip = `clip-${uid}`
  const { shape, liquid, cap, bg } = art

  const label = (x: number, y: number, w = 52, h = 28) =>
    showLabel && (
      <g>
        <rect x={x} y={y} width={w} height={h} rx={3} fill="#FAF6EF" opacity={0.92} />
        <rect x={x + 3} y={y + 3} width={w - 6} height={h - 6} rx={2} fill="none" stroke={cap} strokeWidth={0.8} />
        <text
          x={x + w / 2}
          y={y + h / 2 + 5}
          textAnchor="middle"
          fontFamily="Reem Kufi, sans-serif"
          fontSize={13}
          fill="#5B1A2B"
        >
          عَبَق
        </text>
      </g>
    )

  const highlight = (x: number, y: number, h: number) => (
    <rect x={x} y={y} width={6} height={h} rx={3} fill="#fff" opacity={0.45} />
  )

  let body: ReactNode
  switch (shape) {
    case 'classic':
      body = (
        <>
          <rect x={80} y={38} width={40} height={40} rx={6} fill={cap} />
          <rect x={80} y={38} width={8} height={40} rx={3} fill="#fff" opacity={0.25} />
          <rect x={87} y={76} width={26} height={13} fill={cap} opacity={0.85} />
          <rect x={52} y={88} width={96} height={122} rx={16} fill={`url(#${glass})`} stroke="#ffffff" strokeOpacity={0.7} strokeWidth={2} />
          <rect x={60} y={108} width={80} height={94} rx={10} fill={`url(#${liq})`} />
          {highlight(64, 98, 96)}
          {label(74, 140)}
        </>
      )
      break
    case 'round':
      body = (
        <>
          <circle cx={100} cy={58} r={18} fill={cap} />
          <circle cx={94} cy={52} r={5} fill="#fff" opacity={0.3} />
          <rect x={90} y={72} width={20} height={16} fill={cap} opacity={0.85} />
          <defs>
            <clipPath id={clip}>
              <circle cx={100} cy={150} r={54} />
            </clipPath>
          </defs>
          <circle cx={100} cy={150} r={62} fill={`url(#${glass})`} stroke="#ffffff" strokeOpacity={0.7} strokeWidth={2} />
          <rect x={40} y={116} width={120} height={100} fill={`url(#${liq})`} clipPath={`url(#${clip})`} />
          <path d="M60 128 A50 50 0 0 1 84 98" stroke="#fff" strokeOpacity={0.55} strokeWidth={6} fill="none" strokeLinecap="round" />
          {label(74, 150)}
        </>
      )
      break
    case 'tall':
      body = (
        <>
          <rect x={84} y={22} width={32} height={44} rx={4} fill={cap} />
          <rect x={84} y={22} width={7} height={44} rx={3} fill="#fff" opacity={0.25} />
          <rect x={90} y={64} width={20} height={10} fill={cap} opacity={0.85} />
          <rect x={64} y={72} width={72} height={138} rx={10} fill={`url(#${glass})`} stroke="#ffffff" strokeOpacity={0.7} strokeWidth={2} />
          <rect x={71} y={92} width={58} height={111} rx={6} fill={`url(#${liq})`} />
          {highlight(75, 82, 118)}
          {label(76, 140, 48, 28)}
        </>
      )
      break
    case 'oud':
      body = (
        <>
          <path d="M100 18 C109 32 113 44 113 58 L87 58 C87 44 91 32 100 18Z" fill={cap} />
          <path d="M100 26 C96 36 94 44 94 54" stroke="#fff" strokeOpacity={0.35} strokeWidth={3} fill="none" />
          <rect x={91} y={58} width={18} height={8} rx={2} fill={cap} opacity={0.85} />
          <rect x={94} y={66} width={12} height={34} fill={`url(#${glass})`} stroke="#ffffff" strokeOpacity={0.7} strokeWidth={1.5} />
          <defs>
            <clipPath id={clip}>
              <path d="M100 100 C140 112 146 160 132 196 Q128 210 100 210 Q72 210 68 196 C54 160 60 112 100 100Z" />
            </clipPath>
          </defs>
          <path
            d="M100 100 C140 112 146 160 132 196 Q128 210 100 210 Q72 210 68 196 C54 160 60 112 100 100Z"
            fill={`url(#${glass})`}
            stroke="#ffffff"
            strokeOpacity={0.7}
            strokeWidth={2}
          />
          <rect x={50} y={132} width={100} height={84} fill={`url(#${liq})`} clipPath={`url(#${clip})`} />
          <rect x={89} y={96} width={22} height={7} rx={2} fill={cap} />
          <path d="M78 128 C74 146 74 166 80 186" stroke="#fff" strokeOpacity={0.5} strokeWidth={5} fill="none" strokeLinecap="round" />
          <path d="M100 150 l8 10 -8 10 -8 -10z" fill={cap} opacity={0.9} />
        </>
      )
      break
    case 'burner':
      body = (
        <>
          <g stroke="#7A6A60" strokeOpacity={0.45} strokeWidth={3} fill="none" strokeLinecap="round">
            <path d="M92 78 C84 64 100 56 92 42 C86 32 96 26 94 18" />
            <path d="M108 78 C116 66 102 56 110 44 C116 34 106 28 110 20" />
          </g>
          <circle cx={88} cy={84} r={5} fill="#E07B39" />
          <circle cx={100} cy={82} r={6} fill="#F0A04B" />
          <circle cx={112} cy={84} r={5} fill="#E07B39" />
          <rect x={56} y={86} width={88} height={8} rx={3} fill={cap} />
          <path d="M60 94 L140 94 L128 122 L72 122Z" fill={liquid} />
          <path d="M72 122 L128 122 L114 168 L86 168Z" fill={liquid} opacity={0.92} />
          <rect x={80} y={120} width={40} height={5} fill={cap} />
          <rect x={84} y={166} width={32} height={6} fill={cap} />
          <path d="M72 172 L128 172 L142 208 L58 208Z" fill={liquid} />
          <rect x={56} y={204} width={88} height={7} rx={2} fill={cap} />
          {[78, 100, 122].map((x) => (
            <path key={x} d={`M${x} 182 l6 8 -6 8 -6 -8z`} fill={cap} opacity={0.9} />
          ))}
          <path d="M66 98 L74 118" stroke="#fff" strokeOpacity={0.35} strokeWidth={4} strokeLinecap="round" />
        </>
      )
      break
    case 'gift':
      body = (
        <>
          <path d="M100 90 C86 62 58 62 66 82 C70 92 88 92 100 90Z" fill={cap} />
          <path d="M100 90 C114 62 142 62 134 82 C130 92 112 92 100 90Z" fill={cap} />
          <path d="M100 90 C90 72 76 70 74 80" stroke="#fff" strokeOpacity={0.35} strokeWidth={2} fill="none" />
          <rect x={40} y={110} width={120} height={100} rx={6} fill={liquid} />
          <rect x={40} y={110} width={120} height={100} rx={6} fill={`url(#${glass})`} opacity={0.35} />
          <rect x={34} y={92} width={132} height={26} rx={5} fill={liquid} />
          <rect x={34} y={92} width={132} height={26} rx={5} fill="#000" opacity={0.15} />
          <rect x={92} y={92} width={16} height={118} fill={cap} />
          <rect x={40} y={152} width={120} height={12} fill={cap} opacity={0.9} />
          <circle cx={100} cy={91} r={8} fill={cap} />
          <circle cx={97} cy={88} r={2.5} fill="#fff" opacity={0.5} />
          {showLabel && (
            <g transform="rotate(-8 132 186)">
              <rect x={116} y={176} width={34} height={20} rx={3} fill="#FAF6EF" />
              <text x={133} y={190} textAnchor="middle" fontFamily="Reem Kufi, sans-serif" fontSize={10} fill="#5B1A2B">
                عَبَق
              </text>
            </g>
          )}
        </>
      )
      break
  }

  return (
    <svg viewBox="0 0 200 240" className={className} role="img" aria-hidden="true">
      <defs>
        <linearGradient id={liq} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={liquid} stopOpacity={0.75} />
          <stop offset="1" stopColor={liquid} />
        </linearGradient>
        <linearGradient id={glass} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity={0.75} />
          <stop offset="1" stopColor="#ffffff" stopOpacity={0.25} />
        </linearGradient>
      </defs>
      {!plain && (
        <>
          <rect width={200} height={240} fill={bg} />
          <circle cx={100} cy={128} r={88} fill="#ffffff" opacity={0.35} />
          <circle cx={100} cy={128} r={96} fill="none" stroke="#C9A24B" strokeOpacity={0.25} strokeWidth={1} strokeDasharray="2 5" />
        </>
      )}
      <ellipse cx={100} cy={214} rx={62} ry={6} fill="#2B1D17" opacity={0.13} />
      {body}
    </svg>
  )
}
