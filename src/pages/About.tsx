import { Link } from 'react-router-dom'
import { Eye, Target, Heart, Leaf, Award, Users, ArrowLeft } from 'lucide-react'
import BottleArt from '../components/BottleArt'
import { PageHeader, SectionTitle } from '../components/ui'
import { getProduct } from '../data/products'
import { team, teamRoles } from '../data/content'
import { usePageMeta } from '../lib/utils'

const values = [
  { icon: Award, title: 'الأصالة', text: 'دهن عود طبيعي 100% ومكوّنات مختارة من مصادرها الأصلية.' },
  { icon: Heart, title: 'الشغف', text: 'كل عطر يمرّ بأكثر من 40 تجربة قبل أن يصل إليك.' },
  { icon: Leaf, title: 'الاستدامة', text: 'تغليف قابل لإعادة التدوير ومصادر عود مسؤولة.' },
  { icon: Users, title: 'العميل أولاً', text: 'خدمة عملاء على مدار الساعة ومساعد ذكي يرد فوراً.' },
]

export default function About() {
  usePageMeta('من نحن', 'تعرّف على قصة عَبَق — دار عطور عربية تجمع أصالة العود وروح العصر.')
  return (
    <>
      <PageHeader title="من نحن" subtitle="قصة دار عطور عربية وُلدت من شغف بالعود وحب للتفاصيل" />

      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <div>
          <span className="text-sm font-bold text-gold-dark">قصتنا</span>
          <h2 className="mt-2 text-4xl font-bold text-wine">عطرٌ يحكي، وأثرٌ يبقى</h2>
          <div className="mt-6 space-y-4 leading-8 text-ink/85">
            <p>
              بدأت «عَبَق» كفكرة بسيطة: أن يجد العميل العربي عطوراً فاخرة تعبّر عن هويته، بتجربة شراء رقمية سهلة وآمنة
              لا تقلّ فخامة عن زيارة أرقى محلات العطور.
            </p>
            <p>
              اسمنا مأخوذ من «العَبَق» — الرائحة الطيبة التي تملأ المكان وتبقى بعد رحيل صاحبها. ولهذا شعارنا: <b>«أثرٌ لا يُنسى»</b>.
            </p>
            <p>
              نصنع عطورنا بالتعاون مع خبراء عطور في المملكة، ونستورد دهن العود مباشرة من كمبوديا والهند وماليزيا، ونقدّمها
              عبر متجر إلكتروني متكامل يعتمد على الذكاء الاصطناعي في خدمة العملاء واختيار العطر المناسب.
            </p>
          </div>
        </div>
        <div className="relative">
          <div className="pattern-bg aspect-square rounded-[3rem] bg-wine" />
          <div className="absolute inset-0 flex items-end justify-center gap-2 p-10">
            {['dahn-cambodi', 'ward-taif', 'maamoul-malaki'].map((id) => (
              <BottleArt key={id} art={getProduct(id)!.art} plain className="w-1/3" />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-sand/60 py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          <div className="card bg-cream p-8">
            <Eye className="size-10 text-gold-dark" />
            <h3 className="mt-4 text-2xl font-bold text-wine">رؤيتنا</h3>
            <p className="mt-3 leading-8">أن نكون الوجهة الرقمية الأولى للعطور العربية الفاخرة في الخليج بحلول 2030.</p>
          </div>
          <div className="card bg-cream p-8">
            <Target className="size-10 text-gold-dark" />
            <h3 className="mt-4 text-2xl font-bold text-wine">رسالتنا</h3>
            <p className="mt-3 leading-8">
              تقديم عطور أصيلة بجودة عالية وأسعار عادلة، عبر تجربة تسوّق إلكترونية ذكية وآمنة تضع العميل في المركز.
            </p>
          </div>
        </div>
      </section>

      <section className="container-x py-20">
        <SectionTitle eyebrow="ما نؤمن به" title="قيمنا" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <div key={v.title} className="card p-6 text-center">
              <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-wine text-gold-light">
                <v.icon className="size-7" />
              </span>
              <h3 className="mt-4 text-xl font-bold">{v.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-x">
        <SectionTitle eyebrow="فريق المشروع" title="فريق العمل" subtitle="مشروع مقرر الأعمال الإلكترونية" />
        <div className="grid gap-5 md:grid-cols-3">
          {team.map((m) => (
            <div key={m.id} className="card flex flex-col items-center p-8 text-center">
              <span className="flex size-20 items-center justify-center rounded-full bg-gradient-to-br from-wine to-wine-light font-display text-3xl text-gold-light">
                {m.name[0]}
              </span>
              <h3 className="mt-4 text-xl font-bold">{m.name}</h3>
              <p className="mt-1 font-mono text-sm text-muted">{m.id}</p>
            </div>
          ))}
        </div>
        <ul className="card mx-auto mt-6 max-w-2xl space-y-2 p-6 text-center">
          {teamRoles.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ul>
        <div className="mt-12 text-center">
          <Link to="/products" className="btn-primary">
            اكتشف عطورنا <ArrowLeft className="size-4" />
          </Link>
        </div>
      </section>
    </>
  )
}
