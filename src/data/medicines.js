// بيانات أدوية المنصة (بيانات المنصة) لمنصة MedFind - محافظة أسيوط
// تنبيه: جميع حالات التوافر وأوقات التحديث هنا افتراضية لأغراض العرض فقط، وليست مخزوناً حقيقياً
// لا توجد أسعار أو جرعات أو توصيات علاجية غير متحققة

// حالات التوافر:
// "available"    => متوفر
// "unavailable"  => غير متوفر
// "needs_update" => يحتاج إلى تحديث

export const INITIAL_MEDICINES = [
  {
    id: "med-1",
    name: "Panadol",
    arabicName: "بنادول",
    activeIngredient: "باراسيتامول (Paracetamol)",
    category: "مسكنات وخافضات حرارة",
    form: "أقراص",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-1", status: "available", lastUpdated: "منذ 10 دقائق", updatedMinutesAgo: 10 },
      { pharmacyId: "ph-2", status: "available", lastUpdated: "منذ 25 دقيقة", updatedMinutesAgo: 25 },
      { pharmacyId: "ph-3", status: "available", lastUpdated: "منذ 40 دقيقة", updatedMinutesAgo: 40 },
      { pharmacyId: "ph-5", status: "needs_update", lastUpdated: "منذ 6 ساعات", updatedMinutesAgo: 360 },
      { pharmacyId: "ph-10", status: "available", lastUpdated: "منذ 5 دقائق", updatedMinutesAgo: 5 },
    ],
  },
  {
    id: "med-2",
    name: "Cataflam",
    arabicName: "كتافلام",
    activeIngredient: "ديكلوفيناك بوتاسيوم (Diclofenac potassium)",
    category: "مسكنات ومضادات التهاب",
    form: "أقراص",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-1", status: "available", lastUpdated: "منذ 20 دقيقة", updatedMinutesAgo: 20 },
      { pharmacyId: "ph-4", status: "available", lastUpdated: "منذ ساعة", updatedMinutesAgo: 60 },
      { pharmacyId: "ph-6", status: "unavailable", lastUpdated: "منذ 3 ساعات", updatedMinutesAgo: 180 },
      { pharmacyId: "ph-9", status: "available", lastUpdated: "منذ 15 دقيقة", updatedMinutesAgo: 15 },
    ],
  },
  {
    id: "med-3",
    name: "Augmentin",
    arabicName: "أوجمنتين",
    activeIngredient: "أموكسيسيلين / حمض كلافولانيك",
    category: "مضادات حيوية",
    form: "أقراص",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-1", status: "available", lastUpdated: "منذ 30 دقيقة", updatedMinutesAgo: 30 },
      { pharmacyId: "ph-2", status: "unavailable", lastUpdated: "منذ ساعتين", updatedMinutesAgo: 120 },
      { pharmacyId: "ph-10", status: "available", lastUpdated: "منذ 12 دقيقة", updatedMinutesAgo: 12 },
      { pharmacyId: "ph-12", status: "needs_update", lastUpdated: "منذ يوم", updatedMinutesAgo: 1440 },
    ],
  },
  {
    id: "med-4",
    name: "Concor",
    arabicName: "كونكور",
    activeIngredient: "بيسوبرولول (Bisoprolol)",
    category: "أدوية القلب والضغط",
    form: "أقراص",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-2", status: "available", lastUpdated: "منذ 18 دقيقة", updatedMinutesAgo: 18 },
      { pharmacyId: "ph-5", status: "available", lastUpdated: "منذ 45 دقيقة", updatedMinutesAgo: 45 },
      { pharmacyId: "ph-7", status: "available", lastUpdated: "منذ ساعتين", updatedMinutesAgo: 120 },
      { pharmacyId: "ph-9", status: "needs_update", lastUpdated: "منذ 8 ساعات", updatedMinutesAgo: 480 },
    ],
  },
  {
    id: "med-5",
    name: "Glucophage",
    arabicName: "جلوكوفاج",
    activeIngredient: "ميتفورمين (Metformin)",
    category: "أدوية السكري",
    form: "أقراص",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-1", status: "available", lastUpdated: "منذ 15 دقيقة", updatedMinutesAgo: 15 },
      { pharmacyId: "ph-3", status: "available", lastUpdated: "منذ 50 دقيقة", updatedMinutesAgo: 50 },
      { pharmacyId: "ph-8", status: "unavailable", lastUpdated: "منذ 4 ساعات", updatedMinutesAgo: 240 },
      { pharmacyId: "ph-10", status: "available", lastUpdated: "منذ 8 دقائق", updatedMinutesAgo: 8 },
    ],
  },
  {
    id: "med-6",
    name: "Brufen",
    arabicName: "بروفين",
    activeIngredient: "إيبوبروفين (Ibuprofen)",
    category: "مسكنات ومضادات التهاب",
    form: "أقراص",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-2", status: "available", lastUpdated: "منذ 35 دقيقة", updatedMinutesAgo: 35 },
      { pharmacyId: "ph-4", status: "available", lastUpdated: "منذ ساعة", updatedMinutesAgo: 60 },
      { pharmacyId: "ph-6", status: "available", lastUpdated: "منذ 55 دقيقة", updatedMinutesAgo: 55 },
    ],
  },
  {
    id: "med-7",
    name: "Zyrtec",
    arabicName: "زيرتك",
    activeIngredient: "سيتريزين (Cetirizine)",
    category: "مضادات حساسية",
    form: "أقراص",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-1", status: "needs_update", lastUpdated: "منذ 7 ساعات", updatedMinutesAgo: 420 },
      { pharmacyId: "ph-5", status: "available", lastUpdated: "منذ 22 دقيقة", updatedMinutesAgo: 22 },
      { pharmacyId: "ph-9", status: "available", lastUpdated: "منذ 30 دقيقة", updatedMinutesAgo: 30 },
    ],
  },
  {
    id: "med-8",
    name: "Nexium",
    arabicName: "نيكسيوم",
    activeIngredient: "إيسوميبرازول (Esomeprazole)",
    category: "الجهاز الهضمي",
    form: "أقراص",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-1", status: "available", lastUpdated: "منذ 40 دقيقة", updatedMinutesAgo: 40 },
      { pharmacyId: "ph-3", status: "unavailable", lastUpdated: "منذ 5 ساعات", updatedMinutesAgo: 300 },
      { pharmacyId: "ph-10", status: "available", lastUpdated: "منذ 14 دقيقة", updatedMinutesAgo: 14 },
    ],
  },
  {
    id: "med-9",
    name: "Voltaren",
    arabicName: "فولتارين",
    activeIngredient: "ديكلوفيناك (Diclofenac)",
    category: "مسكنات ومضادات التهاب",
    form: "غير محدد في بيانات العرض",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-2", status: "available", lastUpdated: "منذ 28 دقيقة", updatedMinutesAgo: 28 },
      { pharmacyId: "ph-7", status: "needs_update", lastUpdated: "منذ 9 ساعات", updatedMinutesAgo: 540 },
      { pharmacyId: "ph-12", status: "available", lastUpdated: "منذ 42 دقيقة", updatedMinutesAgo: 42 },
    ],
  },
  {
    id: "med-10",
    name: "Omeprazole",
    arabicName: "أوميبرازول",
    activeIngredient: "أوميبرازول (Omeprazole)",
    category: "الجهاز الهضمي",
    form: "كبسولات",
    strength: "",
    image: "",
    availability: [
      { pharmacyId: "ph-4", status: "available", lastUpdated: "منذ ساعة", updatedMinutesAgo: 60 },
      { pharmacyId: "ph-5", status: "available", lastUpdated: "منذ 19 دقيقة", updatedMinutesAgo: 19 },
      { pharmacyId: "ph-8", status: "available", lastUpdated: "منذ 3 ساعات", updatedMinutesAgo: 180 },
      { pharmacyId: "ph-11", status: "unavailable", lastUpdated: "منذ يوم", updatedMinutesAgo: 1440 },
    ],
  },
  {
    id: "med-11",
    name: "Euthyrox",
    arabicName: "إيوثيروكس",
    activeIngredient: "ليفوثيروكسين (Levothyroxine)",
    category: "أدوية الغدة الدرقية",
    form: "أقراص",
    strength: "",
    image: "",
    // حالة اختبار: متوفر في صيدلية واحدة فقط
    availability: [
      { pharmacyId: "ph-10", status: "available", lastUpdated: "منذ 9 دقائق", updatedMinutesAgo: 9 },
      { pharmacyId: "ph-1", status: "unavailable", lastUpdated: "منذ ساعتين", updatedMinutesAgo: 120 },
      { pharmacyId: "ph-2", status: "unavailable", lastUpdated: "منذ 3 ساعات", updatedMinutesAgo: 180 },
    ],
  },
  {
    id: "med-12",
    name: "Ventolin",
    arabicName: "فنتولين",
    activeIngredient: "سالبوتامول (Salbutamol)",
    category: "الجهاز التنفسي",
    form: "غير محدد في بيانات العرض",
    strength: "",
    image: "",
    // حالة اختبار: غير متوفر حالياً في النتائج الالنشطة
    availability: [
      { pharmacyId: "ph-1", status: "unavailable", lastUpdated: "منذ ساعة", updatedMinutesAgo: 60 },
      { pharmacyId: "ph-3", status: "unavailable", lastUpdated: "منذ 4 ساعات", updatedMinutesAgo: 240 },
      { pharmacyId: "ph-6", status: "needs_update", lastUpdated: "منذ يوم", updatedMinutesAgo: 1440 },
    ],
  },
];

// اقتراحات بحث النشطة تظهر عند عدم وجود نتيجة (ليست بدائل علاجية)
export const SEARCH_SUGGESTIONS = [
  "Panadol",
  "Augmentin",
  "Concor",
  "Glucophage",
  "Cataflam",
  "Zyrtec",
];

