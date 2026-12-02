import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone, Lock } from 'lucide-react'
import { Logo, SocialIcons } from './ui'
import { STORE } from '../data/content'

const cols = [
  {
    title: 'روابط سريعة',
    links: [
      { to: '/products', label: 'المتجر' },
      { to: '/about', label: 'من نحن' },
      { to: '/concepts', label: 'مفاهيم الأعمال الإلكترونية' },
      { to: '/faq', label: 'الأسئلة الشائعة' },
      { to: '/contact', label: 'تواصل معنا' },
    ],
  },
  {
    title: 'التسوّق',
    links: [
      { to: '/products?cat=men', label: 'عطور رجالية' },
      { to: '/products?cat=women', label: 'عطور نسائية' },
      { to: '/products?cat=oud', label: 'دهن العود والبخور' },
      { to: '/products?cat=gifts', label: 'مجموعات الهدايا' },
      { to: '/dashboard', label: 'لوحة التحكم التحليلية' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="pattern-bg mt-24 bg-wine-dark text-cream/80">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-5 text-sm leading-7">
            دار عطور عربية تصنع عطوراً تحكي قصتك؛ من دهن العود الأصيل إلى العطور العصرية، بتجربة تسوّق رقمية سهلة
            وآمنة.
          </p>
          <div className="mt-5 flex gap-2">
            {Object.entries(SocialIcons).map(([k, icon]) => (
              <a
                key={k}
                href="#"
                onClick={(e) => e.preventDefault()}
                aria-label={k}
                className="flex size-10 items-center justify-center rounded-full border border-cream/20 transition hover:border-gold hover:text-gold"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h3 className="mb-4 text-lg font-bold text-gold-light">{c.title}</h3>
            <ul className="space-y-2.5 text-sm">
              {c.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="transition hover:text-gold-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h3 className="mb-4 text-lg font-bold text-gold-light">تواصل معنا</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <Phone className="size-4 text-gold" /> <span dir="ltr">{STORE.phone}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="size-4 text-gold" /> {STORE.email}
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold" /> {STORE.address}
            </li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold">
            {['مدى', 'VISA', 'Mastercard', 'Apple Pay', 'تابي'].map((m) => (
              <span key={m} className="rounded-md bg-cream/10 px-2.5 py-1.5 text-cream">
                {m}
              </span>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-xs text-cream/60">
            <Lock className="size-3.5" /> دفع آمن ومشفّر SSL
          </p>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-x flex flex-col items-center justify-between gap-2 py-5 text-xs text-cream/60 sm:flex-row">
          <p>© 2026 {STORE.name}. جميع الحقوق محفوظة.</p>
          <p>مشروع أكاديمي — مقرر الأعمال الإلكترونية</p>
        </div>
      </div>
    </footer>
  )
}
