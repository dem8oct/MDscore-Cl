import type { School, GradeBand } from '../types';

const regions = [
  { en: 'Riyadh', ar: 'الرياض' },
  { en: 'Makkah', ar: 'مكة' },
  { en: 'Madinah', ar: 'المدينة المنورة' },
  { en: 'Eastern Province', ar: 'المنطقة الشرقية' },
  { en: 'Asir', ar: 'عسير' },
  { en: 'Tabuk', ar: 'تبوك' },
  { en: 'Qassim', ar: 'القصيم' },
  { en: 'Hail', ar: 'حائل' },
];

const cities = [
  { en: 'Riyadh', ar: 'الرياض', region: 0 },
  { en: 'Jeddah', ar: 'جدة', region: 1 },
  { en: 'Makkah', ar: 'مكة', region: 1 },
  { en: 'Madinah', ar: 'المدينة المنورة', region: 2 },
  { en: 'Dammam', ar: 'الدمام', region: 3 },
  { en: 'Khobar', ar: 'الخبر', region: 3 },
  { en: 'Taif', ar: 'الطائف', region: 1 },
  { en: 'Abha', ar: 'أبها', region: 4 },
  { en: 'Tabuk', ar: 'تبوك', region: 5 },
  { en: 'Buraydah', ar: 'بريدة', region: 6 },
  { en: 'Hail', ar: 'حائل', region: 7 },
  { en: 'Yanbu', ar: 'ينبع', region: 2 },
  { en: 'Jazan', ar: 'جازان', region: 4 },
];

const schoolNames = [
  { en: 'Al-Noor International School', ar: 'مدرسة النور العالمية' },
  { en: 'Green Valley School', ar: 'مدرسة الوادي الأخضر' },
  { en: 'Al-Faisal Academy', ar: 'أكاديمية الفيصل' },
  { en: 'Bright Future School', ar: 'مدرسة المستقبل المشرق' },
  { en: 'Al-Andalus School', ar: 'مدرسة الأندلس' },
  { en: 'Excellence Academy', ar: 'أكاديمية التميز' },
  { en: 'Al-Rawdah School', ar: 'مدرسة الروضة' },
  { en: 'Pioneer International', ar: 'الرائد العالمية' },
  { en: 'Al-Majd School', ar: 'مدرسة المجد' },
  { en: 'Victory School', ar: 'مدرسة النصر' },
];

const getGrade = (score: number): GradeBand => {
  if (score >= 97) return 'A+';
  if (score >= 93) return 'A';
  if (score >= 89) return 'B+';
  if (score >= 85) return 'B';
  if (score >= 81) return 'C+';
  if (score >= 77) return 'C';
  if (score >= 65) return 'D';
  return 'F';
};

const generateSchool = (id: number): School => {
  const cityIndex = id % cities.length;
  const city = cities[cityIndex];
  const region = regions[city.region];
  const schoolName = schoolNames[id % schoolNames.length];

  // Generate varied scores
  const baseScore = 65 + Math.random() * 32; // 65-97
  const compliance = baseScore + (Math.random() - 0.5) * 10;
  const excellence = baseScore + (Math.random() - 0.5) * 10;
  const satisfaction = baseScore + (Math.random() - 0.5) * 10;

  // Calculate overall with default weights
  const overall = Math.round(
    (compliance * 0.5 + excellence * 0.3 + satisfaction * 0.2)
  );

  const stages: Array<'K-12' | 'Elementary' | 'Middle' | 'High'> = ['K-12', 'Elementary', 'Middle', 'High'];
  const genders: Array<'boys' | 'girls' | 'mixed'> = ['boys', 'girls', 'mixed'];
  const types: Array<'national' | 'international'> = ['national', 'international'];
  const ownership: Array<'owned' | 'rented'> = ['owned', 'rented'];
  const statuses: Array<'draft' | 'submitted' | 'under_review' | 'returned' | 'approved' | 'published'> = [
    'draft',
    'submitted',
    'under_review',
    'returned',
    'approved',
    'published',
  ];

  const now = new Date();
  const slaDays = Math.floor(Math.random() * 14) - 3; // -3 to 11 days
  const slaDue = new Date(now.getTime() + slaDays * 24 * 60 * 60 * 1000);

  return {
    id: `SCH-${String(id).padStart(4, '0')}`,
    name: `${schoolName.en} - ${city.en}`,
    nameAr: `${schoolName.ar} - ${city.ar}`,
    region: region.en,
    regionAr: region.ar,
    city: city.en,
    cityAr: city.ar,
    stage: stages[id % stages.length],
    gender: genders[id % genders.length],
    type: types[id % types.length],
    buildingOwnership: ownership[id % ownership.length],
    score: {
      overall: Math.max(0, Math.min(100, overall)),
      grade: getGrade(overall),
      domains: {
        compliance: Math.max(0, Math.min(100, Math.round(compliance))),
        excellence: Math.max(0, Math.min(100, Math.round(excellence))),
        satisfaction: Math.max(0, Math.min(100, Math.round(satisfaction))),
      },
    },
    status: statuses[id % statuses.length],
    slaDue: slaDue.toISOString(),
    createdAt: new Date(now.getTime() - Math.random() * 90 * 24 * 60 * 60 * 1000).toISOString(),
  };
};

export const mockSchools: School[] = Array.from({ length: 50 }, (_, i) => generateSchool(i + 1));
