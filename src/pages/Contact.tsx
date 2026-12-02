import { useState, type FormEvent } from 'react'
import { Clock, Mail, MapPin, MessageCircle, Phone, Send } from 'lucide-react'
import { PageHeader } from '../components/ui'
import { STORE } from '../data/content'
import { useToast } from '../context/ToastContext'
import { usePageMeta } from '../lib/utils'

const info = [
  { icon: Phone, title: 'الهاتف الموحّد', value: STORE.phone, ltr: true },
  { icon: MessageCircle, title: 'واتساب', value: STORE.whatsapp, ltr: true },
  { icon: Mail, title: 'البريد الإلكتروني', value: STORE.email },
  { icon: Clock, title: 'ساعات العمل', value: STORE.hours },
]

export default function Contact() {
  usePageMeta('تواصل معنا', 'تواصل مع فريق خدمة عملاء عَبَق عبر الهاتف أو الواتساب أو البريد الإلكتروني.')
  const toast = useToast()
  const [form, setForm] = useState({ name: '', email: '', subject: 'استفسار عن منتج', message: '' })
  const [ticket, setTicket] = useState<number | null>(null)

  function submit(e: FormEvent) {
    e.preventDefault()
    setTicket(Math.floor(Math.random() * 9000 + 1000))
    toast('تم إرسال رسالتك، سنرد عليك خلال 24 ساعة')
    setForm({ name: '', email: '', subject: 'استفسار عن منتج', message: '' })
  }

  return (
    <>
      <PageHeader title="تواصل معنا" subtitle="يسعدنا سماع استفساراتك واقتراحاتك — فريقنا جاهز لخدمتك" />
      <div className="container-x grid gap-8 py-14 lg:grid-cols-5">
        <div className="space-y-4 lg:col-span-2">
          {info.map((i) => (
            <div key={i.title} className="card flex items-center gap-4 p-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-wine text-gold-light">
                <i.icon className="size-5" />
              </span>
              <div>
                <p className="text-sm text-muted">{i.title}</p>
                <p className="font-bold" dir={i.ltr ? 'ltr' : undefined}>
                  {i.value}
                </p>
              </div>
            </div>
          ))}
          <div className="card overflow-hidden">
            <div className="pattern-bg relative flex h-52 items-center justify-center bg-sand">
              <svg viewBox="0 0 300 200" className="absolute inset-0 size-full opacity-40" preserveAspectRatio="none">
                <path d="M0 60 H300 M0 140 H300 M80 0 V200 M210 0 V200" stroke="#7A6A60" strokeWidth="6" />
                <path d="M0 0 L300 200" stroke="#7A6A60" strokeWidth="3" />
              </svg>
              <div className="relative flex flex-col items-center">
                <MapPin className="size-10 fill-wine text-cream" />
                <span className="mt-1 rounded-full bg-cream px-3 py-1 text-xs font-bold shadow">فرع عَبَق الرئيسي</span>
              </div>
            </div>
            <p className="flex items-start gap-2 p-4 text-sm">
              <MapPin className="mt-0.5 size-4 shrink-0 text-gold-dark" /> {STORE.address}
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="card space-y-5 p-6 sm:p-8 lg:col-span-3">
          <h2 className="text-2xl font-bold text-wine">أرسل لنا رسالة</h2>
          {ticket && (
            <p className="rounded-xl bg-green-50 p-4 text-sm font-bold text-green-700">
              شكراً لتواصلك! تم استلام رسالتك برقم تذكرة #{ticket}
            </p>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="label" htmlFor="c-name">الاسم</label>
              <input id="c-name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input" />
            </div>
            <div>
              <label className="label" htmlFor="c-email">البريد الإلكتروني</label>
              <input id="c-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input" dir="ltr" />
            </div>
          </div>
          <div>
            <label className="label" htmlFor="c-subject">الموضوع</label>
            <select id="c-subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input">
              {['استفسار عن منتج', 'متابعة طلب', 'إرجاع أو استبدال', 'طلبات الشركات والجملة (B2B)', 'اقتراح أو شكوى'].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="c-msg">الرسالة</label>
            <textarea
              id="c-msg"
              required
              rows={6}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="input resize-none"
            />
          </div>
          <button className="btn-primary w-full py-3.5 sm:w-auto">
            <Send className="size-4 -scale-x-100" /> إرسال الرسالة
          </button>
        </form>
      </div>
    </>
  )
}
