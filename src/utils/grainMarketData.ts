export type GrainCommodityId = 'wheat' | 'paddy' | 'mustard' | 'bajra';
export type MarketRangeDays = 7 | 14 | 30;

export interface GrainCommodityMeta {
  id: GrainCommodityId;
  nameEn: string;
  nameHi: string;
  formLabel: string;
  gradeEn: string;
  gradeHi: string;
  accentColor: string;
  baseModalRate: number;
  dailyOffsets: readonly number[];
  spreadHalf: number;
}

export interface GrainPricePoint {
  isoDate: string;
  shortDate: string;
  modalPrice: number;
  lowPrice: number;
  highPrice: number;
  dailyChange: number;
}

export interface GrainMarketSummary {
  latestPrice: number;
  startPrice: number;
  netChange: number;
  changePercent: number;
  direction: 'up' | 'down' | 'flat';
  periodHigh: number;
  periodLow: number;
  periodAverage: number;
}

export const GRAIN_COMMODITIES: readonly GrainCommodityMeta[] = [
  {
    id: 'wheat',
    nameEn: 'Wheat',
    nameHi: 'गेहूँ',
    formLabel: 'Wheat (गेहूँ)',
    gradeEn: 'FAQ Milling Grade · ₹/Quintal',
    gradeHi: 'मिलिंग ग्रेड (FAQ) · ₹/क्विंटल',
    accentColor: '#b91c1c',
    baseModalRate: 2440,
    spreadHalf: 32,
    // 30 deterministic daily offsets (oldest -> latest) modelling realistic regional mandi movement
    dailyOffsets: [
      0, 12, 18, 6, -8, -15, -4, 14, 28, 22,
      10, 24, 38, 46, 35, 29, 44, 58, 52, 40,
      48, 65, 78, 70, 62, 74, 88, 82, 95, 108,
    ],
  },
  {
    id: 'paddy',
    nameEn: 'Paddy (Dhan)',
    nameHi: 'धान',
    formLabel: 'Paddy / Dhan (धान)',
    gradeEn: 'Common & 1509 Lot · ₹/Quintal',
    gradeHi: 'कॉमन व 1509 लॉट · ₹/क्विंटल',
    accentColor: '#ca8a04',
    baseModalRate: 2310,
    spreadHalf: 28,
    dailyOffsets: [
      18, 24, 15, 6, -5, -18, -24, -12, 4, 10,
      -2, -14, -20, -8, 6, 16, 22, 12, 2, -10,
      -4, 8, 19, 28, 20, 14, 26, 34, 29, 42,
    ],
  },
  {
    id: 'mustard',
    nameEn: 'Mustard (Sarson)',
    nameHi: 'सरसों',
    formLabel: 'Mustard / Sarson (सरसों)',
    gradeEn: '42% Oilseed Grade · ₹/Quintal',
    gradeHi: '42% तेल ग्रेड · ₹/क्विंटल',
    accentColor: '#15803d',
    baseModalRate: 5720,
    spreadHalf: 55,
    dailyOffsets: [
      -30, -15, 10, 35, 20, -10, -25, 5, 40, 65,
      50, 30, 55, 85, 110, 95, 75, 105, 130, 115,
      90, 125, 155, 140, 120, 145, 175, 160, 185, 210,
    ],
  },
  {
    id: 'bajra',
    nameEn: 'Bajra (Millet)',
    nameHi: 'बाजरा',
    formLabel: 'Bajra / Millet (बाजरा)',
    gradeEn: 'Clean Dry Lot · ₹/Quintal',
    gradeHi: 'सूखा साफ लॉट · ₹/क्विंटल',
    accentColor: '#1d4ed8',
    baseModalRate: 2540,
    spreadHalf: 30,
    dailyOffsets: [
      20, 28, 18, 10, 2, -10, -18, -6, 8, 16,
      12, 4, -8, -16, -24, -12, -4, 6, 14, 4,
      -6, -14, -20, -8, 2, 10, 4, -4, -12, -18,
    ],
  },
] as const;

