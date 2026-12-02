export type CategoryId = 'men' | 'women' | 'oud' | 'gifts'
export type Family = 'oriental' | 'floral' | 'fresh' | 'sweet'
export type Gender = 'men' | 'women' | 'unisex'
export type BottleShape = 'classic' | 'round' | 'tall' | 'oud' | 'burner' | 'gift'

export interface Size {
  label: string
  price: number
}

export interface Product {
  id: string
  name: string
  nameEn: string
  category: CategoryId
  family: Family
  gender: Gender
  sizes: Size[]
  oldPrice?: number
  short: string
  description: string
  notes: { top: string[]; heart: string[]; base: string[] }
  longevity: number // 1..5
  sillage: number // 1..5
  rating: number
  reviews: number
  bestseller?: boolean
  isNew?: boolean
  art: { shape: BottleShape; liquid: string; cap: string; bg: string }
}

export interface Category {
  id: CategoryId
  name: string
  description: string
  art: Product['art']
}

export const categories: Category[] = [
  {
    id: 'men',
    name: 'عطور رجالية',
    description: 'حضورٌ واثق بنفحات خشبية وجلدية',
    art: { shape: 'tall', liquid: '#3B2A4A', cap: '#C9A24B', bg: '#E8DCCB' },
  },
  {
    id: 'women',
    name: 'عطور نسائية',
    description: 'أنوثة راقية بلمسات زهرية ومسكية',
    art: { shape: 'round', liquid: '#D98A9E', cap: '#C9A24B', bg: '#F3E1E1' },
  },
  {
    id: 'oud',
    name: 'دهن العود والبخور',
    description: 'أصالة الشرق في كل قطرة وكل جمرة',
    art: { shape: 'oud', liquid: '#4A2412', cap: '#C9A24B', bg: '#E6D5BE' },
  },
  {
    id: 'gifts',
    name: 'مجموعات الهدايا',
    description: 'هدايا مُغلّفة بعناية لكل مناسبة',
    art: { shape: 'gift', liquid: '#5B1A2B', cap: '#C9A24B', bg: '#EFE0D0' },
  },
]

export const familyNames: Record<Family, string> = {
  oriental: 'شرقي خشبي',
  floral: 'زهري',
  fresh: 'منعش',
  sweet: 'دافئ حلو',
}

