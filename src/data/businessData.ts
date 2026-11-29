export type Language = 'en' | 'hi';

export interface BilingualText {
  en: string;
  hi: string;
}

export type CategorySlug =
  | 'cement'
  | 'round-bars'
  | 'galvanized-iron-wire'
  | 'stainless-steel-wire'
  | 'crushed-stone'
  | 'pebbles'
  | 'metal-bolt'
  | 'iron-screw'
  | 'steel-screw';

export interface ProductCategory {
  slug: CategorySlug;
  name: BilingualText;
  hsnCode: string;
  verbatimSummary: string;
  summaryHi: string;
}

export interface ProductItem {
  id: string;
  categorySlug: CategorySlug;
  name: BilingualText;
  hsnCode: string;
  badge?: BilingualText;
  description: BilingualText;
  defaultUnit: string;
  allowedUnits: string[];
  keywords: string[];
}

export interface HsnRecord {
  code: string;
  verbatimDescription: string;
  shortTitle: BilingualText;
}

export const BUSINESS_INFO = {
  name: 'Vansh Pathak Building Material',
  nameHi: 'वंश पाठक बिल्डिंग मटेरियल',
  proprietor: 'Ashirwad Pathak',
  proprietorHi: 'आशीर्वाद पाठक',
  natureOfBusiness: 'Retailer',
  natureOfBusinessHi: 'रिटेलर (खुदरा एवं थोक आपूर्तिकर्ता)',
  legalStatus: 'Proprietorship',
  legalStatusHi: 'प्रोप्राइटरशिप फर्म',
  gstRegistrationYear: '2021',
  gstin: '09LXRPS7510J1ZG',
  yearsExperience: '6 yrs',
  plusCode: '3JVG+4QP',
  addressFull: '3JVG+4QP देहगवां, Padariya, Antar, Uttar Pradesh 243638',
  addressRegion: 'Sahaswan, Budaun, Uttar Pradesh',
  addressRegionHi: 'सहसवान, ज़िला बदायूँ, उत्तर प्रदेश',
  phoneRaw: '6398413737',
  phoneDisplay: '+91 6398413737',
  whatsappNumber: '916398413737',
  hoursEn: 'Opens 8:00 AM – Closes 8:00 PM • All 7 Days',
  hoursHi: 'सुबह 8:00 बजे – रात 8:00 बजे • सातों दिन खुला',
  openHourIst: 8,
  closeHourIst: 20,
  googlePlaceCid: '9719097095017355484',
  googleMapsPlaceUrl: 'https://maps.google.com/?cid=9719097095017355484',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=3JVG%2B4QP+%E0%A4%A6%E0%A5%87%E0%A4%B9%E0%A4%97%E0%A4%B5%E0%A4%BE%E0%A4%82%2C+Padariya%2C+Antar%2C+Uttar+Pradesh+243638',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=3JVG%2B4QP%20Padariya%2C%20Antar%2C%20Uttar%20Pradesh%20243638&t=&z=14&ie=UTF8&iwloc=&output=embed',
} as const;

export const AUTHORIZED_BRANDS = [
  {
    id: 'wonder-cement',
    name: 'Wonder Cement',
    nameHi: 'वंडर सीमेंट',
    role: {
      en: 'Authenticated & Trusted Dealer',
      hi: 'प्रमाणित एवं विश्वसनीय डीलर',
    },
    description: {
      en: 'Authorized dealership supply of genuine Wonder Cement for residential, commercial, and structural construction.',
      hi: 'आवासीय, व्यावसायिक एवं स्ट्रक्चरल निर्माण कार्यों हेतु असली वंडर सीमेंट की अधिकृत डीलरशिप आपूर्ति।',
    },
  },
  {
    id: 'ultratech-cement',
    name: 'UltraTech Cement',
    nameHi: 'अल्ट्राटेक सीमेंट',
    role: {
      en: 'Authenticated & Trusted Dealer',
      hi: 'प्रमाणित एवं विश्वसनीय डीलर',
    },
    description: {
      en: 'Authorized dealership supply of genuine UltraTech Cement for foundations, RCC slabs, columns, and masonry.',
      hi: 'नींव, आरसीसी छत, कॉलम और चिनाई कार्यों के लिए असली अल्ट्राटेक सीमेंट की अधिकृत डीलरशिप आपूर्ति।',
    },
  },
] as const;