const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'] as const;

function formatUtcShortDate(date: Date): string {
  const month = MONTHS_SHORT[date.getUTCMonth()];
  const day = String(date.getUTCDate()).padStart(2, '0');
  return `${day} ${month}`;
}

function formatUtcIsoDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getCommodityMeta(id: GrainCommodityId): GrainCommodityMeta {
  return GRAIN_COMMODITIES.find((c) => c.id === id) ?? GRAIN_COMMODITIES[0];
}

/**
 * Generates deterministic daily mandi price points over the trailing `rangeDays` (up to 30 days)
 * ending on `endDate` (UTC calendar day).
 */
export function getGrainMarketSeries(
  commodityId: GrainCommodityId,
  rangeDays: MarketRangeDays = 30,
  endDate: Date = new Date()
): GrainPricePoint[] {
  const meta = getCommodityMeta(commodityId);
  const fullOffsets = meta.dailyOffsets;
  const totalAvailable = fullOffsets.length;
  const count = Math.min(rangeDays, totalAvailable);
  const startIndex = totalAvailable - count;

  const anchorUtc = Date.UTC(
    endDate.getUTCFullYear(),
    endDate.getUTCMonth(),
    endDate.getUTCDate()
  );

  const points: GrainPricePoint[] = [];

  for (let i = 0; i < count; i++) {
    const offsetIdx = startIndex + i;
    const daysAgo = count - 1 - i;
    const pointDate = new Date(anchorUtc - daysAgo * 86_400_000);

    const modalPrice = meta.baseModalRate + fullOffsets[offsetIdx];
    const prevOffset = offsetIdx > 0 ? fullOffsets[offsetIdx - 1] : fullOffsets[offsetIdx];
    const prevModal = meta.baseModalRate + prevOffset;
    const dailyChange = modalPrice - prevModal;

    // Subtle deterministic intraday spread variation
    const spreadAdjust = ((offsetIdx * 7) % 11) - 5;
    const lowPrice = Math.max(100, modalPrice - meta.spreadHalf + spreadAdjust);
    const highPrice = modalPrice + meta.spreadHalf + spreadAdjust;

    points.push({
      isoDate: formatUtcIsoDate(pointDate),
      shortDate: formatUtcShortDate(pointDate),
      modalPrice,
      lowPrice: Math.min(lowPrice, modalPrice),
      highPrice: Math.max(highPrice, modalPrice),
      dailyChange,
    });
  }

  return points;
}

export function summarizeMarketTrend(series: readonly GrainPricePoint[]): GrainMarketSummary {
  if (series.length === 0) {
    return {
      latestPrice: 0,
      startPrice: 0,
      netChange: 0,
      changePercent: 0,
      direction: 'flat',
      periodHigh: 0,
      periodLow: 0,
      periodAverage: 0,
    };
  }

  const startPrice = series[0].modalPrice;
  const latestPrice = series[series.length - 1].modalPrice;
  const netChange = latestPrice - startPrice;
  const changePercent =
    startPrice > 0 ? Math.round((netChange / startPrice) * 1000) / 10 : 0;

  let periodHigh = series[0].modalPrice;
  let periodLow = series[0].modalPrice;
  let sum = 0;

  for (const pt of series) {
    if (pt.modalPrice > periodHigh) periodHigh = pt.modalPrice;
    if (pt.modalPrice < periodLow) periodLow = pt.modalPrice;
    sum += pt.modalPrice;
  }

  const periodAverage = Math.round(sum / series.length);
  const direction: GrainMarketSummary['direction'] =
    netChange > 0 ? 'up' : netChange < 0 ? 'down' : 'flat';

  return {
    latestPrice,
    startPrice,
    netChange,
    changePercent,
    direction,
    periodHigh,
    periodLow,
    periodAverage,
  };
}

export function formatInrPerQuintal(value: number): string {
  return `₹${Math.round(value).toLocaleString('en-IN')}`;
}
