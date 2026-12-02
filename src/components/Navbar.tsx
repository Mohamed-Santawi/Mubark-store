import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { Menu, Search, ShoppingBag, User, X, Truck } from 'lucide-react'
import { Logo } from './ui'
import BottleArt from './BottleArt'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { products, minPrice, categoryName } from '../data/products'
import { cn, formatPrice } from '../lib/utils'

export const navLinks = [
  { to: '/', label: 'الرئيسية' },
  { to: '/products', label: 'المتجر' },
  { to: '/about', label: 'من نحن' },
  { to: '/concepts', label: 'مفاهيمنا' },
  { to: '/faq', label: 'الأسئلة الشائعة' },
  { to: '/contact', label: 'تواصل معنا' },
]

export default function Navbar() {
  const { count } = useCart()
  const { user } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // نغلق القوائم عند الانتقال لصفحة أخرى
  const [lastPath, setLastPath] = useState(location.pathname)
  if (lastPath !== location.pathname) {
    setLastPath(location.pathname)
    setMenuOpen(false)
    setSearchOpen(false)
  }

  return (
    <>
      <div className="bg-wine-dark py-2 text-center text-xs text-cream/90 sm:text-sm">
        <Truck className="ml-1.5 inline size-4 text-gold" />
        شحن مجاني للطلبات فوق 300 ر.س — استخدم كود <b className="text-gold-light">ABAQ10</b> لخصم 10%
      </div>
      <header
        className={cn(
          'sticky top-0 z-40 border-b transition-all',
          scrolled ? 'border-sand bg-cream/95 shadow-sm backdrop-blur' : 'border-transparent bg-cream',
        )}
      >
        <div className="container-x flex h-18 items-center justify-between gap-4 py-3">
          <div className="flex items-center gap-2">
            <button
              className="rounded-full p-2 text-wine hover:bg-sand lg:hidden"
              onClick={() => setMenuOpen(true)}
              aria-label="فتح القائمة"
            >
              <Menu className="size-6" />
            </button>
            <Logo />
          </div>

          <nav className="hidden items-center gap-1 lg:flex">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-4 py-2 text-[15px] font-medium transition',
                    isActive ? 'bg-wine text-cream' : 'text-ink hover:bg-sand hover:text-wine',
                  )
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <button onClick={() => setSearchOpen(true)} className="rounded-full p-2.5 text-wine hover:bg-sand" aria-label="بحث">
              <Search className="size-5" />
            </button>
            <Link
              to={user ? '/account' : '/login'}
              className="flex items-center gap-2 rounded-full p-2.5 text-wine hover:bg-sand"
              aria-label="حسابي"
            >
              <User className="size-5" />
              {user && <span className="hidden text-sm font-bold sm:inline">{user.name.split(' ')[0]}</span>}
            </Link>
            <Link to="/cart" className="relative rounded-full p-2.5 text-wine hover:bg-sand" aria-label="سلة الشراء">
              <ShoppingBag className="size-5" />
              {count > 0 && (
                <span className="absolute -top-0.5 -left-0.5 flex size-5 items-center justify-center rounded-full bg-gold text-[11px] font-bold text-wine-dark">
                  {count}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* قائمة الجوال */}
      <div
        className={cn('fixed inset-0 z-50 bg-ink/50 transition-opacity lg:hidden', menuOpen ? 'opacity-100' : 'pointer-events-none opacity-0')}
        onClick={() => setMenuOpen(false)}
      />
      <aside
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex w-80 max-w-[85vw] flex-col bg-cream shadow-2xl transition-transform lg:hidden',
          menuOpen ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex items-center justify-between border-b border-sand p-4">
          <Logo />
          <button onClick={() => setMenuOpen(false)} className="rounded-full p-2 hover:bg-sand" aria-label="إغلاق القائمة">
            <X className="size-6" />
          </button>
        </div>
        <nav className="flex flex-col p-4">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === '/'}
              className={({ isActive }) =>
                cn('rounded-xl px-4 py-3 text-lg font-medium', isActive ? 'bg-wine text-cream' : 'hover:bg-sand')
              }
            >
              {l.label}
            </NavLink>
          ))}
          <div className="my-3 h-px bg-sand" />
          <NavLink to="/cart" className="rounded-xl px-4 py-3 text-lg hover:bg-sand">
            سلة الشراء ({count})
          </NavLink>
          <NavLink to={user ? '/account' : '/login'} className="rounded-xl px-4 py-3 text-lg hover:bg-sand">
            {user ? 'حسابي' : 'تسجيل الدخول'}
          </NavLink>
          <NavLink to="/dashboard" className="rounded-xl px-4 py-3 text-lg hover:bg-sand">
            لوحة التحكم
          </NavLink>
        </nav>
      </aside>

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  )
}

function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    inputRef.current?.focus()
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // البحث الفوري: في الاسم والوصف والمكونات العطرية
  const results = useMemo(() => searchProducts(q).slice(0, 6), [q])

  return (
    <div className="fixed inset-0 z-[60] bg-ink/60 backdrop-blur-sm" onClick={onClose}>
      <div className="animate-fade-up mx-auto mt-20 max-w-2xl px-4" onClick={(e) => e.stopPropagation()}>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            navigate(`/products?q=${encodeURIComponent(q)}`)
          }}
          className="flex items-center gap-3 rounded-2xl bg-cream p-3 shadow-2xl"
        >
          <Search className="mr-2 size-5 text-muted" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث عن عطر، مكوّن (عود، ورد، زعفران...)"
            className="flex-1 bg-transparent py-2 text-lg outline-none"
          />
          <button type="button" onClick={onClose} className="rounded-full p-2 hover:bg-sand" aria-label="إغلاق البحث">
            <X className="size-5" />
          </button>
        </form>
        {q.trim() && (
          <div className="mt-2 overflow-hidden rounded-2xl bg-cream shadow-2xl">
            {results.length === 0 ? (
              <p className="p-6 text-center text-muted">لا توجد نتائج لـ «{q}»</p>
            ) : (
              results.map((p) => (
                <Link
                  key={p.id}
                  to={`/products/${p.id}`}
                  className="flex items-center gap-4 border-b border-sand p-3 last:border-0 hover:bg-sand/60"
                >
                  <BottleArt art={p.art} showLabel={false} className="size-14 shrink-0 rounded-lg" />
                  <div className="flex-1">
                    <p className="font-bold">{p.name}</p>
                    <p className="text-xs text-muted">{categoryName(p.category)}</p>
                  </div>
                  <span className="text-sm font-bold text-wine">{formatPrice(minPrice(p))}</span>
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

const normalize = (s: string) =>
  s
    .replace(/[ًٌٍَُِّْ]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/ى/g, 'ي')
    .toLowerCase()

// eslint-disable-next-line react-refresh/only-export-components
export function searchProducts(q: string) {
  const term = normalize(q.trim())
  if (!term) return products
  return products.filter((p) =>
    normalize(
      [p.name, p.nameEn, p.short, categoryName(p.category), ...p.notes.top, ...p.notes.heart, ...p.notes.base].join(' '),
    ).includes(term),
  )
}
