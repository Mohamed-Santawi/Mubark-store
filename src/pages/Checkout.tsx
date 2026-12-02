import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { CreditCard, Lock, ShieldCheck, Smartphone, Wallet, Banknote, LoaderCircle, Check } from 'lucide-react'
import { PageHeader } from '../components/ui'
import { OrderSummary } from './Cart'
import { useCart } from '../context/CartContext'
import { useAuth, type Order } from '../context/AuthContext'
import { cities } from '../data/content'
import { cn, usePageMeta } from '../lib/utils'

const methods = [
  { id: 'mada', label: 'مدى', icon: CreditCard, hint: 'بطاقة مدى البنكية' },
  { id: 'card', label: 'فيزا / ماستركارد', icon: CreditCard, hint: 'بطاقة ائتمانية' },
  { id: 'apple', label: 'Apple Pay', icon: Smartphone, hint: 'ادفع بلمسة' },
  { id: 'tabby', label: 'تابي', icon: Wallet, hint: 'قسّمها على 4 دفعات بدون فوائد' },
  { id: 'cod', label: 'الدفع عند الاستلام', icon: Banknote, hint: 'رسوم إضافية 0 ر.س' },
] as const
type MethodId = (typeof methods)[number]['id']

const formatCard = (v: string) =>
  v
    .replace(/\D/g, '')
    .slice(0, 16)
    .replace(/(.{4})/g, '$1 ')
    .trim()
const formatExpiry = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

