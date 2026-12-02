import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Award, Gift, Lock, Quote, RotateCcw, Sparkles, Truck, Bot, Mail } from 'lucide-react'
import BottleArt from '../components/BottleArt'
import ProductCard from '../components/ProductCard'
import { SectionTitle, Stars } from '../components/ui'
import { categories, getProduct, products } from '../data/products'
import { reviews } from '../data/content'
import { openFinder, usePageMeta } from '../lib/utils'
import { useToast } from '../context/ToastContext'

const features = [
  { icon: Truck, title: 'شحن مجاني', text: 'للطلبات فوق 300 ر.س' },
  { icon: Award, title: 'أصلي 100%', text: 'دهن عود طبيعي ومعتّق' },
  { icon: RotateCcw, title: 'إرجاع مجاني', text: 'خلال 14 يوماً' },
  { icon: Lock, title: 'دفع آمن', text: 'مدى، Apple Pay، تابي' },
]

export default function Home() {
  usePageMeta('دار العطور العربية', 'عَبَق — متجر إلكتروني للعطور الفاخرة ودهن العود والبخور ومجموعات الهدايا في السعودية.')
  const toast = useToast()
  const [email, setEmail] = useState('')
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 4)
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4)
  const heroBottles = ['makhmaliya', 'sultan-al-layl', 'dahn-cambodi'].map((id) => getProduct(id)!)

  return (
    <>
      {/* ───── Hero ───── */}
      <section className="relative overflow-hidden">
        <div className="container-x grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-white/60 px-4 py-1.5 text-sm font-medium text-wine">
              <Sparkles className="size-4 text-gold" /> مجموعة شتاء 2026
            </span>
            <h1 className="mt-6 text-5xl leading-[1.25] font-bold text-wine sm:text-6xl">
              عطرٌ يحكي
              <br />
              <span className="text-gold-dark">قصّتك</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-muted">
              من دهن العود الكمبودي المعتّق إلى ورد الطائف الأصيل؛ تركيبات عربية فاخرة صُنعت لتترك أثراً لا يُنسى.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="btn-primary">
                تسوّق الآن <ArrowLeft className="size-4" />
              </Link>
              <button onClick={openFinder} className="btn-outline">
                <Bot className="size-4" /> اكتشف عطرك
              </button>
            </div>
            <div className="mt-10 flex items-center gap-8">
              {[
                ['+12 ألف', 'عميل سعيد'],
                ['4.9', 'متوسط التقييم'],
                ['16', 'منتجاً فاخراً'],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="font-display text-2xl font-bold text-wine">{n}</p>
                  <p className="text-sm text-muted">{l}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="pattern-bg absolute inset-x-6 top-6 bottom-0 rounded-t-full bg-wine" />
            <div className="absolute inset-x-10 top-10 bottom-0 rounded-t-full border border-gold/40" />
            <div className="relative flex items-end justify-center pt-16">
              <BottleArt art={heroBottles[1].art} plain className="-ml-10 w-36 sm:w-44" />
              <BottleArt art={heroBottles[0].art} plain className="animate-float z-10 w-48 drop-shadow-2xl sm:w-60" />
              <BottleArt art={heroBottles[2].art} plain className="-mr-10 w-32 sm:w-40" />
            </div>
            <div className="absolute top-1/3 -right-2 hidden rounded-2xl bg-cream p-3 shadow-xl sm:block">
              <Stars value={5} size="size-3.5" />
              <p className="mt-1 text-xs font-bold">«مخملية» الأكثر طلباً</p>
            </div>
          </div>
        </div>
      </section>

      {/* ───── Features ───── */}
      <section className="border-y border-sand bg-white/60">
        <div className="container-x grid grid-cols-2 gap-6 py-8 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex items-center gap-3">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-sand text-wine">
                <Icon className="size-6" />
              </span>
              <div>
                <p className="font-bold">{title}</p>
                <p className="text-sm text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ───── Categories ───── */}
      <section className="container-x py-20">
        <SectionTitle eyebrow="تشكيلاتنا" title="تصفّح الأقسام" subtitle="اختر ما يناسب ذوقك ومناسبتك" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {categories.map((c) => (
            <Link
              key={c.id}
              to={`/products?cat=${c.id}`}
              className="group relative overflow-hidden rounded-3xl border border-sand"
            >
              <BottleArt art={c.art} showLabel={false} className="aspect-[4/5] w-full transition duration-500 group-hover:scale-105" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-wine-dark/90 via-wine-dark/60 to-transparent p-4 pt-12 text-cream">
                <h3 className="text-lg font-bold sm:text-xl">{c.name}</h3>
                <p className="mt-1 hidden text-sm text-cream/80 sm:block">{c.description}</p>
                <span className="mt-2 inline-flex items-center gap-1 text-sm text-gold-light">
                  تسوّق <ArrowLeft className="size-3.5 transition group-hover:-translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ───── Bestsellers ───── */}
      <section className="container-x">
        <SectionTitle
          center={false}
          eyebrow="الأكثر طلباً"
          title="الأكثر مبيعاً"
          subtitle="العطور التي أحبها عملاؤنا هذا الموسم"
          action={
            <Link to="/products" className="btn-outline">
              عرض الكل <ArrowLeft className="size-4" />
            </Link>
          }
        />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {bestsellers.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ───── Finder banner ───── */}
      <section className="container-x py-20">
        <div className="pattern-bg relative overflow-hidden rounded-[2rem] bg-wine p-8 text-cream sm:p-14">
          <div className="relative z-10 grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-gold/20 px-4 py-1.5 text-sm text-gold-light">
                <Bot className="size-4" /> مدعوم بالذكاء الاصطناعي
              </span>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">محتار في اختيار عطرك؟</h2>
              <p className="mt-4 max-w-md leading-8 text-cream/80">
                أجب عن 3 أسئلة بسيطة، ودع «مساعد عَبَق الذكي» يرشّح لك العطر الأنسب لذوقك وميزانيتك خلال ثوانٍ.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button onClick={openFinder} className="btn-gold">
                  <Sparkles className="size-4" /> ابدأ الآن
                </button>
                <Link to="/products/discovery-set" className="btn border border-cream/30 text-cream hover:bg-cream/10">
                  <Gift className="size-4" /> جرّب مجموعة الاكتشاف
                </Link>
              </div>
            </div>
            <div className="hidden justify-center gap-4 lg:flex">
              {['ward-taif', 'rimal-al-dhahab', 'lulua'].map((id) => (
                <BottleArt key={id} art={getProduct(id)!.art} plain className="w-32 even:-translate-y-6" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ───── New arrivals ───── */}
      <section className="container-x">
        <SectionTitle eyebrow="وصل حديثاً" title="جديد عَبَق" subtitle="أحدث إصداراتنا من العطور والهدايا" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {newArrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      {/* ───── Reviews ───── */}
      <section className="mt-20 bg-sand/60 py-20">
        <div className="container-x">
          <SectionTitle eyebrow="ثقة عملائنا" title="آراء عملائنا" subtitle="أكثر من 12 ألف عميل يثقون بعَبَق" />
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.name} className="card relative bg-cream p-6">
                <Quote className="absolute top-5 left-5 size-8 text-gold/30" />
                <Stars value={r.rating} />
                <blockquote className="mt-4 leading-7">{r.text}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-sand pt-4">
                  <span className="flex size-10 items-center justify-center rounded-full bg-wine font-bold text-cream">
                    {r.name[0]}
                  </span>
                  <div>
                    <p className="font-bold">{r.name}</p>
                    <p className="text-xs text-muted">
                      {r.city} — اشترى «{r.product}»
                    </p>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Newsletter ───── */}
      <section className="container-x pt-20">
        <div className="card flex flex-col items-center gap-6 p-8 text-center sm:p-12">
          <span className="flex size-14 items-center justify-center rounded-full bg-gold/20 text-wine">
            <Mail className="size-7" />
          </span>
          <div>
            <h2 className="text-3xl font-bold text-wine">انضم لقائمة عَبَق البريدية</h2>
            <p className="mt-3 text-muted">احصل على خصم 15% على طلبك الأول، وكن أول من يعرف بالإصدارات الجديدة والعروض الحصرية.</p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              toast('تم الاشتراك! كود خصمك: WELCOME15')
              setEmail('')
            }}
            className="flex w-full max-w-md flex-col gap-2 sm:flex-row"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="بريدك الإلكتروني"
              className="input flex-1 rounded-full"
            />
            <button className="btn-primary">اشترك</button>
          </form>
        </div>
      </section>
    </>
  )
}
