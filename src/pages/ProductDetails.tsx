import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { Minus, Plus, ShoppingBag, Truck, ShieldCheck, RotateCcw, Sparkles, Zap } from 'lucide-react'
import BottleArt from '../components/BottleArt'
import ProductCard from '../components/ProductCard'
import { Meter, SectionTitle, Stars } from '../components/ui'
import { categoryName, familyNames, getProduct, recommend } from '../data/products'
import { reviews } from '../data/content'
import { cn, formatPrice, usePageMeta } from '../lib/utils'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'
import NotFound from './NotFound'

export default function ProductDetails() {
  const { id = '' } = useParams()
  const product = getProduct(id)
  usePageMeta(product?.name ?? 'منتج غير موجود', product?.short)

  if (!product) return <NotFound />
  return <Details key={product.id} id={product.id} />
}

function Details({ id }: { id: string }) {
  const product = getProduct(id)!
  const { add } = useCart()
  const toast = useToast()
  const navigate = useNavigate()
  const [size, setSize] = useState(product.sizes[product.sizes.length - 1].label)
  const [qty, setQty] = useState(1)
  const price = product.sizes.find((s) => s.label === size)!.price
  const related = recommend(product)
  const plain = (s: string) => s.replace(/[ً-ْ]/g, '')
  const productReviews = reviews.filter((r) => plain(r.product) === plain(product.name))

  const addToCart = () => {
    add(product.id, size, qty)
    toast(`أُضيف «${product.name}» (${size}) إلى السلة`)
  }

  return (
    <>
      <div className="container-x py-8">
        <nav className="mb-6 text-sm text-muted">
          <Link to="/" className="hover:text-wine">الرئيسية</Link>
          <span className="mx-2">/</span>
          <Link to={`/products?cat=${product.category}`} className="hover:text-wine">
            {categoryName(product.category)}
          </Link>
          <span className="mx-2">/</span>
          <span className="text-ink">{product.name}</span>
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-3xl border border-sand lg:sticky lg:top-24 lg:self-start">
            <BottleArt art={product.art} className="w-full" />
            {product.bestseller && (
              <span className="absolute top-4 right-4 rounded-full bg-wine px-4 py-1.5 text-sm font-bold text-cream">
                الأكثر مبيعاً
              </span>
            )}
          </div>

          <div>
            <span className="text-sm font-bold text-gold-dark">
              {categoryName(product.category)} · {familyNames[product.family]}
            </span>
            <h1 className="mt-2 text-4xl font-bold text-wine">{product.name}</h1>
            <p className="mt-1 text-sm tracking-widest text-muted">{product.nameEn}</p>
            <div className="mt-3 flex items-center gap-2 text-sm">
              <Stars value={product.rating} />
              <span className="font-bold">{product.rating.toFixed(1)}</span>
              <span className="text-muted">({product.reviews} تقييم)</span>
            </div>

            <div className="mt-6 flex items-end gap-3">
              <span className="font-display text-4xl font-bold text-wine">{formatPrice(price)}</span>
              {product.oldPrice && <span className="mb-1 text-lg text-muted line-through">{formatPrice(product.oldPrice)}</span>}
            </div>
            <p className="mt-1 text-xs text-muted">السعر شامل ضريبة القيمة المضافة 15%</p>

            <p className="mt-6 leading-8 text-ink/85">{product.description}</p>

            <div className="mt-8">
              <p className="label">الحجم</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s.label}
                    onClick={() => setSize(s.label)}
                    className={cn(
                      'rounded-xl border-2 px-5 py-3 text-sm transition',
                      size === s.label ? 'border-wine bg-wine/5 font-bold text-wine' : 'border-sand bg-white hover:border-gold',
                    )}
                  >
                    {s.label}
                    <span className="block text-xs text-muted">{formatPrice(s.price)}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div className="flex items-center rounded-full border border-sand bg-white">
                <button onClick={() => setQty((q) => Math.min(q + 1, 10))} className="p-3.5 hover:text-wine" aria-label="زيادة الكمية">
                  <Plus className="size-4" />
                </button>
                <span className="w-8 text-center font-bold">{qty}</span>
                <button onClick={() => setQty((q) => Math.max(q - 1, 1))} className="p-3.5 hover:text-wine" aria-label="تقليل الكمية">
                  <Minus className="size-4" />
                </button>
              </div>
              <button onClick={addToCart} className="btn-primary flex-1 py-3.5">
                <ShoppingBag className="size-5" /> أضف إلى السلة
              </button>
              <button
                onClick={() => {
                  addToCart()
                  navigate('/checkout')
                }}
                className="btn-gold w-full py-3.5 sm:w-auto"
              >
                <Zap className="size-4" /> اشترِ الآن
              </button>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3 text-center text-xs">
              {[
                [Truck, 'توصيل 1-4 أيام'],
                [ShieldCheck, 'منتج أصلي مضمون'],
                [RotateCcw, 'إرجاع خلال 14 يوماً'],
              ].map(([Icon, t]) => {
                const I = Icon as typeof Truck
                return (
                  <div key={t as string} className="rounded-xl bg-sand/60 p-3">
                    <I className="mx-auto mb-1.5 size-5 text-wine" />
                    {t as string}
                  </div>
                )
              })}
            </div>

            <div className="card mt-8 p-6">
              <h2 className="mb-5 flex items-center gap-2 text-xl font-bold text-wine">
                <Sparkles className="size-5 text-gold" /> الهرم العطري
              </h2>
              <div className="space-y-4">
                {(
                  [
                    ['المقدمة', product.notes.top, 'أول ما تشمّه — يدوم 15 دقيقة'],
                    ['القلب', product.notes.heart, 'روح العطر — يظهر بعد 30 دقيقة'],
                    ['القاعدة', product.notes.base, 'الأثر الباقي — يدوم لساعات'],
                  ] as const
                ).map(([label, notes, hint]) => (
                  <div key={label} className="flex items-start gap-4">
                    <span className="w-16 shrink-0 font-display font-bold text-gold-dark">{label}</span>
                    <div>
                      <div className="flex flex-wrap gap-1.5">
                        {notes.map((n) => (
                          <span key={n} className="rounded-full bg-sand px-3 py-1 text-sm">
                            {n}
                          </span>
                        ))}
                      </div>
                      <p className="mt-1 text-xs text-muted">{hint}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid gap-4 border-t border-sand pt-5 sm:grid-cols-2">
                <Meter label="الثبات" value={product.longevity} />
                <Meter label="الفوحان" value={product.sillage} />
              </div>
            </div>

            {productReviews.length > 0 && (
              <div className="mt-8">
                <h2 className="mb-4 text-xl font-bold text-wine">تقييمات العملاء</h2>
                {productReviews.map((r) => (
                  <div key={r.name} className="card mb-3 p-5">
                    <div className="flex items-center justify-between">
                      <p className="font-bold">{r.name}</p>
                      <Stars value={r.rating} size="size-3.5" />
                    </div>
                    <p className="mt-2 text-sm leading-7 text-ink/85">{r.text}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="container-x pt-16">
        <SectionTitle
          eyebrow="نظام التوصيات"
          title="قد يعجبك أيضاً"
          subtitle="ترشيحات مختارة بناءً على العائلة العطرية والمكوّنات المشتركة"
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </>
  )
}
