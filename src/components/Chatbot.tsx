import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Bot, MessageCircle, Send, X, Sparkles } from 'lucide-react'
import BottleArt from './BottleArt'
import { products, minPrice, type Family, type Gender, type Product } from '../data/products'
import { STORE } from '../data/content'
import { cn, formatPrice } from '../lib/utils'
import { searchProducts } from './Navbar'

interface Msg {
  from: 'bot' | 'user'
  text: string
  products?: Product[]
  chips?: string[]
}

const MAIN_CHIPS = ['ساعدني أختار عطر', 'مدة التوصيل', 'طرق الدفع', 'سياسة الإرجاع', 'أكواد الخصم', 'تتبع طلبي']

const GENDER: Record<string, Gender> = { رجالي: 'men', نسائي: 'women', 'للجنسين': 'unisex' }
const FAMILY: Record<string, Family> = { 'شرقي وخشبي': 'oriental', زهري: 'floral', منعش: 'fresh', 'دافئ وحلو': 'sweet' }
const BUDGET: Record<string, [number, number]> = {
  'أقل من 250 ر.س': [0, 250],
  'من 250 إلى 400 ر.س': [250, 400],
  'بدون حدود': [0, 99999],
}

/** محرك توصية مساعد الاختيار: يرتب المنتجات حسب تطابقها مع إجابات العميل */
function findPerfume(gender: Gender, family: Family, budget: [number, number]) {
  return products
    .map((p) => {
      const price = minPrice(p)
      let s = 0
      if (p.gender === gender) s += 3
      else if (p.gender === 'unisex' || gender === 'unisex') s += 2
      if (p.family === family) s += 3
      if (price >= budget[0] && price <= budget[1]) s += 2
      if (p.category === 'gifts') s -= 1
      return { p, s: s + p.rating / 10 }
    })
    .sort((a, b) => b.s - a.s)
    .slice(0, 2)
    .map((x) => x.p)
}

