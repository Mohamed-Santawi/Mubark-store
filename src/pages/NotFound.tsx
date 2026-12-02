import { Link } from 'react-router-dom'
import BottleArt from '../components/BottleArt'
import { getProduct } from '../data/products'
import { usePageMeta } from '../lib/utils'

export default function NotFound() {
  usePageMeta('الصفحة غير موجودة')
  return (
    <div className="container-x flex flex-col items-center py-20 text-center">
      <BottleArt art={getProduct('lulua')!.art} plain className="w-40 opacity-80" />
      <h1 className="mt-4 font-display text-6xl font-bold text-wine">404</h1>
      <p className="mt-3 text-lg text-muted">يبدو أن هذا العطر تبخّر! الصفحة التي تبحث عنها غير موجودة.</p>
      <Link to="/" className="btn-primary mt-8">
        العودة للرئيسية
      </Link>
    </div>
  )
}
