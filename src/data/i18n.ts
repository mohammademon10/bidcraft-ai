import { Language } from '@/types/domain'

export const COPY = {
  en: {
    brand: 'BidCraft AI',
    tagline: 'AI Grant & RFP Response Automation Platform',
    demoModeBanner: 'Demo Simulation Mode (Local Seeded Data)',
    resetDemo: 'Reset Demo Data',
    activeRole: 'Role',
    heroTitle: 'Turn 50-page RFPs and grants into compliant, evidence-grounded winning proposals in hours—not weeks.',
    heroSubtitle:
      'Built for proposal managers and bid directors at mid-sized NGOs, engineering consultancies, and development contractors in Dhaka bidding on World Bank, UNDP, ADB, FCDO, JICA, and Bangladesh e-GP tenders.',
    startUserDemo: 'Start Guided User Demo',
    openWorkspace: 'Open Workspace',
    openAdminDemo: 'Admin Approval Queue',
    nav: {
      home: 'Home',
      app: 'Workspace',
      features: 'Features',
      demoUser: 'User Demo',
      demoAdmin: 'Admin Demo',
      admin: 'Admin',
      data: 'Data',
      security: 'Security',
      architecture: 'Architecture',
      presentation: 'Executive',
      pitchdeck: 'Pitch Deck',
      audit: 'Audit & Eval',
    },
  },
  bn: {
    brand: 'বিডক্রাফট এআই',
    tagline: 'এআই গ্র্যান্ট ও আরএফপি রেসপন্স অটোমেশন প্ল্যাটফর্ম',
    demoModeBanner: 'ডেমো সিমুলেশন মোড (লোকাল সিডেড ডেটা)',
    resetDemo: 'ডেমো ডেটা রিসেট',
    activeRole: 'ভূমিকা',
    heroTitle: '৫০ পৃষ্ঠার আরএফপি ও গ্র্যান্টকে কয়েক সপ্তাহের বদলে কয়েক ঘণ্টায় কমপ্লায়েন্ট, প্রমাণ-ভিত্তিক বিজয়ী প্রস্তাবে রূপান্তর করুন।',
    heroSubtitle:
      'বিশ্বব্যাংক, ইউএনডিপি, এডিবি, এফসিডিও, জাইকা এবং বাংলাদেশ ই-জিপি টেন্ডারে অংশ নেওয়া ঢাকার এনজিও, কনসালটেন্সি এবং ডেভেলপমেন্ট ঠিকাদারদের জন্য নির্মিত।',
    startUserDemo: 'গাইডেড ইউজার ডেমো শুরু করুন',
    openWorkspace: 'ওয়ার্কস্পেস খুলুন',
    openAdminDemo: 'অ্যাডমিন অনুমোদন কিউ',
    nav: {
      home: 'হোম',
      app: 'ওয়ার্কস্পেস',
      features: 'ফিচার',
      demoUser: 'ইউজার ডেমো',
      demoAdmin: 'অ্যাডমিন ডেমো',
      admin: 'অ্যাডমিন',
      data: 'ডেটা',
      security: 'নিরাপত্তা',
      architecture: 'আর্কিটেকচার',
      presentation: 'প্রেজেন্টেশন',
      pitchdeck: 'পিচ ডেক',
      audit: 'অডিট ও টেস্ট',
    },
  },
} as const

export function t(lang: Language) {
  return COPY[lang]
}