export const products: Product[] = [
  // ───────── رجالي ─────────
  {
    id: 'sultan-al-layl',
    name: 'سُلطان الليل',
    nameEn: 'Sultan Al Layl',
    category: 'men',
    family: 'oriental',
    gender: 'men',
    sizes: [
      { label: '50 مل', price: 290 },
      { label: '100 مل', price: 420 },
    ],
    short: 'عطر مسائي فخم بالعود الكمبودي والجلد',
    description:
      'عطرٌ للأمسيات المميزة، يفتتح بانتعاش البرغموت ودفء الفلفل الوردي، ثم ينساب إلى قلبٍ من الجلد الفاخر واللافندر، ليستقر على قاعدة عميقة من العنبر والعود الكمبودي. صُمّم لمن يترك أثراً لا يُنسى أينما حلّ.',
    notes: { top: ['برغموت', 'فلفل وردي'], heart: ['جلد', 'لافندر'], base: ['عنبر', 'عود كمبودي'] },
    longevity: 5,
    sillage: 4,
    rating: 4.9,
    reviews: 214,
    bestseller: true,
    art: { shape: 'tall', liquid: '#3B2A4A', cap: '#C9A24B', bg: '#E8DCCB' },
  },
  {
    id: 'rimal-al-dhahab',
    name: 'رِمال الذهب',
    nameEn: 'Rimal Al Dhahab',
    category: 'men',
    family: 'oriental',
    gender: 'unisex',
    sizes: [
      { label: '50 مل', price: 240 },
      { label: '100 مل', price: 340 },
    ],
    short: 'زعفران وهيل على خلفية من خشب الصندل',
    description:
      'مستوحى من غروب الشمس فوق كثبان الربع الخالي؛ يمزج الزعفران الثمين والهيل الدافئ مع نجيل الهند، ويختتم بخشب الصندل والمسك. عطر متوازن يناسب الرجل والمرأة على حدٍّ سواء.',
    notes: { top: ['زعفران', 'هيل'], heart: ['نجيل الهند', 'ورد'], base: ['خشب الصندل', 'مسك'] },
    longevity: 4,
    sillage: 4,
    rating: 4.8,
    reviews: 167,
    bestseller: true,
    art: { shape: 'classic', liquid: '#C9893A', cap: '#2B1D17', bg: '#F1E4CC' },
  },
  {
    id: 'faris',
    name: 'فارِس',
    nameEn: 'Faris',
    category: 'men',
    family: 'fresh',
    gender: 'men',
    sizes: [
      { label: '50 مل', price: 195 },
      { label: '100 مل', price: 290 },
    ],
    oldPrice: 340,
    short: 'انتعاش حمضي يومي يدوم معك',
    description:
      'رفيقك اليومي في العمل والرياضة؛ افتتاحية منعشة من الليمون والنعناع، وقلب عطري من المريمية وخشب الأرز، وقاعدة نظيفة من الفيتيفر والأمبروكسان. خفيف، أنيق، ومناسب لأجواء الخليج الحارة.',
    notes: { top: ['ليمون', 'نعناع'], heart: ['مريمية', 'خشب الأرز'], base: ['فيتيفر', 'أمبروكسان'] },
    longevity: 3,
    sillage: 3,
    rating: 4.6,
    reviews: 98,
    art: { shape: 'classic', liquid: '#3C6E86', cap: '#C9A24B', bg: '#DDE7EA' },
  },
  {
    id: 'waqar',
    name: 'وَقار',
    nameEn: 'Waqar',
    category: 'men',
    family: 'sweet',
    gender: 'men',
    sizes: [
      { label: '50 مل', price: 260 },
      { label: '100 مل', price: 380 },
    ],
    short: 'تبغ وفانيلا بلمسة من خشب الأرز',
    description:
      'عطر دافئ يعبّر عن الهيبة والرزانة؛ أوراق التبغ الذهبية تتعانق مع الفانيلا والتونكا، فوق قاعدة من خشب الأرز والعنبر. اختيار مثالي لليالي الشتاء والمناسبات الرسمية.',
    notes: { top: ['قرفة', 'برتقال مر'], heart: ['تبغ', 'فانيلا'], base: ['خشب الأرز', 'حبوب التونكا'] },
    longevity: 5,
    sillage: 4,
    rating: 4.7,
    reviews: 121,
    isNew: true,
    art: { shape: 'round', liquid: '#6B3A1F', cap: '#C9A24B', bg: '#EADBC8' },
  },

  // ───────── نسائي ─────────
  {
    id: 'ward-taif',
    name: 'ورد الطائف',
    nameEn: 'Ward Taif',
    category: 'women',
    family: 'floral',
    gender: 'women',
    sizes: [
      { label: '50 مل', price: 250 },
      { label: '100 مل', price: 360 },
    ],
    short: 'ورد طائفي أصيل بلمسة ليتشي ناعمة',
    description:
      'تحية لوردة الطائف الشهيرة؛ زيت الورد الطائفي المقطّر في قلب العطر، تحيط به نفحة ليتشي وبرغموت مشرقة، وتحتضنه قاعدة من المسك الأبيض والباتشولي. أنوثة كلاسيكية بروح سعودية.',
    notes: { top: ['ليتشي', 'برغموت'], heart: ['ورد طائفي', 'فاوانيا'], base: ['مسك أبيض', 'باتشولي'] },
    longevity: 4,
    sillage: 3,
    rating: 4.9,
    reviews: 243,
    bestseller: true,
    art: { shape: 'round', liquid: '#E39AAE', cap: '#C9A24B', bg: '#F6E3E5' },
  },
  {
    id: 'lulua',
    name: 'لؤلؤة',
    nameEn: 'Lulua',
    category: 'women',
    family: 'fresh',
    gender: 'women',
    sizes: [
      { label: '50 مل', price: 215 },
      { label: '100 مل', price: 310 },
    ],
    short: 'كمثرى وياسمين ومسك نظيف',
    description:
      'نقاء اللؤلؤ في زجاجة؛ تفتتح بالكمثرى الطازجة وزهر البرتقال، ويتفتح قلبها بالياسمين الأبيض، لتنتهي بمسك ناعم يشبه ملمس الحرير. مثالي للاستخدام اليومي والدوام.',
    notes: { top: ['كمثرى', 'زهر البرتقال'], heart: ['ياسمين', 'زنبق'], base: ['مسك أبيض', 'خشب الكشمير'] },
    longevity: 3,
    sillage: 3,
    rating: 4.7,
    reviews: 132,
    isNew: true,
    art: { shape: 'classic', liquid: '#EAD9C6', cap: '#C9A24B', bg: '#F5EEE6' },
  },
  {
    id: 'layali-yasmin',
    name: 'ليالي الياسمين',
    nameEn: 'Layali Yasmin',
    category: 'women',
    family: 'floral',
    gender: 'women',
    sizes: [
      { label: '50 مل', price: 240 },
      { label: '100 مل', price: 350 },
    ],
    oldPrice: 395,
    short: 'ياسمين ليلي وزهر البرتقال والعنبر',
    description:
      'عطرٌ يتفتّح مع غروب الشمس؛ ياسمين سامباك وزهرة البرتقال في قلبٍ أبيض ساحر، تحمله قاعدة دافئة من العنبر والفانيلا. يناسب السهرات والمناسبات العائلية.',
    notes: { top: ['ماندرين', 'زهر البرتقال'], heart: ['ياسمين سامباك', 'مسك الروم'], base: ['عنبر', 'فانيلا'] },
    longevity: 4,
    sillage: 4,
    rating: 4.8,
    reviews: 154,
    art: { shape: 'tall', liquid: '#F0CF7A', cap: '#5B1A2B', bg: '#F7EBCB' },
  },
  {
    id: 'makhmaliya',
    name: 'مَخمليّة',
    nameEn: 'Makhmaliya',
    category: 'women',
    family: 'sweet',
    gender: 'women',
    sizes: [
      { label: '50 مل', price: 310 },
      { label: '100 مل', price: 450 },
    ],
    short: 'ورد وعود وفانيلا — فخامة مخملية',
    description:
      'توقيع عَبَق الأشهر للمرأة؛ ورد دمشقي داكن يلتقي بالعود الناعم والفانيلا والبرالين، في تركيبة غنية ومخملية تدوم من الصباح حتى المساء. عطرٌ لا يمرّ دون سؤال: ما هذا العطر؟',
    notes: { top: ['توت أحمر', 'زعفران'], heart: ['ورد دمشقي', 'عود ناعم'], base: ['فانيلا', 'برالين'] },
    longevity: 5,
    sillage: 5,
    rating: 5.0,
    reviews: 289,
    bestseller: true,
    art: { shape: 'round', liquid: '#8E2C48', cap: '#C9A24B', bg: '#EEDADF' },
  },

  // ───────── عود وبخور ─────────
  {
    id: 'dahn-cambodi',
    name: 'دهن عود كمبودي ملكي',
    nameEn: 'Royal Cambodian Oud Oil',
    category: 'oud',
    family: 'oriental',
    gender: 'unisex',
    sizes: [
      { label: '3 مل', price: 390 },
      { label: '6 مل', price: 690 },
    ],
    short: 'دهن عود معتّق بنفحات عسلية وجلدية',
    description:
      'دهن عود طبيعي 100% مُعتّق لأكثر من سنتين، مستخلص من أشجار العود الكمبودية البرية. رائحة عسلية دافئة مع لمسات جلدية وخشبية، وثبات استثنائي يتجاوز اليوم الكامل. يُقدّم في قارورة كريستال مذهّبة.',
    notes: { top: ['عسل', 'فواكه مجففة'], heart: ['عود كمبودي'], base: ['جلد', 'خشب دافئ'] },
    longevity: 5,
    sillage: 5,
    rating: 4.9,
    reviews: 87,
    bestseller: true,
    art: { shape: 'oud', liquid: '#4A2412', cap: '#C9A24B', bg: '#E6D5BE' },
  },
  {
    id: 'dahn-hindi',
    name: 'دهن عود هندي',
    nameEn: 'Hindi Oud Oil',
    category: 'oud',
    family: 'oriental',
    gender: 'unisex',
    sizes: [
      { label: '3 مل', price: 310 },
      { label: '6 مل', price: 540 },
    ],
    short: 'عود هندي قوي بطابع حيواني دخاني',
    description:
      'لعشّاق العود الأصيل؛ دهن عود هندي من ولاية آسام بطابعه الدخاني العميق ولمساته الحيوانية الكلاسيكية. قطرة واحدة تكفي لتعطير يومك كاملاً.',
    notes: { top: ['دخان'], heart: ['عود هندي', 'جلد'], base: ['مسك', 'خشب'] },
    longevity: 5,
    sillage: 5,
    rating: 4.8,
    reviews: 64,
    art: { shape: 'oud', liquid: '#2A160A', cap: '#C9A24B', bg: '#E3D3BF' },
  },
  {
    id: 'maamoul-malaki',
    name: 'معمول عَبَق الملكي',
    nameEn: 'Royal Maamoul Bakhoor',
    category: 'oud',
    family: 'sweet',
    gender: 'unisex',
    sizes: [
      { label: '50 غ', price: 120 },
      { label: '100 غ', price: 210 },
    ],
    short: 'بخور معمول بالورد والعنبر والمسك',
    description:
      'معمول فاخر مصنوع يدوياً من نشارة العود المنقوعة بدهن الورد والعنبر والمسك. يملأ المجلس برائحة دافئة تدوم لساعات، ويعلق بالملابس والستائر. مثالي لاستقبال الضيوف.',
    notes: { top: ['ورد'], heart: ['عنبر', 'عود'], base: ['مسك', 'سكر محروق'] },
    longevity: 4,
    sillage: 5,
    rating: 4.8,
    reviews: 176,
    art: { shape: 'burner', liquid: '#7A2A3E', cap: '#C9A24B', bg: '#EFDFD0' },
  },
  {
    id: 'bakhoor-malaysi',
    name: 'عود ماليزي للتبخير',
    nameEn: 'Malaysian Oud Chips',
    category: 'oud',
    family: 'oriental',
    gender: 'unisex',
    sizes: [
      { label: '25 غ', price: 180 },
      { label: '50 غ', price: 330 },
    ],
    isNew: true,
    short: 'قطع عود طبيعية مختارة بعناية',
    description:
      'قطع عود ماليزي طبيعي درجة أولى، مختارة يدوياً لضمان نسبة دهن عالية. دخان ناعم بنفحات خشبية حلوة، يناسب المجالس والمناسبات والأعياد.',
    notes: { top: ['خشب حلو'], heart: ['عود ماليزي'], base: ['راتنج', 'دخان ناعم'] },
    longevity: 4,
    sillage: 4,
    rating: 4.7,
    reviews: 59,
    art: { shape: 'burner', liquid: '#3F0F1D', cap: '#C9A24B', bg: '#E8D8C4' },
  },

  // ───────── هدايا ─────────
  {
    id: 'eid-gift-set',
    name: 'مجموعة هدية العيد',
    nameEn: 'Eid Gift Set',
    category: 'gifts',
    family: 'oriental',
    gender: 'unisex',
    sizes: [{ label: 'صندوق كامل', price: 590 }],
    oldPrice: 720,
    short: 'عطر 50 مل + دهن عود 3 مل + معمول',
    description:
      'صندوق خشبي فاخر بلون العنّاب يضم: عطر «رمال الذهب» 50 مل، دهن عود كمبودي 3 مل، ومعمول عَبَق الملكي 50 غ، مع بطاقة إهداء مكتوبة بخط عربي. الهدية الأمثل لمعايدة من تحب.',
    notes: { top: ['زعفران', 'ورد'], heart: ['عود', 'عنبر'], base: ['مسك', 'صندل'] },
    longevity: 5,
    sillage: 4,
    rating: 4.9,
    reviews: 73,
    bestseller: true,
    art: { shape: 'gift', liquid: '#5B1A2B', cap: '#C9A24B', bg: '#EFE0D0' },
  },
  {
    id: 'her-gift-box',
    name: 'صندوق الإهداء النسائي',
    nameEn: 'Her Gift Box',
    category: 'gifts',
    family: 'floral',
    gender: 'women',
    sizes: [{ label: 'صندوق كامل', price: 520 }],
    short: 'مخملية 50 مل + معطر شعر + لوشن',
    description:
      'صندوق أنيق باللون الوردي العتيق يضم عطر «مخملية» 50 مل، ومعطّر شعر بنفس الرائحة 30 مل، ولوشن جسم معطّر 100 مل. تغليف فاخر وشريطة ذهبية.',
    notes: { top: ['توت أحمر'], heart: ['ورد دمشقي'], base: ['فانيلا', 'مسك'] },
    longevity: 4,
    sillage: 4,
    rating: 4.8,
    reviews: 48,
    isNew: true,
    art: { shape: 'gift', liquid: '#D98A9E', cap: '#C9A24B', bg: '#F5E2E4' },
  },
  {
    id: 'discovery-set',
    name: 'مجموعة الاكتشاف',
    nameEn: 'Discovery Set',
    category: 'gifts',
    family: 'fresh',
    gender: 'unisex',
    sizes: [{ label: '6 × 5 مل', price: 149 }],
    short: '6 عطور تجريبية — اكتشف عطرك قبل الشراء',
    description:
      'لا تعرف ماذا تختار؟ تضم المجموعة 6 عينات (5 مل لكل منها) من أشهر عطور عَبَق. وعند شراء أي عطر كامل لاحقاً يُخصم سعر المجموعة من طلبك عبر كود يصلك بالبريد.',
    notes: { top: ['تشكيلة متنوعة'], heart: ['زهري', 'خشبي'], base: ['شرقي', 'مسكي'] },
    longevity: 3,
    sillage: 3,
    rating: 4.7,
    reviews: 195,
    bestseller: true,
    art: { shape: 'gift', liquid: '#C9A24B', cap: '#5B1A2B', bg: '#F2E8D5' },
  },
  {
    id: 'national-day-set',
    name: 'هدية اليوم الوطني',
    nameEn: 'National Day Edition',
    category: 'gifts',
    family: 'oriental',
    gender: 'unisex',
    sizes: [{ label: 'إصدار محدود', price: 395 }],
    short: 'إصدار محدود: عطر «رمال الذهب» + مبخرة',
    description:
      'إصدار خاص احتفالاً باليوم الوطني السعودي؛ عطر «رمال الذهب» 100 مل في تغليف أخضر مذهّب، مع مبخرة كهربائية صغيرة و25 غ من العود الماليزي. كميات محدودة.',
    notes: { top: ['زعفران', 'هيل'], heart: ['عود'], base: ['صندل', 'مسك'] },
    longevity: 4,
    sillage: 4,
    rating: 4.8,
    reviews: 41,
    art: { shape: 'gift', liquid: '#1F5C3F', cap: '#C9A24B', bg: '#E1E9DF' },
  },
]

export const getProduct = (id: string) => products.find((p) => p.id === id)
export const minPrice = (p: Product) => Math.min(...p.sizes.map((s) => s.price))
export const categoryName = (id: CategoryId) => categories.find((c) => c.id === id)?.name ?? ''

/** نظام توصيات بسيط: يعطي نقاطاً للتشابه في التصنيف والعائلة العطرية والجنس والمكونات */
export function recommend(base: Product, limit = 4): Product[] {
  const baseNotes = new Set([...base.notes.top, ...base.notes.heart, ...base.notes.base])
  return products
    .filter((p) => p.id !== base.id)
    .map((p) => {
      let score = 0
      if (p.category === base.category) score += 3
      if (p.family === base.family) score += 2
      if (p.gender === base.gender || p.gender === 'unisex') score += 1
      for (const n of [...p.notes.top, ...p.notes.heart, ...p.notes.base]) if (baseNotes.has(n)) score += 1
      return { p, score: score + p.rating / 10 }
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((x) => x.p)
}
