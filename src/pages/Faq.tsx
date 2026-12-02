import { useMemo, useState } from 'react'
import { ChevronDown, Search, MessageCircle } from 'lucide-react'
import { PageHeader } from '../components/ui'
import { faqs } from '../data/content'
import { cn, openFinder, usePageMeta } from '../lib/utils'
import { Link } from 'react-router-dom'

export default function Faq() {
  usePageMeta('الأسئلة الشائعة', 'إجابات عن أكثر الأسئلة شيوعاً حول الطلبات والشحن والدفع والإرجاع في عَبَق.')
  const [q, setQ] = useState('')
  const [open, setOpen] = useState<string | null>(faqs[0].q)

  const groups = useMemo(() => {
    const filtered = faqs.filter((f) => !q.trim() || (f.q + f.a).includes(q.trim()))
    return [...new Set(filtered.map((f) => f.group))].map((g) => ({ g, items: filtered.filter((f) => f.group === g) }))
  }, [q])

  return (
    <>
      <PageHeader title="الأسئلة الشائعة" subtitle="كل ما تحتاج معرفته عن التسوّق من عَبَق" />
      <div className="container-x max-w-4xl py-14">
        <div className="relative mb-10">
          <Search className="absolute top-1/2 right-4 size-5 -translate-y-1/2 text-muted" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث في الأسئلة..."
            className="input rounded-full py-4 pr-12 text-base"
          />
        </div>

        {groups.length === 0 && <p className="text-center text-muted">لا توجد أسئلة مطابقة لبحثك.</p>}

        <div className="space-y-10">
          {groups.map(({ g, items }) => (
            <section key={g}>
              <h2 className="mb-4 text-2xl font-bold text-wine">{g}</h2>
              <div className="space-y-3">
                {items.map((f) => {
                  const isOpen = open === f.q
                  return (
                    <div key={f.q} className={cn('card overflow-hidden transition', isOpen && 'border-gold')}>
                      <button
                        onClick={() => setOpen(isOpen ? null : f.q)}
                        className="flex w-full items-center justify-between gap-4 p-5 text-right font-bold"
                        aria-expanded={isOpen}
                      >
                        {f.q}
                        <ChevronDown className={cn('size-5 shrink-0 text-gold-dark transition', isOpen && 'rotate-180')} />
                      </button>
                      {isOpen && <p className="animate-fade-up px-5 pb-5 leading-8 text-ink/80">{f.a}</p>}
                    </div>
                  )
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="pattern-bg mt-14 flex flex-col items-center gap-4 rounded-3xl bg-wine p-10 text-center text-cream">
          <MessageCircle className="size-10 text-gold" />
          <h2 className="text-2xl font-bold">لم تجد إجابة سؤالك؟</h2>
          <p className="text-cream/80">مساعدنا الذكي متاح 24/7، أو تواصل مع فريق خدمة العملاء مباشرة.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <button onClick={openFinder} className="btn-gold">اسأل المساعد الذكي</button>
            <Link to="/contact" className="btn border border-cream/30 text-cream hover:bg-cream/10">تواصل معنا</Link>
          </div>
        </div>
      </div>
    </>
  )
}