export const CATEGORIES: ProductCategory[] = [
  {
    slug: 'cement',
    name: { en: 'Cement', hi: 'सीमेंट' },
    hsnCode: '2523',
    verbatimSummary:
      'Authenticated dealers of Wonder Cement and UltraTech Cement, also offering Calcium Aluminate Cement, Portland Cement and Slag Cement.',
    summaryHi:
      'वंडर सीमेंट और अल्ट्राटेक सीमेंट के प्रमाणित डीलर — साथ ही कैल्शियम एल्युमिनेट सीमेंट, पोर्टलैंड सीमेंट एवं स्लैग सीमेंट उपलब्ध।',
  },
  {
    slug: 'round-bars',
    name: { en: 'Round Bars', hi: 'राउंड बार्स एवं सरिया' },
    hsnCode: '7214',
    verbatimSummary:
      'Leading Retailer of Hot Rolled Bars, Hot Rolled Steel Angle Bar and Iron Rods from Sahaswan.',
    summaryHi:
      'सहसवान से हॉट रोल्ड बार्स, हॉट रोल्ड स्टील एंगल बार और आयरन रॉड्स (सरिया) के प्रमुख विक्रेता।',
  },
  {
    slug: 'galvanized-iron-wire',
    name: { en: 'Galvanized Iron Wire', hi: 'गैल्वनाइज्ड आयरन तार (GI)' },
    hsnCode: '7217',
    verbatimSummary:
      'Offering you a complete choice of products which include Galvanized Iron Wire, GI Stay Wire and Iron Wire.',
    summaryHi:
      'गैल्वनाइज्ड आयरन वायर, जीआई स्टे वायर और आयरन वायर की संपूर्ण श्रृंखला उपलब्ध।',
  },
  {
    slug: 'stainless-steel-wire',
    name: { en: 'Stainless Steel Wire', hi: 'स्टेनलेस स्टील तार' },
    hsnCode: '7217',
    verbatimSummary: 'Product range includes Stainless Steel Wire and Steel Wire.',
    summaryHi: 'स्टेनलेस स्टील वायर और स्टील वायर की उत्पाद श्रृंखला।',
  },
  {
    slug: 'crushed-stone',
    name: { en: 'Crushed Stone', hi: 'क्रश्ड स्टोन (गिट्टी)' },
    hsnCode: '2517',
    verbatimSummary: 'Prominent & Leading Retailer from Sahaswan, we offer Crushed Stone.',
    summaryHi: 'सहसवान के प्रमुख विक्रेता के रूप में निर्माण हेतु क्रश्ड स्टोन (गिट्टी) उपलब्ध।',
  },
  {
    slug: 'pebbles',
    name: { en: 'Pebbles', hi: 'पेबल्स एवं पत्थर' },
    hsnCode: '2517',
    verbatimSummary: 'Our product range includes a wide range of Pebbles and Pebble Stone.',
    summaryHi: 'पेबल्स और पेबल स्टोन की विस्तृत उत्पाद श्रृंखला।',
  },
  {
    slug: 'metal-bolt',
    name: { en: 'Metal Bolt', hi: 'मेटल बोल्ट एवं नट' },
    hsnCode: '7318',
    verbatimSummary:
      'Pioneers in the industry, we offer Iron Bolt, Iron Nut and Steel Bolt from India.',
    summaryHi: 'आयरन बोल्ट, आयरन नट और स्टील बोल्ट की विश्वसनीय हार्डवेयर श्रृंखला।',
  },
  {
    slug: 'iron-screw',
    name: { en: 'Iron Screw', hi: 'आयरन स्क्रू (लोहे के पेच)' },
    hsnCode: '7318',
    verbatimSummary: 'Offering you a complete choice of products which include Iron Screw.',
    summaryHi: 'निर्माण एवं फिटिंग कार्यों हेतु आयरन स्क्रू (लोहे के पेच) उपलब्ध।',
  },
  {
    slug: 'steel-screw',
    name: { en: 'Steel Screw', hi: 'स्टील स्क्रू (स्टील के पेच)' },
    hsnCode: '7318',
    verbatimSummary: 'Offering you a complete choice of products which include Steel Screws.',
    summaryHi: 'निर्माण एवं हार्डवेयर फिटिंग हेतु मजबूत स्टील स्क्रू उपलब्ध।',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'wonder-cement',
    categorySlug: 'cement',
    name: { en: 'Wonder Cement', hi: 'वंडर सीमेंट (Wonder Cement)' },
    hsnCode: '2523',
    badge: { en: 'Authorized Dealer', hi: 'अधिकृत डीलर' },
    description: {
      en: 'Authenticated dealership supply of Wonder Cement for RCC slabs, columns, brickwork, and plastering.',
      hi: 'आरसीसी छत, कॉलम, चिनाई और प्लास्टर के लिए प्रमाणित वंडर सीमेंट डीलरशिप आपूर्ति।',
    },
    defaultUnit: 'Bags',
    allowedUnits: ['Bags', 'Load'],
    keywords: ['wonder', 'cement', 'authorized', 'opc', 'ppc', 'bori'],
  },
  {
    id: 'ultratech-cement',
    categorySlug: 'cement',
    name: { en: 'UltraTech Cement', hi: 'अल्ट्राटेक सीमेंट (UltraTech Cement)' },
    hsnCode: '2523',
    badge: { en: 'Authorized Dealer', hi: 'अधिकृत डीलर' },
    description: {
      en: 'Authenticated dealership supply of UltraTech Cement for structural foundations, beams, slabs, and home building.',
      hi: 'नींव, बीम, छत एवं भवन निर्माण कार्यों के लिए प्रमाणित अल्ट्राटेक सीमेंट डीलरशिप आपूर्ति।',
    },
    defaultUnit: 'Bags',
    allowedUnits: ['Bags', 'Load'],
    keywords: ['ultratech', 'ultra tech', 'cement', 'authorized', 'bori'],
  },
  {
    id: 'calcium-aluminate-cement',
    categorySlug: 'cement',
    name: { en: 'Calcium Aluminate Cement', hi: 'कैल्शियम एल्युमिनेट सीमेंट' },
    hsnCode: '2523',
    description: {
      en: 'Aluminous cement under HSN 2523 for specialized civil and construction applications.',
      hi: 'विशेष निर्माण आवश्यकताओं हेतु HSN 2523 के अंतर्गत कैल्शियम एल्युमिनेट सीमेंट।',
    },
    defaultUnit: 'Bags',
    allowedUnits: ['Bags'],
    keywords: ['calcium', 'aluminate', 'aluminous', 'cement', '2523'],
  },
  {
    id: 'portland-cement',
    categorySlug: 'cement',
    name: { en: 'Portland Cement', hi: 'पोर्टलैंड सीमेंट' },
    hsnCode: '2523',
    description: {
      en: 'Portland cement for general concrete work, foundations, masonry, and plastering.',
      hi: 'सामान्य कंक्रीट, नींव, चिनाई और प्लास्टर कार्यों हेतु पोर्टलैंड सीमेंट।',
    },
    defaultUnit: 'Bags',
    allowedUnits: ['Bags', 'Load'],
    keywords: ['portland', 'opc', 'ppc', 'cement', '2523'],
  },
  {
    id: 'slag-cement',
    categorySlug: 'cement',
    name: { en: 'Slag Cement', hi: 'स्लैग सीमेंट' },
    hsnCode: '2523',
    description: {
      en: 'Slag cement under HSN 2523 suited for durable concrete and civil construction works.',
      hi: 'टिकाऊ कंक्रीट एवं सिविल निर्माण कार्यों हेतु HSN 2523 के अंतर्गत स्लैग सीमेंट।',
    },
    defaultUnit: 'Bags',
    allowedUnits: ['Bags', 'Load'],
    keywords: ['slag', 'psc', 'cement', '2523'],
  },
  {
    id: 'hot-rolled-bars',
    categorySlug: 'round-bars',
    name: { en: 'Hot Rolled Bars', hi: 'हॉट रोल्ड बार्स' },
    hsnCode: '7214',
    description: {
      en: 'Hot-rolled bars of iron and non-alloy steel (HSN 7214) for structural reinforcement and fabrication.',
      hi: 'स्ट्रक्चरल सुदृढ़ीकरण और फैब्रिकेशन हेतु लोहे एवं नॉन-अलॉय स्टील के हॉट रोल्ड बार्स।',
    },
    defaultUnit: 'Quintal',
    allowedUnits: ['Kg', 'Quintal', 'Ton', 'Pieces'],
    keywords: ['hot rolled', 'round bar', 'steel', 'bar', 'sariya', '7214'],
  },
  {
    id: 'hot-rolled-steel-angle-bar',
    categorySlug: 'round-bars',
    name: { en: 'Hot Rolled Steel Angle Bar', hi: 'हॉट रोल्ड स्टील एंगल बार' },
    hsnCode: '7214',
    description: {
      en: 'Hot-rolled steel angle bars for gates, trusses, frames, and structural support.',
      hi: 'गेट, ट्रस, फ्रेम और स्ट्रक्चरल सपोर्ट निर्माण हेतु हॉट रोल्ड स्टील एंगल बार।',
    },
    defaultUnit: 'Quintal',
    allowedUnits: ['Kg', 'Quintal', 'Pieces'],
    keywords: ['angle', 'steel angle', 'l angle', 'fabrication', '7214'],
  },
  {
    id: 'iron-rods',
    categorySlug: 'round-bars',
    name: { en: 'Iron Rods', hi: 'आयरन रॉड्स (सरिया)' },
    hsnCode: '7214',
    description: {
      en: 'Iron rods (Sariya) for RCC columns, beams, lintels, footings, and roof slabs.',
      hi: 'आरसीसी कॉलम, बीम, लिंटल, फुटिंग और छत ढलाई के लिए आयरन रॉड्स (सरिया)।',
    },
    defaultUnit: 'Quintal',
    allowedUnits: ['Kg', 'Quintal', 'Ton', 'Bundles'],
    keywords: ['iron rod', 'sariya', 'rod', 'tmt', 'rcc', '7214'],
  },
  {
    id: 'galvanized-iron-wire-item',
    categorySlug: 'galvanized-iron-wire',
    name: { en: 'Galvanized Iron Wire', hi: 'गैल्वनाइज्ड आयरन वायर (GI तार)' },
    hsnCode: '7217',
    description: {
      en: 'Galvanized iron wire (HSN 7217) for fencing, bundling, agricultural support, and construction binding.',
      hi: 'फेंसिंग, बाइंडिंग, कृषि कार्यों और निर्माण उपयोग हेतु गैल्वनाइज्ड आयरन वायर (GI तार)।',
    },
    defaultUnit: 'Kg',
    allowedUnits: ['Kg', 'Coils', 'Bundles'],
    keywords: ['gi wire', 'galvanized', 'wire', 'taar', 'fencing', '7217'],
  },
  {
    id: 'gi-stay-wire',
    categorySlug: 'galvanized-iron-wire',
    name: { en: 'GI Stay Wire', hi: 'जीआई स्टे वायर' },
    hsnCode: '7217',
    description: {
      en: 'Galvanized iron stay wire for pole anchoring, boundary bracing, and heavy tension support.',
      hi: 'पोल एंकरिंग, बाउंड्री सपोर्ट और तनाव सहन करने वाले कार्यों हेतु जीआई स्टे वायर।',
    },
    defaultUnit: 'Kg',
    allowedUnits: ['Kg', 'Coils', 'Bundles'],
    keywords: ['stay wire', 'gi stay', 'pole wire', '7217'],
  },
  {
    id: 'iron-wire',
    categorySlug: 'galvanized-iron-wire',
    name: { en: 'Iron Wire', hi: 'आयरन वायर (बाइंडिंग तार)' },
    hsnCode: '7217',
    description: {
      en: 'Iron wire for rebar tying, shuttering work, and general site utility.',
      hi: 'सरिया बांधने, शटरिंग और सामान्य साइट कार्यों हेतु आयरन वायर।',
    },
    defaultUnit: 'Kg',
    allowedUnits: ['Kg', 'Coils', 'Bundles'],
    keywords: ['iron wire', 'binding wire', 'taar', 'sariya binding', '7217'],
  },
  {
    id: 'stainless-steel-wire-item',
    categorySlug: 'stainless-steel-wire',
    name: { en: 'Stainless Steel Wire', hi: 'स्टेनलेस स्टील वायर' },
    hsnCode: '7217',
    description: {
      en: 'Stainless steel wire for durable tying, mesh, hardware, and fabrication work.',
      hi: 'टिकाऊ बाइंडिंग, जाली, हार्डवेयर और फैब्रिकेशन कार्यों हेतु स्टेनलेस स्टील वायर।',
    },
    defaultUnit: 'Kg',
    allowedUnits: ['Kg', 'Coils'],
    keywords: ['stainless', 'ss wire', 'steel wire', '7217'],
  },
  {
    id: 'steel-wire',
    categorySlug: 'stainless-steel-wire',
    name: { en: 'Steel Wire', hi: 'स्टील वायर' },
    hsnCode: '7217',
    description: {
      en: 'Steel wire under HSN 7217 for construction, industrial, and agricultural requirements.',
      hi: 'निर्माण, औद्योगिक एवं कृषि उपयोग हेतु HSN 7217 के अंतर्गत स्टील वायर।',
    },
    defaultUnit: 'Kg',
    allowedUnits: ['Kg', 'Coils', 'Bundles'],
    keywords: ['steel wire', 'taar', 'wire', '7217'],
  },
  {
    id: 'crushed-stone-item',
    categorySlug: 'crushed-stone',
    name: { en: 'Crushed Stone', hi: 'क्रश्ड स्टोन (गिट्टी)' },
    hsnCode: '2517',
    description: {
      en: 'Crushed stone (Gitti) under HSN 2517 for concrete mixes, foundations, RCC slabs, and road base work.',
      hi: 'कंक्रीट मिश्रण, नींव, आरसीसी छत और बेस कार्य हेतु HSN 2517 के अंतर्गत क्रश्ड स्टोन (गिट्टी)।',
    },
    defaultUnit: 'Load',
    allowedUnits: ['Cu.Ft', 'Load', 'Ton'],
    keywords: ['crushed stone', 'gitti', 'aggregate', 'concrete', 'stone', '2517'],
  },
  {
    id: 'pebbles-item',
    categorySlug: 'pebbles',
    name: { en: 'Pebbles', hi: 'पेबल्स' },
    hsnCode: '2517',
    description: {
      en: 'Natural pebbles under HSN 2517 for drainage beds, landscaping, and civil construction.',
      hi: 'ड्रेनेज बेड, लैंडस्केपिंग और सिविल निर्माण हेतु प्राकृतिक पेबल्स।',
    },
    defaultUnit: 'Load',
    allowedUnits: ['Bags', 'Cu.Ft', 'Load'],
    keywords: ['pebbles', 'bajri', 'gravel', 'stone', '2517'],
  },
  {
    id: 'pebble-stone',
    categorySlug: 'pebbles',
    name: { en: 'Pebble Stone', hi: 'पेबल स्टोन' },
    hsnCode: '2517',
    description: {
      en: 'Pebble stone for exterior paving, courtyards, water-percolation pits, and civil works.',
      hi: 'आंगन, बाहरी पेविंग, वाटर हार्वेस्टिंग पिट और निर्माण उपयोग हेतु पेबल स्टोन।',
    },
    defaultUnit: 'Load',
    allowedUnits: ['Bags', 'Cu.Ft', 'Load'],
    keywords: ['pebble stone', 'pathar', 'stone', '2517'],
  },
  {
    id: 'iron-bolt',
    categorySlug: 'metal-bolt',
    name: { en: 'Iron Bolt', hi: 'आयरन बोल्ट' },
    hsnCode: '7318',
    description: {
      en: 'Threaded iron bolts (HSN 7318) for structural joints, gates, agricultural implements, and fabrication.',
      hi: 'स्ट्रक्चरल जॉइंट, गेट, कृषि यंत्र और फैब्रिकेशन कार्यों हेतु थ्रेडेड आयरन बोल्ट।',
    },
    defaultUnit: 'Kg',
    allowedUnits: ['Kg', 'Pieces', 'Packets'],
    keywords: ['iron bolt', 'bolt', 'nut bolt', 'fastener', '7318'],
  },
  {
    id: 'iron-nut',
    categorySlug: 'metal-bolt',
    name: { en: 'Iron Nut', hi: 'आयरन नट' },
    hsnCode: '7318',
    description: {
      en: 'Iron nuts under HSN 7318 compatible with standard iron and steel bolts.',
      hi: 'मानक आयरन एवं स्टील बोल्ट्स के लिए उपयुक्त मजबूत आयरन नट।',
    },
    defaultUnit: 'Kg',
    allowedUnits: ['Kg', 'Pieces', 'Packets'],
    keywords: ['iron nut', 'nut', 'fastener', '7318'],
  },
  {
    id: 'steel-bolt',
    categorySlug: 'metal-bolt',
    name: { en: 'Steel Bolt', hi: 'स्टील बोल्ट' },
    hsnCode: '7318',
    description: {
      en: 'Steel bolts under HSN 7318 for heavy mechanical, structural, and hardware fastening.',
      hi: 'मैकेनिकल, स्ट्रक्चरल और हार्डवेयर फिटिंग हेतु मजबूत स्टील बोल्ट।',
    },
    defaultUnit: 'Kg',
    allowedUnits: ['Kg', 'Pieces', 'Packets'],
    keywords: ['steel bolt', 'bolt', 'fastener', '7318'],
  },
  {
    id: 'iron-screw-item',
    categorySlug: 'iron-screw',
    name: { en: 'Iron Screw', hi: 'आयरन स्क्रू (लोहे के पेच)' },
    hsnCode: '7318',
    description: {
      en: 'Iron screws under HSN 7318 for carpentry, doors, roofing sheets, and general construction.',
      hi: 'दरवाज़ों, लकड़ी के काम, शीट फिटिंग और सामान्य निर्माण हेतु आयरन स्क्रू।',
    },
    defaultUnit: 'Packets',
    allowedUnits: ['Packets', 'Boxes', 'Pieces', 'Kg'],
    keywords: ['iron screw', 'screw', 'pech', 'fastener', '7318'],
  },
  {
    id: 'steel-screws-item',
    categorySlug: 'steel-screw',
    name: { en: 'Steel Screws', hi: 'स्टील स्क्रू (स्टील के पेच)' },
    hsnCode: '7318',
    description: {
      en: 'Steel screws under HSN 7318 for metal fabrication, fixtures, doors, and hardware installation.',
      hi: 'मेटल फैब्रिकेशन, दरवाज़ों, हार्डवेयर और निर्माण फिटिंग हेतु मजबूत स्टील स्क्रू।',
    },
    defaultUnit: 'Packets',
    allowedUnits: ['Packets', 'Boxes', 'Pieces', 'Kg'],
    keywords: ['steel screw', 'steel screws', 'screw', 'pech', 'ss screw', '7318'],
  },
];

