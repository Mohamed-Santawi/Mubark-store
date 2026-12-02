import { useMemo, useState } from 'react'
import { BarChart3, Package, Users, Wallet, Receipt, TrendingUp, Info } from 'lucide-react'
import { PageHeader } from '../components/ui'
import BottleArt from '../components/BottleArt'
import { useAuth } from '../context/AuthContext'
import { categories, getProduct, products } from '../data/products'
import { formatPrice, usePageMeta } from '../lib/utils'

// بيانات تاريخية تجريبية (محاكاة) لعرض فكرة لوحة التحكم التحليلية
const months = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر']
const baseSales = [38200, 41500, 72400, 58300, 46100, 39800, 35200, 37900, 61800, 49600, 54300, 68900]
const baseOrders = 1284
const baseCustomers = 962
const baseByCategory: Record<string, number> = { men: 168400, women: 187200, oud: 142600, gifts: 105800 }
const baseUnits: Record<string, number> = {
  makhmaliya: 412, 'sultan-al-layl': 356, 'ward-taif': 331, 'discovery-set': 298, 'dahn-cambodi': 187, 'eid-gift-set': 164,
}

export default function Dashboard() {
  usePageMeta('لوحة التحكم التحليلية')
  const { allOrders } = useAuth()
  const [hover, setHover] = useState<number | null>(null)

  // دمج البيانات التجريبية مع الطلبات الحقيقية المسجّلة في المتصفح
  const stats = useMemo(() => {
    const liveRevenue = allOrders.reduce((s, o) => s + o.total, 0)
    const monthly = [...baseSales]
    const byCat = { ...baseByCategory }
    const units = { ...baseUnits }
    for (const o of allOrders) {
      monthly[new Date(o.date).getMonth()] += o.total
      for (const l of o.lines) {
        const p = getProduct(l.productId)
        if (p) byCat[p.category] += l.price * l.qty
        units[l.productId] = (units[l.productId] ?? 0) + l.qty
      }
    }
    const revenue = baseSales.reduce((a, b) => a + b, 0) + liveRevenue
    const orders = baseOrders + allOrders.length
    const top = Object.entries(units)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([id, n]) => ({ p: getProduct(id)!, n }))
      .filter((x) => x.p)
    return { revenue, orders, monthly, byCat, top, aov: revenue / orders, customers: baseCustomers + new Set(allOrders.map((o) => o.email ?? o.customer.phone)).size }
  }, [allOrders])

  const max = Math.max(...stats.monthly)
  const catMax = Math.max(...Object.values(stats.byCat))
  const best = stats.monthly.indexOf(max)
  // توقّع بسيط: متوسط آخر 3 أشهر مع نمو 8%
  const forecast = Math.round(((stats.monthly[9] + stats.monthly[10] + stats.monthly[11]) / 3) * 1.08)

  const kpis = [
    { icon: Wallet, label: 'إجمالي المبيعات 2026', value: formatPrice(stats.revenue), delta: '+18% عن 2025' },
    { icon: Receipt, label: 'عدد الطلبات', value: stats.orders.toLocaleString('en-US'), delta: `${allOrders.length} طلب من الموقع الآن` },
    { icon: TrendingUp, label: 'متوسط قيمة الطلب', value: formatPrice(stats.aov), delta: '+6% عن 2025' },
    { icon: Users, label: 'العملاء', value: stats.customers.toLocaleString('en-US'), delta: 'معدل تكرار الشراء 34%' },
  ]

  return (
    <>
      <PageHeader title="لوحة التحكم التحليلية" crumb="لوحة التحكم" subtitle="مؤشرات أداء المتجر وتحليلات المبيعات وتوقعات الأعمال" />
      <div className="container-x space-y-8 py-10">
        <p className="flex items-start gap-2 rounded-xl bg-gold/15 p-4 text-sm">
          <Info className="mt-0.5 size-4 shrink-0 text-gold-dark" />
          اللوحة تعرض بيانات تجريبية لعام 2026، وتُضاف إليها تلقائياً الطلبات الفعلية التي تتم عبر الموقع.
        </p>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {kpis.map((k) => (
            <div key={k.label} className="card p-5">
              <div className="flex items-center gap-2 text-sm text-muted">
                <k.icon className="size-4" /> {k.label}
              </div>
              <p className="mt-3 font-display text-2xl font-bold text-ink sm:text-3xl">{k.value}</p>
              <p className="mt-1 text-xs text-muted">{k.delta}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <section className="card p-6 lg:col-span-2">
            <h2 className="flex items-center gap-2 text-lg font-bold">
              <BarChart3 className="size-5 text-gold-dark" /> المبيعات الشهرية (ر.س)
            </h2>
            <p className="text-sm text-muted">
              أعلى شهر: {months[best]} — مواسم رمضان والعيد واليوم الوطني ترفع المبيعات
            </p>
            <div className="relative mt-6 h-64">
              {[0.25, 0.5, 0.75, 1].map((t) => (
                <div key={t} className="absolute inset-x-0 border-t border-sand" style={{ bottom: `${t * 100}%` }}>
                  <span className="absolute -top-2.5 left-0 bg-white/0 text-[10px] text-muted">{Math.round((max * t) / 1000)}k</span>
                </div>
              ))}
              <div className="absolute inset-0 flex items-end gap-1.5 pl-8 sm:gap-3">
                {stats.monthly.map((v, i) => {
                  return (
                    <div
                      key={i}
                      className="relative flex h-full flex-1 cursor-default items-end justify-center"
                      onMouseEnter={() => setHover(i)}
                      onMouseLeave={() => setHover(null)}
                    >
                      <div
                        className={`w-full max-w-7 rounded-t transition-colors ${hover === i ? 'bg-gold' : 'bg-wine'}`}
                        style={{ height: `${(v / max) * 100}%` }}
                      />
                      {hover === i && (
                        <div className="absolute bottom-full z-10 mb-2 rounded-lg bg-ink px-3 py-2 text-center text-xs whitespace-nowrap text-cream shadow-lg">
                          <p className="font-bold">{months[i]}</p>
                          <p>{formatPrice(v)}</p>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
            <div className="mt-2 flex gap-1.5 pl-8 sm:gap-3">
              {months.map((m) => (
                <span key={m} className="flex-1 truncate text-center text-[10px] text-muted sm:text-xs">
                  {m.slice(0, 3)}
                </span>
              ))}
            </div>
          </section>

          <section className="card p-6">
            <h2 className="text-lg font-bold">المبيعات حسب القسم</h2>
            <div className="mt-6 space-y-5">
              {categories.map((c) => (
                <div key={c.id}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span>{c.name}</span>
                    <span className="font-bold">{formatPrice(stats.byCat[c.id])}</span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-sand">
                    <div className="h-full rounded-full bg-wine" style={{ width: `${(stats.byCat[c.id] / catMax) * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="pattern-bg mt-8 rounded-2xl bg-wine p-5 text-cream">
              <p className="text-sm text-gold-light">توقّع مبيعات يناير 2027</p>
              <p className="mt-1 font-display text-3xl font-bold">{formatPrice(forecast)}</p>
              <p className="mt-1 text-xs text-cream/70">متوسط آخر 3 أشهر + نمو متوقع 8%</p>
            </div>
          </section>
        </div>

        <section className="card overflow-hidden">
          <h2 className="flex items-center gap-2 p-6 pb-4 text-lg font-bold">
            <Package className="size-5 text-gold-dark" /> المنتجات الأكثر مبيعاً
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-sm">
              <thead className="bg-sand/60 text-right text-muted">
                <tr>
                  <th className="p-3 pr-6 font-medium">#</th>
                  <th className="p-3 font-medium">المنتج</th>
                  <th className="p-3 font-medium">القسم</th>
                  <th className="p-3 font-medium">الوحدات المباعة</th>
                  <th className="p-3 pl-6 font-medium">التقييم</th>
                </tr>
              </thead>
              <tbody>
                {stats.top.map(({ p, n }, i) => (
                  <tr key={p.id} className="border-t border-sand">
                    <td className="p-3 pr-6 font-bold text-gold-dark">{i + 1}</td>
                    <td className="p-3">
                      <span className="flex items-center gap-3">
                        <BottleArt art={p.art} showLabel={false} className="size-10 rounded-lg" />
                        <span className="font-bold">{p.name}</span>
                      </span>
                    </td>
                    <td className="p-3 text-muted">{categories.find((c) => c.id === p.category)?.name}</td>
                    <td className="p-3 font-bold">{n}</td>
                    <td className="p-3 pl-6">{p.rating.toFixed(1)} ★</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="p-6 pt-3 text-xs text-muted">إجمالي المنتجات في الكتالوج: {products.length}</p>
        </section>
      </div>
    </>
  )
}
