import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {
  Store, Factory, Users, Landmark, Search, ShoppingBag, CreditCard, Truck, HeartHandshake,
  Megaphone, Mail, TrendingUp, Award, Bot, Lock, KeyRound, ShieldCheck, Database, Server, FileText, Sparkles,
} from 'lucide-react'
import { PageHeader, SectionTitle } from '../components/ui'
import { usePageMeta } from '../lib/utils'

const models = [
  {
    code: 'B2C',
    name: 'من الشركة إلى المستهلك',
    icon: Store,
    main: true,
    text: 'النموذج الأساسي لعَبَق: نبيع عطورنا مباشرة للمستهلك النهائي عبر المتجر الإلكتروني دون وسطاء، مما يمنحنا تحكماً كاملاً في الأسعار والعروض وتجربة العميل.',
  },
  {
    code: 'B2B',
    name: 'بين الشركات',
    icon: Factory,
    text: 'علاقاتنا مع موردي دهن العود في كمبوديا والهند وماليزيا ومصانع القوارير والتغليف، إضافة لطلبات الشركات لهدايا الموظفين والعملاء بالجملة.',
  },
  {
    code: 'C2C',
    name: 'بين المستهلكين',
    icon: Users,
    text: 'خطة مستقبلية لإطلاق «سوق عَبَق للمقتنين» حيث يبيع العملاء الإصدارات المحدودة والعطور النادرة لبعضهم بضمان من المتجر.',
  },
  {
    code: 'G2C',
    name: 'من الحكومة إلى المستهلك',
    icon: Landmark,
    text: 'الالتزام بنظام التجارة الإلكترونية السعودي، وإصدار فواتير إلكترونية متوافقة مع «فاتورة» من هيئة الزكاة والضريبة والجمارك، وتوثيق المتجر في «معروف».',
  },
]

const flow = [
  { icon: Search, title: 'التصفّح والبحث', text: 'بحث فوري وتصنيفات ومساعد ذكي للاختيار' },
  { icon: ShoppingBag, title: 'السلة', text: 'سلة محفوظة في المتصفح مع أكواد خصم' },
  { icon: CreditCard, title: 'الدفع الإلكتروني', text: 'مدى، بطاقات، Apple Pay، تابي' },
  { icon: Truck, title: 'الشحن والتوصيل', text: 'تتبّع الطلب حتى باب العميل' },
  { icon: HeartHandshake, title: 'ما بعد البيع', text: 'نقاط ولاء، تقييمات، دعم 24/7' },
]

const marketing = [
  { icon: Search, title: 'تحسين محركات البحث SEO', text: 'عنوان ووصف فريد لكل صفحة وكلمات مفتاحية مثل «دهن عود أصلي».' },
  { icon: Megaphone, title: 'التواصل الاجتماعي', text: 'محتوى مرئي على إنستغرام وتيك توك وسناب شات بأسلوب «جرّب عطرك».' },
  { icon: Users, title: 'التسويق بالمؤثرين', text: 'تعاون مع صنّاع محتوى في مجال العطور والأناقة الخليجية.' },
  { icon: Mail, title: 'البريد الإلكتروني', text: 'نشرة بريدية بخصم ترحيبي 15% وتنبيهات العروض الموسمية.' },
  { icon: TrendingUp, title: 'الإعلانات المدفوعة', text: 'حملات Google Ads وMeta Ads موجّهة في المواسم (رمضان، العيد، اليوم الوطني).' },
  { icon: Award, title: 'برنامج الولاء', text: 'نقطة لكل 10 ر.س ومستويات عضوية برونزية وفضية وذهبية.' },
]

const crm = [
  'حساب شخصي لكل عميل يحفظ بياناته وسجل طلباته',
  'برنامج نقاط ولاء ومستويات عضوية لزيادة تكرار الشراء',
  'مساعد ذكي (Chatbot) يرد على الاستفسارات فوراً على مدار الساعة',
  'قسم تقييمات وآراء العملاء لبناء الثقة',
  'نظام توصيات يقترح منتجات مشابهة لاهتمامات العميل',
  'نموذج تواصل بتذاكر دعم ومتابعة خلال 24 ساعة',
]

const security = [
  { icon: Lock, title: 'تشفير SSL/HTTPS', text: 'كل البيانات بين المتصفح والخادم مشفّرة بالكامل.' },
  { icon: KeyRound, title: 'تشفير كلمات المرور', text: 'تُحفظ كلمات المرور مشفّرة بخوارزمية SHA-256 ولا تُخزَّن كنص صريح.' },
  { icon: CreditCard, title: 'معيار PCI-DSS', text: 'لا نخزّن بيانات البطاقات إطلاقاً؛ الدفع يتم عبر بوابة معتمدة.' },
  { icon: FileText, title: 'نظام حماية البيانات PDPL', text: 'سياسة خصوصية واضحة وموافقة صريحة من العميل عند التسجيل.' },
  { icon: ShieldCheck, title: 'التحقق من المدخلات', text: 'فحص جميع الحقول (الجوال، البطاقة، البريد) للحماية من الإدخال الخاطئ والهجمات.' },
  { icon: Server, title: 'الحماية والنسخ الاحتياطي', text: 'حماية من هجمات DDoS وحقن SQL ونسخ احتياطي دوري للبيانات.' },
]

const ai = [
  { title: 'Claude Code', text: 'توليد أكواد الموقع كاملة (React + TypeScript + Tailwind CSS) واختبارها' },
  { title: 'Claude', text: 'كتابة أوصاف المنتجات والمحتوى التسويقي والأسئلة الشائعة' },
  { title: 'الهوية البصرية', text: 'اقتراح اسم المتجر والشعار ولوحة الألوان ورسومات المنتجات (SVG)' },
  { title: 'مساعد عَبَق الذكي', text: 'Chatbot مدمج يجيب العملاء ويرشّح العطر المناسب' },
]