export const HSN_RECORDS: HsnRecord[] = [
  {
    code: '2517',
    shortTitle: {
      en: 'Pebbles, Gravel & Crushed Stone',
      hi: 'पेबल्स, बजरी एवं क्रश्ड स्टोन (गिट्टी)',
    },
    verbatimDescription:
      'Pebbles, gravel, broken or crushed stone, of a kind commonly used for concrete aggregates, for road metalling or for railway or other ballast, shingle and flint, whether or not heat-treated; macadam of slag, dross or similar industrial waste, whether or not incorporating the materials cited in the first part of the heading; tarred macadam; granules, chippings and powder, of stones of heading 2515 or 2516, whether or not heat-treated',
  },
  {
    code: '2523',
    shortTitle: {
      en: 'Portland, Aluminous & Slag Cements',
      hi: 'पोर्टलैंड, एल्युमिनस एवं स्लैग सीमेंट',
    },
    verbatimDescription:
      'Portland cement, aluminous cement, slag cement, supersulphate cement and similar hydraulic cements, whether or not coloured or in the form of clinkers',
  },
  {
    code: '7214',
    shortTitle: {
      en: 'Hot-Rolled Iron & Non-Alloy Steel Bars & Rods',
      hi: 'हॉट-रोल्ड आयरन एवं स्टील बार्स और रॉड्स',
    },
    verbatimDescription:
      'Other bars and rods of iron or non-alloy steel, not further worked than forged, hot-rolled, hot-drawn or hot-extruded, but including those twisted after rolling',
  },
  {
    code: '7217',
    shortTitle: {
      en: 'Wire of Iron or Non-Alloy Steel',
      hi: 'आयरन एवं नॉन-अलॉय स्टील तार',
    },
    verbatimDescription: 'Wire of iron or non-alloy steel',
  },
  {
    code: '7318',
    shortTitle: {
      en: 'Screws, Bolts, Nuts & Iron/Steel Fasteners',
      hi: 'स्क्रू, बोल्ट, नट एवं फास्टनर्स',
    },
    verbatimDescription:
      'Screws, bolts, nuts, coach-screws, screw hooks, rivets, cotters, cotter-pins, washers (including spring washers) and similar articles, of iron or steel',
  },
];

