import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import BottleArt from './BottleArt'
import { Stars } from './ui'
import { categoryName, minPrice, type Product } from '../data/products'
import { formatPrice } from '../lib/utils'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const toast = useToast()
  const price = minPrice(product)
  const multi = product.sizes.length > 1

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-sand bg-white/80 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-wine/10">
      <Link to={`/products/${product.id}`} className="relative block aspect-[5/6] overflow-hidden">
        <BottleArt art={product.art} className="size-full transition duration-500 group-hover:scale-105" />
        <div className="absolute top-3 right-3 flex flex-col gap-1.5">
          {product.bestseller && (
            <span className="rounded-full bg-wine px-3 py-1 text-xs font-bold text-cream">الأكثر مبيعاً</span>
          )}
          {product.isNew && <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold text-wine-dark">جديد</span>}
          {product.oldPrice && (
            <span className="rounded-full bg-ink px-3 py-1 text-xs font-bold text-cream">
              خصم {Math.round((1 - price / product.oldPrice) * 100)}%
            </span>
          )}
        </div>
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-xs font-medium text-gold-dark">{categoryName(product.category)}</span>
        <Link to={`/products/${product.id}`} className="font-display text-lg font-bold leading-snug text-ink hover:text-wine">
          {product.name}
        </Link>
        <p className="line-clamp-1 text-sm text-muted">{product.short}</p>
        <div className="flex items-center gap-1.5 text-xs text-muted">
          <Stars value={product.rating} size="size-3.5" />
          <span>({product.reviews})</span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <div className="flex flex-col">
            <span className="font-bold text-wine">
              {multi && <span className="text-xs font-normal text-muted">يبدأ من </span>}
              {formatPrice(price)}
            </span>
            {product.oldPrice && <span className="text-xs text-muted line-through">{formatPrice(product.oldPrice)}</span>}
          </div>
          <button
            onClick={() => {
              add(product.id, product.sizes[0].label)
              toast(`أُضيف «${product.name}» إلى السلة`)
            }}
            className="flex size-10 items-center justify-center rounded-full bg-wine text-cream transition hover:bg-gold hover:text-wine-dark"
            aria-label={`أضف ${product.name} إلى السلة`}
          >
            <ShoppingBag className="size-5" />
          </button>
        </div>
      </div>
    </article>
  )
}