export default function Concepts() {
  usePageMeta('مفاهيم الأعمال الإلكترونية', 'كيف يطبّق متجر عَبَق مفاهيم الأعمال الإلكترونية: نماذج التجارة، التسويق الرقمي، الدفع، والأمان.')
  const { hash } = useLocation()
  useEffect(() => {
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
  }, [hash])

  return (
    <>
      <PageHeader
        title="مفاهيم الأعمال الإلكترونية"
        crumb="مفاهيمنا"
        subtitle="كيف يطبّق متجر عَبَق مفاهيم مقرر الأعمال الإلكترونية عملياً"
      />

      <section className="container-x py-20">
        <SectionTitle eyebrow="1" title="نماذج التجارة الإلكترونية" subtitle="النموذج الأساسي B2C مدعوماً بنماذج مساندة" />
        <div className="grid gap-5 md:grid-cols-2">
          {models.map((m) => (
            <div key={m.code} className={m.main ? 'pattern-bg rounded-2xl bg-wine p-7 text-cream md:row-span-1' : 'card p-7'}>
              <div className="flex items-center gap-4">
                <span className={`flex size-14 items-center justify-center rounded-2xl ${m.main ? 'bg-gold text-wine-dark' : 'bg-sand text-wine'}`}>
                  <m.icon className="size-7" />
                </span>
                <div>
                  <p className="font-mono text-2xl font-bold" dir="ltr">{m.code}</p>
                  <p className={m.main ? 'text-gold-light' : 'text-muted'}>{m.name}</p>
                </div>
                {m.main && <span className="mr-auto rounded-full bg-gold px-3 py-1 text-xs font-bold text-wine-dark">النموذج الأساسي</span>}
              </div>
              <p className={`mt-5 leading-8 ${m.main ? 'text-cream/85' : 'text-ink/80'}`}>{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand/60 py-20">
        <div className="container-x">
          <SectionTitle eyebrow="2" title="آلية تنفيذ العمليات الإلكترونية" subtitle="رحلة العميل من التصفّح حتى ما بعد البيع" />
          <ol className="grid gap-4 md:grid-cols-5">
            {flow.map((s, i) => (
              <li key={s.title} className="card relative bg-cream p-5 text-center">
                <span className="absolute top-3 right-3 font-mono text-sm text-gold-dark">0{i + 1}</span>
                <s.icon className="mx-auto size-9 text-wine" />
                <h3 className="mt-3 font-bold">{s.title}</h3>
                <p className="mt-1 text-sm text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow="3" title="استراتيجية التسويق الرقمي" subtitle="تسويق متعدد القنوات يستهدف الشباب في الخليج 18–40 عاماً" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {marketing.map((m) => (
            <div key={m.title} className="card p-6">
              <m.icon className="size-8 text-gold-dark" />
              <h3 className="mt-3 text-lg font-bold">{m.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{m.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x grid gap-8 lg:grid-cols-2">
        <div className="card p-8">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-wine">
            <HeartHandshake className="size-7 text-gold-dark" /> 4. إدارة العلاقة مع العملاء (CRM)
          </h2>
          <ul className="mt-6 space-y-3">
            {crm.map((c) => (
              <li key={c} className="flex gap-3 leading-7">
                <span className="mt-2.5 size-2 shrink-0 rounded-full bg-gold" /> {c}
              </li>
            ))}
          </ul>
        </div>
        <div className="card p-8">
          <h2 className="flex items-center gap-3 text-2xl font-bold text-wine">
            <CreditCard className="size-7 text-gold-dark" /> 5. الدفع الإلكتروني
          </h2>
          <p className="mt-4 leading-8 text-ink/80">
            يوفّر المتجر محاكاة كاملة لعملية الدفع الإلكتروني بخمس وسائل تناسب السوق السعودي، مع التحقق من صحة بيانات
            البطاقة وإظهار حالة المعالجة ثم إصدار رقم طلب وفاتورة.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {['مدى', 'Visa / Mastercard', 'Apple Pay', 'تابي — اشترِ الآن وادفع لاحقاً', 'الدفع عند الاستلام'].map((m) => (
              <span key={m} className="rounded-full bg-sand px-4 py-2 text-sm font-medium">{m}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="container-x scroll-mt-24 py-20">
        <SectionTitle eyebrow="6" title="الجوانب الأمنية والخصوصية" subtitle="ثقة العميل هي رأس مال المتجر الإلكتروني" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {security.map((s) => (
            <div key={s.title} className="card flex gap-4 p-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-wine text-gold-light">
                <s.icon className="size-6" />
              </span>
              <div>
                <h3 className="font-bold">{s.title}</h3>
                <p className="mt-1 text-sm leading-7 text-muted">{s.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x">
        <div className="pattern-bg rounded-[2rem] bg-wine p-8 text-cream sm:p-12">
          <h2 className="flex items-center gap-3 text-3xl font-bold">
            <Sparkles className="size-8 text-gold" /> 7. توظيف الذكاء الاصطناعي التوليدي
          </h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ai.map((a) => (
              <div key={a.title} className="rounded-2xl border border-cream/15 bg-cream/5 p-5">
                <Bot className="size-7 text-gold-light" />
                <h3 className="mt-3 text-lg font-bold">{a.title}</h3>
                <p className="mt-1 text-sm leading-7 text-cream/75">{a.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 flex items-center gap-2 text-sm text-cream/60">
            <Database className="size-4" /> تم توثيق جميع الأدوات المستخدمة التزاماً بالأمانة الأكاديمية.
          </p>
        </div>
      </section>
    </>
  )
}
