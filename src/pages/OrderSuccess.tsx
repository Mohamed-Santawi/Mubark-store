import { Link, useLocation, useParams } from 'react-router-dom'
import { CircleCheck, Package, Truck, House, Award } from 'lucide-react'
import { useAuth, type Order } from '../context/AuthContext'
import { formatPrice, usePageMeta } from '../lib/utils'
import NotFound from './NotFound'

const steps = [
  { icon: CircleCheck, label: 'تم استلام الطلب' },
  { icon: Package, label: 'قيد التجهيز' },
  { icon: Truck, label: 'تم الشحن' },
  { icon: House, label: 'تم التوصيل' },
]

export default function OrderSuccess() {
  usePageMeta('تم تأكيد طلبك')
  const { id } = useParams()
  const { state } = useLocation()
  const { allOrders, user } = useAuth()
  const order = (state as Order | null) ?? allOrders.find((o) => o.id === id)
  if (!order) return <NotFound />

  return (
    <div className="container-x max-w-3xl py-14">
      <div className="animate-fade-up flex flex-col items-center text-center">
        <span className="flex size-20 items-center justify-center rounded-full bg-green-100 text-green-700">
          <CircleCheck className="size-11" />
        </span>
        <h1 className="mt-6 text-3xl font-bold text-wine sm:text-4xl">شكراً لك، {order.customer.name.split(' ')[0]}!</h1>
        <p className="mt-3 text-muted">تم تأكيد طلبك ودفعه بنجاح. أرسلنا تفاصيل الطلب إلى جوالك {order.customer.phone}.</p>
        <p className="mt-4 rounded-full bg-sand px-5 py-2 font-mono font-bold" dir="ltr">
          {order.id}
        </p>
      </div>

      <div className="card mt-10 p-6">
        <div className="flex justify-between">
          {steps.map((s, i) => (
            <div key={s.label} className="flex flex-1 flex-col items-center gap-2 text-center">
              <span
                className={`flex size-11 items-center justify-center rounded-full ${i <= 1 ? 'bg-wine text-cream' : 'bg-sand text-muted'}`}
              >
                <s.icon className="size-5" />
              </span>
              <span className="text-xs font-medium">{s.label}</span>
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-muted">
          التوصيل المتوقع: {order.customer.city === 'الرياض' ? 'خلال 24 ساعة' : 'خلال 2-4 أيام عمل'} إلى {order.customer.city}
        </p>
      </div>

      <div className="card mt-6 p-6">
        <h2 className="mb-4 text-lg font-bold text-wine">تفاصيل الطلب</h2>
        {order.lines.map((l) => (
          <div key={l.productId + l.size} className="flex justify-between border-b border-sand py-2 text-sm last:border-0">
            <span>
              {l.name} ({l.size}) × {l.qty}
            </span>
            <span className="font-bold">{formatPrice(l.price * l.qty)}</span>
          </div>
        ))}
        <div className="mt-4 space-y-1.5 border-t border-sand pt-4 text-sm">
          {order.discount > 0 && (
            <p className="flex justify-between text-green-700">
              <span>الخصم</span> <span>− {formatPrice(order.discount)}</span>
            </p>
          )}
          <p className="flex justify-between">
            <span className="text-muted">الشحن</span> <span>{order.shipping ? formatPrice(order.shipping) : 'مجاني'}</span>
          </p>
          <p className="flex justify-between">
            <span className="text-muted">طريقة الدفع</span> <span>{order.payment}</span>
          </p>
          <p className="flex justify-between text-lg font-bold">
            <span>الإجمالي</span> <span className="text-wine">{formatPrice(order.total)}</span>
          </p>
        </div>
      </div>

      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-gold/15 p-5">
        <Award className="size-8 shrink-0 text-gold-dark" />
        <p className="text-sm">
          {user ? (
            <>
              ربحت <b>{order.points} نقطة ولاء</b> من هذا الطلب! تجدها في صفحة حسابك.
            </>
          ) : (
            <>
              كان بإمكانك ربح <b>{order.points} نقطة ولاء</b>؛{' '}
              <Link to="/register" className="font-bold text-wine underline">
                أنشئ حساباً
              </Link>{' '}
              لتجمع النقاط في طلباتك القادمة.
            </>
          )}
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/products" className="btn-primary">
          متابعة التسوّق
        </Link>
        {user && (
          <Link to="/account" className="btn-outline">
            طلباتي
          </Link>
        )}
      </div>
    </div>
  )
}
