import { useState, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Minus, Plus, ShoppingBag, Tag, Trash, Truck, X, Lock } from 'lucide-react'
import BottleArt from '../components/BottleArt'
import { PageHeader } from '../components/ui'
import { useCart } from '../context/CartContext'
import { coupons, STORE } from '../data/content'
import { formatPrice, usePageMeta } from '../lib/utils'

export function OrderSummary({ children }: { children?: ReactNode }) {
  const { subtotal, discount, shipping, total, coupon } = useCart()
  const vat = total - total / (1 + STORE.vat)
  return (
    <div className="card space-y-3 p-6">
      <h2 className="mb-2 text-xl font-bold text-wine">ملخص الطلب</h2>
      <Row label="المجموع الفرعي" value={formatPrice(subtotal)} />
      {discount > 0 && <Row label={`الخصم (${coupon})`} value={`− ${formatPrice(discount)}`} className="text-green-700" />}
      <Row label="الشحن" value={shipping === 0 ? 'مجاني' : formatPrice(shipping)} />
      <div className="flex items-center justify-between border-t border-sand pt-3 text-lg font-bold">
        <span>الإجمالي</span>
        <span className="text-wine">{formatPrice(total)}</span>
      </div>
      <p className="text-xs text-muted">يشمل ضريبة القيمة المضافة ({formatPrice(vat)})</p>
      {children}
    </div>
  )
}

function Row({ label, value, className }: { label: string; value: string; className?: string }) {
  return (
    <div className={`flex items-center justify-between text-sm ${className ?? ''}`}>
      <span className="text-muted">{label}</span>
      <span className="font-bold">{value}</span>
    </div>
  )
}

export default function Cart() {
  usePageMeta('سلة الشراء')
  const { lines, setQty, remove, subtotal, discount, coupon, applyCoupon, removeCoupon } = useCart()
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const remaining = STORE.freeShippingFrom - (subtotal - discount)

  if (lines.length === 0)
    return (
      <>
        <PageHeader title="سلة الشراء" />
        <div className="container-x flex flex-col items-center py-20 text-center">
          <span className="flex size-24 items-center justify-center rounded-full bg-sand text-wine">
            <ShoppingBag className="size-11" />
          </span>
          <h2 className="mt-6 text-2xl font-bold">سلتك فارغة</h2>
          <p className="mt-2 text-muted">ابدأ رحلتك العطرية واكتشف تشكيلتنا الفاخرة</p>
          <Link to="/products" className="btn-primary mt-6">
            تسوّق الآن <ArrowLeft className="size-4" />
          </Link>
        </div>
      </>
    )

  return (
    <>
      <PageHeader title="سلة الشراء" subtitle={`لديك ${lines.reduce((s, l) => s + l.qty, 0)} منتجات في السلة`} />
      <div className="container-x grid gap-8 py-10 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <div className="card p-4">
            {remaining > 0 ? (
              <p className="flex items-center gap-2 text-sm">
                <Truck className="size-5 text-gold-dark" /> أضف منتجات بقيمة <b className="text-wine">{formatPrice(remaining)}</b> لتحصل على
                شحن مجاني
              </p>
            ) : (
              <p className="flex items-center gap-2 text-sm font-bold text-green-700">
                <Truck className="size-5" /> مبروك! طلبك مؤهل للشحن المجاني
              </p>
            )}
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-sand">
              <div
                className="h-full rounded-full bg-gold transition-all"
                style={{ width: `${Math.min(100, ((subtotal - discount) / STORE.freeShippingFrom) * 100)}%` }}
              />
            </div>
          </div>

          {lines.map((l) => (
            <div key={l.productId + l.size} className="card flex gap-4 p-4">
              <Link to={`/products/${l.productId}`} className="shrink-0 overflow-hidden rounded-xl">
                <BottleArt art={l.product.art} showLabel={false} className="size-24 sm:size-28" />
              </Link>
              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link to={`/products/${l.productId}`} className="font-display text-lg font-bold hover:text-wine">
                      {l.product.name}
                    </Link>
                    <p className="text-sm text-muted">الحجم: {l.size}</p>
                  </div>
                  <button onClick={() => remove(l.productId, l.size)} className="rounded-full p-2 text-muted hover:bg-sand hover:text-wine" aria-label="حذف">
                    <Trash className="size-4" />
                  </button>
                </div>
                <div className="mt-auto flex items-center justify-between pt-3">
                  <div className="flex items-center rounded-full border border-sand bg-white">
                    <button onClick={() => setQty(l.productId, l.size, l.qty + 1)} className="p-2.5 hover:text-wine" aria-label="زيادة">
                      <Plus className="size-3.5" />
                    </button>
                    <span className="w-7 text-center text-sm font-bold">{l.qty}</span>
                    <button onClick={() => setQty(l.productId, l.size, l.qty - 1)} className="p-2.5 hover:text-wine" aria-label="تقليل">
                      <Minus className="size-3.5" />
                    </button>
                  </div>
                  <span className="font-bold text-wine">{formatPrice(l.price * l.qty)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-4 lg:sticky lg:top-24 lg:self-start">
          <div className="card p-5">
            <p className="label flex items-center gap-2">
              <Tag className="size-4 text-gold-dark" /> كود الخصم
            </p>
            {coupon ? (
              <div className="flex items-center justify-between rounded-xl bg-green-50 p-3 text-sm">
                <span>
                  <b>{coupon}</b> — {coupons[coupon].label}
                </span>
                <button onClick={removeCoupon} aria-label="إزالة الكود" className="text-muted hover:text-wine">
                  <X className="size-4" />
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  if (applyCoupon(code)) {
                    setError('')
                    setCode('')
                  } else setError('الكود غير صالح، جرّب ABAQ10')
                }}
                className="flex gap-2"
              >
                <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="مثال: ABAQ10" className="input" dir="ltr" />
                <button className="btn-outline px-5">تطبيق</button>
              </form>
            )}
            {error && <p className="mt-2 text-xs text-red-700">{error}</p>}
          </div>

          <OrderSummary>
            <Link to="/checkout" className="btn-primary mt-2 w-full py-3.5">
              <Lock className="size-4" /> إتمام الشراء
            </Link>
            <Link to="/products" className="block text-center text-sm text-muted hover:text-wine">
              متابعة التسوّق
            </Link>
          </OrderSummary>
        </div>
      </div>
    </>
  )
}