export default function Checkout() {
  usePageMeta('إتمام الشراء')
  const cart = useCart()
  const { user, addOrder } = useAuth()
  const navigate = useNavigate()
  const [method, setMethod] = useState<MethodId>('mada')
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({
    name: user?.name ?? '',
    phone: user?.phone ?? '',
    city: 'الرياض',
    address: '',
    card: '',
    expiry: '',
    cvv: '',
    holder: '',
  })
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const needsCard = method === 'mada' || method === 'card'

  if (cart.lines.length === 0 && !processing) return <Navigate to="/cart" replace />

  function submit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (!/^05\d{8}$/.test(form.phone.replace(/\s/g, ''))) return setError('رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام')
    if (needsCard) {
      if (form.card.replace(/\s/g, '').length !== 16) return setError('رقم البطاقة يجب أن يتكون من 16 رقماً')
      if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(form.expiry)) return setError('تاريخ الانتهاء غير صحيح (MM/YY)')
      if (!/^\d{3}$/.test(form.cvv)) return setError('رمز CVV يتكون من 3 أرقام')
    }

    // محاكاة الدفع الإلكتروني: نرسل الطلب لبوابة الدفع (وهمياً) وننتظر الموافقة
    setProcessing(true)
    setTimeout(() => {
      const order: Order = {
        id: `ABQ-${Date.now().toString().slice(-6)}`,
        date: new Date().toISOString(),
        email: user?.email ?? null,
        customer: { name: form.name, phone: form.phone, city: form.city, address: form.address },
        lines: cart.lines.map((l) => ({ productId: l.productId, name: l.product.name, size: l.size, qty: l.qty, price: l.price })),
        subtotal: cart.subtotal,
        discount: cart.discount,
        shipping: cart.shipping,
        total: cart.total,
        payment: methods.find((m) => m.id === method)!.label,
        status: 'قيد التجهيز',
        points: Math.floor(cart.total / 10),
      }
      addOrder(order)
      cart.clear()
      navigate(`/order/${order.id}`, { replace: true, state: order })
    }, 2200)
  }

  return (
    <>
      <PageHeader title="إتمام الشراء" subtitle="خطوة أخيرة وتصلك عطورك" />
      <form onSubmit={submit} className="container-x grid gap-8 py-10 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          {!user && (
            <div className="card flex flex-wrap items-center justify-between gap-3 p-4 text-sm">
              <span>لديك حساب؟ سجّل دخولك لتجمع نقاط الولاء وتتابع طلباتك.</span>
              <Link to="/login?next=/checkout" className="font-bold text-wine underline">
                تسجيل الدخول
              </Link>
            </div>
          )}

          <section className="card p-6">
            <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-wine">
              <span className="flex size-7 items-center justify-center rounded-full bg-wine text-sm text-cream">1</span>
              بيانات الشحن
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="name">الاسم الكامل</label>
                <input id="name" required value={form.name} onChange={set('name')} className="input" />
              </div>
              <div>
                <label className="label" htmlFor="phone">رقم الجوال</label>
                <input id="phone" required value={form.phone} onChange={set('phone')} placeholder="05xxxxxxxx" className="input" dir="ltr" inputMode="tel" />
              </div>
              <div>
                <label className="label" htmlFor="city">المدينة</label>
                <select id="city" value={form.city} onChange={set('city')} className="input">
                  {cities.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="address">العنوان (الحي والشارع)</label>
                <input id="address" required value={form.address} onChange={set('address')} className="input" />
              </div>
            </div>
          </section>

          <section className="card p-6">
            <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-wine">
              <span className="flex size-7 items-center justify-center rounded-full bg-wine text-sm text-cream">2</span>
              طريقة الدفع
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {methods.map((m) => (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => setMethod(m.id)}
                  className={cn(
                    'flex items-center gap-3 rounded-xl border-2 p-4 text-right transition',
                    method === m.id ? 'border-wine bg-wine/5' : 'border-sand bg-white hover:border-gold',
                  )}
                >
                  <m.icon className={cn('size-6', method === m.id ? 'text-wine' : 'text-muted')} />
                  <span className="flex-1">
                    <span className="block font-bold">{m.label}</span>
                    <span className="text-xs text-muted">{m.hint}</span>
                  </span>
                  {method === m.id && <Check className="size-5 text-wine" />}
                </button>
              ))}
            </div>

            {needsCard && (
              <div className="mt-5 grid gap-4 rounded-2xl bg-sand/50 p-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="label" htmlFor="card">رقم البطاقة</label>
                  <input
                    id="card"
                    value={form.card}
                    onChange={(e) => setForm((f) => ({ ...f, card: formatCard(e.target.value) }))}
                    placeholder="0000 0000 0000 0000"
                    className="input font-mono tracking-wider"
                    dir="ltr"
                    inputMode="numeric"
                    autoComplete="off"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="expiry">تاريخ الانتهاء</label>
                  <input
                    id="expiry"
                    value={form.expiry}
                    onChange={(e) => setForm((f) => ({ ...f, expiry: formatExpiry(e.target.value) }))}
                    placeholder="MM/YY"
                    className="input font-mono"
                    dir="ltr"
                    inputMode="numeric"
                  />
                </div>
                <div>
                  <label className="label" htmlFor="cvv">CVV</label>
                  <input
                    id="cvv"
                    type="password"
                    value={form.cvv}
                    onChange={(e) => setForm((f) => ({ ...f, cvv: e.target.value.replace(/\D/g, '').slice(0, 3) }))}
                    placeholder="•••"
                    className="input font-mono"
                    dir="ltr"
                    inputMode="numeric"
                  />
                </div>
                <p className="flex items-center gap-2 text-xs text-muted sm:col-span-2">
                  <ShieldCheck className="size-4 text-green-700" />
                  بيئة تجريبية: لا تُرسَل بيانات البطاقة لأي جهة ولا تُحفَظ إطلاقاً (محاكاة لبوابة دفع PCI-DSS).
                </p>
              </div>
            )}
            {method === 'tabby' && (
              <p className="mt-4 rounded-xl bg-sand/60 p-4 text-sm">
                ستُقسَّم قيمة طلبك على <b>4 دفعات شهرية</b> متساوية بدون فوائد أو رسوم: {Math.ceil(cart.total / 4)} ر.س شهرياً.
              </p>
            )}
            {method === 'apple' && (
              <p className="mt-4 rounded-xl bg-sand/60 p-4 text-sm">سيتم تأكيد الدفع عبر Face ID أو Touch ID من جهازك.</p>
            )}
          </section>
          {error && <p className="rounded-xl bg-red-50 p-4 text-sm font-bold text-red-700">{error}</p>}
        </div>

        <div className="lg:sticky lg:top-24 lg:self-start">
          <OrderSummary>
            <div className="max-h-48 space-y-2 overflow-y-auto border-t border-sand pt-3">
              {cart.lines.map((l) => (
                <div key={l.productId + l.size} className="flex justify-between text-xs">
                  <span>
                    {l.product.name} ({l.size}) × {l.qty}
                  </span>
                  <span className="font-bold">{l.price * l.qty} ر.س</span>
                </div>
              ))}
            </div>
            <button disabled={processing} className="btn-primary mt-2 w-full py-3.5">
              {processing ? (
                <>
                  <LoaderCircle className="size-5 animate-spin" /> جارِ معالجة الدفع...
                </>
              ) : (
                <>
                  <Lock className="size-4" /> ادفع {cart.total} ر.س
                </>
              )}
            </button>
            <p className="flex items-center justify-center gap-1.5 text-xs text-muted">
              <Lock className="size-3" /> اتصال مشفّر SSL 256-bit
            </p>
          </OrderSummary>
        </div>
      </form>
    </>
  )
}