export function getStoreOpenStatus(now: Date = new Date()): {
  isOpen: boolean;
  istTimeFormatted: string;
  labelEn: string;
  labelHi: string;
} {
  const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
  const istTotalMinutes = (utcMinutes + 330) % (24 * 60);
  const istHour = Math.floor(istTotalMinutes / 60);
  const istMin = istTotalMinutes % 60;

  const isOpen = istHour >= BUSINESS_INFO.openHourIst && istHour < BUSINESS_INFO.closeHourIst;
  const period = istHour >= 12 ? 'PM' : 'AM';
  const hour12 = istHour % 12 === 0 ? 12 : istHour % 12;
  const minPadded = String(istMin).padStart(2, '0');
  const istTimeFormatted = `${hour12}:${minPadded} ${period} IST`;

  return {
    isOpen,
    istTimeFormatted,
    labelEn: isOpen
      ? 'Open Now • 8:00 AM – 8:00 PM (All 7 Days)'
      : 'Opens 8:00 AM • Open All 7 Days (8 AM – 8 PM)',
    labelHi: isOpen
      ? 'अभी खुला है • सुबह 8:00 – रात 8:00 (सातों दिन)'
      : 'सुबह 8:00 बजे खुलेगा • सातों दिन खुला (8 AM – 8 PM)',
  };
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