function reply(text: string): Msg {
  const t = text.replace(/[أإآ]/g, 'ا')
  const has = (...w: string[]) => w.some((x) => t.includes(x))

  if (has('مرحبا', 'السلام', 'هلا', 'اهلا', 'هاي'))
    return { from: 'bot', text: 'وعليكم السلام وأهلاً بك في عَبَق 🌹 كيف أقدر أساعدك اليوم؟', chips: MAIN_CHIPS }
  if (has('توصيل', 'شحن', 'يوصل', 'متى'))
    return {
      from: 'bot',
      text: `🚚 التوصيل داخل الرياض خلال 24 ساعة، ولباقي مدن المملكة من 2 إلى 4 أيام عمل.\nالشحن مجاني للطلبات فوق ${STORE.freeShippingFrom} ر.س، وما دون ذلك ${STORE.shippingFee} ر.س فقط.`,
    }
  if (has('دفع', 'مدى', 'تابي', 'ابل', 'apple', 'فيزا', 'بطاقه', 'بطاقة'))
    return {
      from: 'bot',
      text: '💳 نقبل: مدى، فيزا وماستركارد، Apple Pay، تابي (4 دفعات بدون فوائد)، والدفع عند الاستلام.\nكل المدفوعات مشفّرة عبر بوابة معتمدة PCI-DSS ولا نحفظ بيانات بطاقتك.',
    }
  if (has('ارجاع', 'استرجاع', 'استبدال', 'ترجيع'))
    return {
      from: 'bot',
      text: '↩️ تقدر ترجع أو تستبدل المنتج خلال 14 يوماً من الاستلام بشرط يكون مغلّف وغير مستخدم، ويرجع المبلغ خلال 5 أيام عمل.',
    }
  if (has('خصم', 'كود', 'كوبون', 'عرض', 'عروض'))
    return {
      from: 'bot',
      text: '🎁 أكواد الخصم المتاحة حالياً:\n• ABAQ10 — خصم 10% على أي طلب\n• WELCOME15 — 15% للعملاء الجدد\n• EID20 — 20% بمناسبة العيد\nاكتب الكود في صفحة السلة.',
    }
  if (has('تتبع', 'طلبي', 'حاله', 'حالة'))
    return {
      from: 'bot',
      text: '📦 تقدر تتابع حالة طلباتك من صفحة «حسابي» بعد تسجيل الدخول، وبيوصلك رابط التتبع على جوالك فور الشحن.',
    }
  if (has('ثبات', 'يثبت', 'يدوم'))
    return {
      from: 'bot',
      text: 'للحصول على أعلى ثبات: رشّ العطر على نقاط النبض (الرقبة والمعصم) بعد الاستحمام مباشرة. ودهن العود يدوم أكثر من 24 ساعة 😉',
      products: products.filter((p) => p.longevity === 5).slice(0, 2),
    }
  if (has('هديه', 'هدية', 'هدايا', 'اهدي'))
    return { from: 'bot', text: 'عندنا مجموعات هدايا مغلّفة جاهزة لكل مناسبة 🎀', products: products.filter((p) => p.category === 'gifts').slice(0, 2) }
  if (has('عود', 'دهن', 'بخور', 'معمول'))
    return { from: 'bot', text: 'هذي أشهر منتجات العود والبخور عندنا:', products: products.filter((p) => p.category === 'oud').slice(0, 2) }
  if (has('تواصل', 'رقم', 'اتصال', 'واتس', 'موظف'))
    return { from: 'bot', text: `📞 تقدر تتواصل مع فريق خدمة العملاء على ${STORE.phone} أو واتساب ${STORE.whatsapp}\n${STORE.hours}.` }
  if (has('شكرا', 'مشكور', 'يعطيك'))
    return { from: 'bot', text: 'العفو، سعيدين بخدمتك دائماً 🤍', chips: MAIN_CHIPS }

  const found = searchProducts(text).slice(0, 2)
  if (found.length && found.length < products.length)
    return { from: 'bot', text: 'لقيت لك هذي المنتجات المرتبطة بسؤالك:', products: found }

  return {
    from: 'bot',
    text: 'ما فهمت سؤالك تماماً 🙏 جرّب أحد الخيارات التالية أو تواصل مع فريقنا من صفحة «تواصل معنا».',
    chips: MAIN_CHIPS,
  }
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [finder, setFinder] = useState<{ step: number; gender?: Gender; family?: Family } | null>(null)
  const [messages, setMessages] = useState<Msg[]>([
    {
      from: 'bot',
      text: 'أهلاً بك في عَبَق ✨ أنا «مساعد عبق» الذكي، أقدر أساعدك تختار عطرك أو أجاوب على استفساراتك عن الطلبات والشحن والدفع.',
      chips: MAIN_CHIPS,
    },
  ])
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, typing])

  // يمكن فتح المساعد من أي مكان في الموقع عبر حدث مخصص
  useEffect(() => {
    const openBot = () => {
      setOpen(true)
      handle('ساعدني أختار عطر')
    }
    window.addEventListener('abaq:open-finder', openBot)
    return () => window.removeEventListener('abaq:open-finder', openBot)
  })

  const botSay = (msg: Msg) => {
    setTyping(true)
    setTimeout(() => {
      setTyping(false)
      setMessages((m) => [...m, msg])
    }, 650)
  }

  function handle(text: string) {
    if (!text.trim()) return
    setMessages((m) => [...m, { from: 'user', text }])
    setInput('')

    if (text === 'ساعدني أختار عطر' || /اختار|انصح|نصيح/.test(text.replace(/[أإآ]/g, 'ا'))) {
      setFinder({ step: 1 })
      botSay({ from: 'bot', text: 'بكل سرور! 3 أسئلة سريعة 👇\nأولاً: العطر لمن؟', chips: Object.keys(GENDER) })
      return
    }
    if (finder?.step === 1 && GENDER[text]) {
      setFinder({ step: 2, gender: GENDER[text] })
      botSay({ from: 'bot', text: 'ممتاز. أي طابع عطري تفضّل؟', chips: Object.keys(FAMILY) })
      return
    }
    if (finder?.step === 2 && FAMILY[text]) {
      setFinder({ ...finder, step: 3, family: FAMILY[text] })
      botSay({ from: 'bot', text: 'وأخيراً، كم ميزانيتك تقريباً؟', chips: Object.keys(BUDGET) })
      return
    }
    if (finder?.step === 3 && BUDGET[text] && finder.gender && finder.family) {
      const picks = findPerfume(finder.gender, finder.family, BUDGET[text])
      setFinder(null)
      botSay({
        from: 'bot',
        text: 'بناءً على ذوقك، هذي أنسب ترشيحاتي لك 💫',
        products: picks,
        chips: ['ساعدني أختار عطر', 'أكواد الخصم'],
      })
      return
    }
    setFinder(null)
    botSay(reply(text))
  }

  const last = messages[messages.length - 1]

  return (
    <>
      <button
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'fixed bottom-5 left-5 z-50 flex size-15 items-center justify-center rounded-full bg-wine text-cream shadow-2xl shadow-wine/40 transition hover:scale-105',
          !open && 'animate-float',
        )}
        aria-label={open ? 'إغلاق المساعد الذكي' : 'فتح المساعد الذكي'}
      >
        {open ? <X className="size-7" /> : <MessageCircle className="size-7" />}
        {!open && <span className="absolute -top-1 -right-1 size-4 rounded-full border-2 border-cream bg-gold" />}
      </button>

      {open && (
        <div className="animate-fade-up fixed bottom-24 left-4 z-50 flex h-[min(600px,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-sm flex-col overflow-hidden rounded-3xl border border-sand bg-cream shadow-2xl">
          <div className="flex items-center gap-3 bg-wine p-4 text-cream">
            <div className="flex size-11 items-center justify-center rounded-full bg-gold/20">
              <Bot className="size-6 text-gold-light" />
            </div>
            <div className="flex-1">
              <p className="font-display text-lg font-bold">مساعد عَبَق الذكي</p>
              <p className="flex items-center gap-1.5 text-xs text-cream/70">
                <span className="size-2 rounded-full bg-green-400" /> متصل الآن — يرد فوراً 24/7
              </p>
            </div>
            <Sparkles className="size-5 text-gold" />
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, i) => (
              <div key={i} className={cn('flex flex-col', m.from === 'user' ? 'items-start' : 'items-end')}>
                <div
                  className={cn(
                    'max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-sm leading-6',
                    m.from === 'user' ? 'rounded-br-sm bg-wine text-cream' : 'rounded-bl-sm bg-white text-ink shadow-sm',
                  )}
                >
                  {m.text}
                </div>
                {m.products && (
                  <div className="mt-2 grid w-[85%] gap-2">
                    {m.products.map((p) => (
                      <Link
                        key={p.id}
                        to={`/products/${p.id}`}
                        className="flex items-center gap-3 rounded-xl border border-sand bg-white p-2 transition hover:border-gold"
                      >
                        <BottleArt art={p.art} showLabel={false} className="size-14 shrink-0 rounded-lg" />
                        <div className="flex-1">
                          <p className="text-sm font-bold">{p.name}</p>
                          <p className="text-xs text-muted">{p.short}</p>
                        </div>
                        <span className="text-xs font-bold text-wine">{formatPrice(minPrice(p))}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {typing && (
              <div className="flex justify-end">
                <div className="flex gap-1 rounded-2xl bg-white px-4 py-3 shadow-sm">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className="size-2 animate-bounce rounded-full bg-gold" style={{ animationDelay: `${i * 0.15}s` }} />
                  ))}
                </div>
              </div>
            )}
            {!typing && last.chips && (
              <div className="flex flex-wrap justify-end gap-2 pt-1">
                {last.chips.map((c) => (
                  <button
                    key={c}
                    onClick={() => handle(c)}
                    className="rounded-full border border-gold/60 bg-white px-3 py-1.5 text-xs font-medium text-wine transition hover:bg-gold hover:text-wine-dark"
                  >
                    {c}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handle(input)
            }}
            className="flex gap-2 border-t border-sand bg-white p-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب سؤالك هنا..."
              className="flex-1 rounded-full bg-cream px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-gold/40"
            />
            <button
              type="submit"
              className="flex size-10 items-center justify-center rounded-full bg-wine text-cream hover:bg-wine-dark"
              aria-label="إرسال"
            >
              <Send className="size-4 -scale-x-100" />
            </button>
          </form>
        </div>
      )}
    </>
  )
}
