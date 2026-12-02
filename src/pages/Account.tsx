import { Link, Navigate } from 'react-router-dom'
import { Award, LogOut, Package, User, Mail, Phone, Calendar } from 'lucide-react'
import { PageHeader } from '../components/ui'
import { useAuth } from '../context/AuthContext'
import { formatPrice, usePageMeta } from '../lib/utils'

export default function Account() {
  usePageMeta('حسابي')
  const { user, orders, points, logout } = useAuth()
  if (!user) return <Navigate to="/login?next=/account" replace />

  const tier = points >= 500 ? 'ذهبي' : points >= 150 ? 'فضي' : 'برونزي'
  const nextTier = points >= 500 ? null : points >= 150 ? 500 : 150

  return (
    <>
      <PageHeader title={`أهلاً، ${user.name.split(' ')[0]}`} crumb="حسابي" subtitle="إدارة حسابك وطلباتك ونقاط الولاء" />
      <div className="container-x grid gap-8 py-10 lg:grid-cols-3">
        <aside className="space-y-6">
          <div className="card p-6">
            <div className="flex items-center gap-4">
              <span className="flex size-14 items-center justify-center rounded-full bg-wine font-display text-2xl text-cream">
                {user.name[0]}
              </span>
              <div>
                <p className="text-lg font-bold">{user.name}</p>
                <p className="text-sm text-gold-dark">عضو {tier}</p>
              </div>
            </div>
            <ul className="mt-6 space-y-3 text-sm">
              <li className="flex items-center gap-2"><Mail className="size-4 text-muted" /> {user.email}</li>
              <li className="flex items-center gap-2"><Phone className="size-4 text-muted" /> <span dir="ltr">{user.phone}</span></li>
              <li className="flex items-center gap-2">
                <Calendar className="size-4 text-muted" /> عضو منذ {new Date(user.createdAt).toLocaleDateString('ar-SA-u-nu-latn', { month: 'long', year: 'numeric' })}
              </li>
            </ul>
            <button onClick={logout} className="btn-outline mt-6 w-full">
              <LogOut className="size-4" /> تسجيل الخروج
            </button>
          </div>

          <div className="pattern-bg rounded-2xl bg-wine p-6 text-cream">
            <p className="flex items-center gap-2 text-sm text-gold-light"><Award className="size-5" /> نقاط الولاء</p>
            <p className="mt-2 font-display text-5xl font-bold">{points}</p>
            <p className="mt-1 text-sm text-cream/70">تعادل {Math.floor(points / 100) * 10} ر.س خصماً</p>
            {nextTier && (
              <>
                <div className="mt-4 h-2 overflow-hidden rounded-full bg-cream/20">
                  <div className="h-full rounded-full bg-gold" style={{ width: `${(points / nextTier) * 100}%` }} />
                </div>
                <p className="mt-2 text-xs text-cream/70">{nextTier - points} نقطة للمستوى التالي</p>
              </>
            )}
          </div>
        </aside>

        <section className="lg:col-span-2">
          <h2 className="mb-5 flex items-center gap-2 text-2xl font-bold text-wine">
            <Package className="size-6" /> طلباتي ({orders.length})
          </h2>
          {orders.length === 0 ? (
            <div className="card flex flex-col items-center gap-4 p-12 text-center">
              <User className="size-10 text-gold" />
              <p className="text-lg font-bold">لا توجد طلبات بعد</p>
              <Link to="/products" className="btn-primary">ابدأ التسوّق</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((o) => (
                <Link key={o.id} to={`/order/${o.id}`} className="card block p-5 transition hover:border-gold">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono font-bold" dir="ltr">{o.id}</span>
                    <span className="rounded-full bg-gold/20 px-3 py-1 text-xs font-bold text-wine">{o.status}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {new Date(o.date).toLocaleDateString('ar-SA-u-nu-latn', { dateStyle: 'medium' })} · {o.lines.length} منتجات · {o.payment}
                  </p>
                  <p className="mt-1 line-clamp-1 text-sm">{o.lines.map((l) => l.name).join('، ')}</p>
                  <div className="mt-3 flex justify-between border-t border-sand pt-3 text-sm">
                    <span className="text-gold-dark">+{o.points} نقطة</span>
                    <span className="font-bold text-wine">{formatPrice(o.total)}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
