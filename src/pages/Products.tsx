import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { PageHeader } from '../components/ui'
import { categories, minPrice, type CategoryId } from '../data/products'
import { searchProducts } from '../components/Navbar'
import { cn, usePageMeta } from '../lib/utils'

const sorts = {
  featured: 'المميزة',
  'price-asc': 'السعر: من الأقل',
  'price-desc': 'السعر: من الأعلى',
  rating: 'الأعلى تقييماً',
} as const
type SortKey = keyof typeof sorts

export default function Products() {
  const [params, setParams] = useSearchParams()
  const q = params.get('q') ?? ''
  const cat = (params.get('cat') as CategoryId | null) ?? null
  const sort = (params.get('sort') as SortKey | null) ?? 'featured'
  const catInfo = categories.find((c) => c.id === cat)

  usePageMeta(catInfo?.name ?? 'المتجر', 'تسوّق العطور الرجالية والنسائية ودهن العود والبخور ومجموعات الهدايا من عَبَق.')

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next, { replace: true })
  }

  const list = useMemo(() => {
    let l = searchProducts(q)
    if (cat) l = l.filter((p) => p.category === cat)
    const sorted = [...l]
    if (sort === 'price-asc') sorted.sort((a, b) => minPrice(a) - minPrice(b))
    if (sort === 'price-desc') sorted.sort((a, b) => minPrice(b) - minPrice(a))
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    if (sort === 'featured') sorted.sort((a, b) => Number(!!b.bestseller) - Number(!!a.bestseller))
    return sorted
  }, [q, cat, sort])

  return (
    <>
      <PageHeader
        title={catInfo?.name ?? 'متجر عَبَق'}
        crumb="المتجر"
        subtitle={catInfo?.description ?? 'تشكيلة مختارة من العطور الفاخرة ودهن العود والبخور ومجموعات الهدايا'}
      />
      <div className="container-x py-10">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <Search className="absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => update('q', e.target.value || null)}
              placeholder="ابحث بالاسم أو المكوّن..."
              className="input rounded-full pr-12"
              aria-label="البحث في المنتجات"
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <SlidersHorizontal className="size-4 text-muted" />
            <span className="text-muted">ترتيب حسب:</span>
            <select
              value={sort}
              onChange={(e) => update('sort', e.target.value === 'featured' ? null : e.target.value)}
              className="rounded-full border border-sand bg-white px-4 py-2 font-medium outline-none focus:border-gold"
            >
              {Object.entries(sorts).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="-mx-4 mb-8 flex gap-2 overflow-x-auto px-4 pb-2">
          <button
            onClick={() => update('cat', null)}
            className={cn('chip shrink-0', !cat ? 'border-wine bg-wine text-cream' : 'border-sand bg-white hover:border-gold')}
          >
            الكل
          </button>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => update('cat', c.id)}
              className={cn('chip shrink-0', cat === c.id ? 'border-wine bg-wine text-cream' : 'border-sand bg-white hover:border-gold')}
            >
              {c.name}
            </button>
          ))}
        </div>

        <p className="mb-5 text-sm text-muted">
          {list.length} منتج{q && <> لنتيجة البحث «{q}»</>}
        </p>

        {list.length === 0 ? (
          <div className="card flex flex-col items-center gap-4 p-14 text-center">
            <Search className="size-10 text-gold" />
            <p className="text-lg font-bold">لا توجد منتجات مطابقة</p>
            <button onClick={() => setParams({})} className="btn-outline">
              <X className="size-4" /> مسح الفلاتر
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
