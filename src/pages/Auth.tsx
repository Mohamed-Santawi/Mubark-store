import { useState, type FormEvent, type ReactNode } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { Eye, EyeOff, LoaderCircle, ShieldCheck, Gift, Award, Package } from 'lucide-react'
import { Logo } from '../components/ui'
import BottleArt from '../components/BottleArt'
import { getProduct } from '../data/products'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { usePageMeta } from '../lib/utils'

function AuthShell({ title, subtitle, children }: { title: string; subtitle: string; children: ReactNode }) {
  return (
    <div className="container-x grid gap-10 py-12 lg:grid-cols-2 lg:py-16">
      <div className="card mx-auto w-full max-w-md p-8">
        <Logo />
        <h1 className="mt-8 text-3xl font-bold text-wine">{title}</h1>
        <p className="mt-2 text-muted">{subtitle}</p>
        <div className="mt-8">{children}</div>
      </div>
      <div className="pattern-bg relative hidden overflow-hidden rounded-3xl bg-wine p-10 text-cream lg:block">
        <h2 className="text-3xl font-bold">مزايا عضوية عَبَق</h2>
        <ul className="mt-8 space-y-5">
          {[
            [Award, 'نقطة ولاء عن كل 10 ر.س — استبدلها بخصومات'],
            [Gift, 'خصم 15% على طلبك الأول بكود WELCOME15'],
            [Package, 'تتبّع جميع طلباتك من مكان واحد'],
            [ShieldCheck, 'بياناتك محمية وكلمة مرورك مشفّرة'],
          ].map(([Icon, t]) => {
            const I = Icon as typeof Gift
            return (
              <li key={t as string} className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-full bg-gold/20">
                  <I className="size-5 text-gold-light" />
                </span>
                {t as string}
              </li>
            )
          })}
        </ul>
        <BottleArt art={getProduct('makhmaliya')!.art} plain className="absolute -bottom-6 -left-6 w-56 opacity-90" />
      </div>
    </div>
  )
}

function PasswordInput({ value, onChange, id }: { value: string; onChange: (v: string) => void; id: string }) {
  const [show, setShow] = useState(false)
  return (
    <div className="relative">
      <input
        id={id}
        type={show ? 'text' : 'password'}
        required
        minLength={8}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="input pl-12"
        dir="ltr"
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        className="absolute top-1/2 left-3 -translate-y-1/2 p-1 text-muted"
        aria-label={show ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
      >
        {show ? <EyeOff className="size-5" /> : <Eye className="size-5" />}
      </button>
    </div>
  )
}

export function Login() {
  usePageMeta('تسجيل الدخول')
  const { user, login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const next = params.get('next') ?? '/account'

  if (user && !loading) return <Navigate to={next} replace />

  async function submit(e: FormEvent) {
    e.preventDefault()
    setLoading(true)
    const err = await login(email, password)
    setLoading(false)
    if (err) return setError(err)
    toast('أهلاً بعودتك!')
    navigate(next, { replace: true })
  }

  return (
    <AuthShell title="تسجيل الدخول" subtitle="أهلاً بعودتك إلى عَبَق">
      <form onSubmit={submit} className="space-y-5">
        <div>
          <label className="label" htmlFor="email">البريد الإلكتروني</label>
          <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="input" dir="ltr" />
        </div>
        <div>
          <label className="label" htmlFor="password">كلمة المرور</label>
          <PasswordInput id="password" value={password} onChange={setPassword} />
        </div>
        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button disabled={loading} className="btn-primary w-full py-3.5">
          {loading && <LoaderCircle className="size-4 animate-spin" />} دخول
        </button>
        <p className="text-center text-sm text-muted">
          ليس لديك حساب؟{' '}
          <Link to={`/register?next=${encodeURIComponent(next)}`} className="font-bold text-wine">
            أنشئ حساباً جديداً
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}

export function Register() {
  usePageMeta('إنشاء حساب')
  const { user, register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [agree, setAgree] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const next = params.get('next') ?? '/account'

  if (user && !loading) return <Navigate to={next} replace />

  const strength = [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) => r.test(form.password)).length

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (form.password !== form.confirm) return setError('كلمتا المرور غير متطابقتين')
    if (!/^05\d{8}$/.test(form.phone)) return setError('رقم الجوال يجب أن يبدأ بـ 05 ويتكون من 10 أرقام')
    if (!agree) return setError('يجب الموافقة على سياسة الخصوصية')
    setLoading(true)
    const err = await register(form)
    setLoading(false)
    if (err) return setError(err)
    toast('تم إنشاء حسابك بنجاح! 🎉')
    navigate(next, { replace: true })
  }

  const field = (k: keyof typeof form, label: string, type = 'text', ltr = false) => (
    <div>
      <label className="label" htmlFor={k}>{label}</label>
      <input
        id={k}
        type={type}
        required
        value={form[k]}
        onChange={(e) => setForm((f) => ({ ...f, [k]: e.target.value }))}
        className="input"
        dir={ltr ? 'ltr' : undefined}
      />
    </div>
  )

  return (
    <AuthShell title="إنشاء حساب" subtitle="انضم لعائلة عَبَق واستمتع بمزايا حصرية">
      <form onSubmit={submit} className="space-y-4">
        {field('name', 'الاسم الكامل')}
        {field('email', 'البريد الإلكتروني', 'email', true)}
        {field('phone', 'رقم الجوال', 'tel', true)}
        <div>
          <label className="label" htmlFor="password">كلمة المرور</label>
          <PasswordInput id="password" value={form.password} onChange={(v) => setForm((f) => ({ ...f, password: v }))} />
          <div className="mt-2 flex gap-1">
            {[1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={`h-1.5 flex-1 rounded-full ${i <= strength ? (strength >= 3 ? 'bg-green-600' : 'bg-gold') : 'bg-sand'}`}
              />
            ))}
          </div>
          <p className="mt-1 text-xs text-muted">8 أحرف على الأقل، ويُفضّل حرف كبير ورقم ورمز</p>
        </div>
        <div>
          <label className="label" htmlFor="confirm">تأكيد كلمة المرور</label>
          <PasswordInput id="confirm" value={form.confirm} onChange={(v) => setForm((f) => ({ ...f, confirm: v }))} />
        </div>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 accent-wine" />
          <span>
            أوافق على <Link to="/concepts#security" className="font-bold text-wine">سياسة الخصوصية</Link> وحماية البيانات الشخصية (PDPL)
          </span>
        </label>
        {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <button disabled={loading} className="btn-primary w-full py-3.5">
          {loading && <LoaderCircle className="size-4 animate-spin" />} إنشاء الحساب
        </button>
        <p className="text-center text-sm text-muted">
          لديك حساب؟{' '}
          <Link to={`/login?next=${encodeURIComponent(next)}`} className="font-bold text-wine">
            سجّل دخولك
          </Link>
        </p>
      </form>
    </AuthShell>
  )
}
