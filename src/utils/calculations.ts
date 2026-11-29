import { PRODUCTS, BUSINESS_INFO, type ProductItem } from '../data/businessData';

export type ConstructionStage = 'slab' | 'brickwork' | 'plaster' | 'pcc' | 'steel-weight';
export type SlabThicknessInch = 4 | 5 | 6;
export type WallThicknessInch = 4.5 | 9;
export type PlasterThicknessMm = 12 | 15 | 20;
export type PccThicknessInch = 4 | 6;
export type SteelDiameterMm = 8 | 10 | 12 | 16 | 20;
export type CementBrandId = 'wonder-cement' | 'ultratech-cement';

export interface EstimateRow {
  product: ProductItem;
  quantity: number;
  unit: string;
  secondaryLabel?: string;
}

export interface ConstructionEstimateResult {
  stage: ConstructionStage;
  titleEn: string;
  titleHi: string;
  summaryMetricEn: string;
  summaryMetricHi: string;
  rows: EstimateRow[];
}

export interface EstimateInput {
  stage: ConstructionStage;
  areaSqFt: number;
  cementBrandId: CementBrandId;
  slabThickness?: SlabThicknessInch;
  wallThickness?: WallThicknessInch;
  plasterThickness?: PlasterThicknessMm;
  pccThickness?: PccThicknessInch;
  steelDiameterMm?: SteelDiameterMm;
  steelBarCount?: number;
}

export function clampNumber(value: number, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, value));
}

/**
 * Standard Indian civil-engineering quantity estimation (physical quantities only, zero prices).
 * Steel unit weight uses standard IS formula: (D^2 / 162) kg per meter for 12m standard bar length.
 */
export function calculateConstructionEstimate(input: EstimateInput): ConstructionEstimateResult {
  const cementProduct = PRODUCTS.find((p) => p.id === input.cementBrandId) ?? PRODUCTS[0];
  const rodsProduct = PRODUCTS.find((p) => p.id === 'iron-rods')!;
  const wireProduct = PRODUCTS.find((p) => p.id === 'iron-wire')!;
  const stoneProduct = PRODUCTS.find((p) => p.id === 'crushed-stone-item')!;

  if (input.stage === 'steel-weight') {
    const diameter = input.steelDiameterMm ?? 12;
    const barCount = Math.round(clampNumber(input.steelBarCount ?? 50, 1, 5000, 50));
    const kgPerMeter = (diameter * diameter) / 162;
    const totalLengthMeters = barCount * 12;
    const totalKg = Math.max(1, Math.ceil(kgPerMeter * totalLengthMeters));
    const totalQuintals = Number((totalKg / 100).toFixed(2));
    const bindingWireKg = Math.max(1, Math.ceil(totalKg * 0.01));

    return {
      stage: 'steel-weight',
      titleEn: `Steel Rod Weight (${diameter}mm × ${barCount} Bars of 12m)`,
      titleHi: `सरिया वजन गणना (${diameter}mm × ${barCount} पीस, 12 मीटर)`,
      summaryMetricEn: `${totalQuintals} Quintal (${totalKg} Kg)`,
      summaryMetricHi: `${totalQuintals} क्विंटल (${totalKg} किग्रा)`,
      rows: [
        {
          product: rodsProduct,
          quantity: totalKg,
          unit: 'Kg',
          secondaryLabel: `${totalQuintals} Quintal`,
        },
        {
          product: wireProduct,
          quantity: bindingWireKg,
          unit: 'Kg',
          secondaryLabel: '1% Rebar Tying',
        },
      ],
    };
  }

  const safeArea = clampNumber(input.areaSqFt, 50, 100000, 1000);

  if (input.stage === 'slab') {
    const thickness = input.slabThickness ?? 5;
    const thicknessRatio = thickness / 5;
    const bags = Math.max(1, Math.ceil(safeArea * 0.085 * thicknessRatio));
    const steelKg = Math.max(10, Math.ceil(safeArea * 0.9 * (0.85 + 0.15 * thicknessRatio)));
    const bindingWireKg = Math.max(1, Math.ceil(steelKg * 0.01));
    const aggregateCuFt = Math.max(10, Math.ceil(safeArea * 0.36 * thicknessRatio));

    return {
      stage: 'slab',
      titleEn: `RCC Roof Slab (${thickness}-inch Thickness)`,
      titleHi: `आरसीसी छत ढलाई (${thickness}-इंच मोटाई)`,
      summaryMetricEn: `${safeArea} Sq.Ft · ${bags} Bags`,
      summaryMetricHi: `${safeArea} वर्ग फुट · ${bags} बैग`,
      rows: [
        { product: cementProduct, quantity: bags, unit: 'Bags' },
        {
          product: rodsProduct,
          quantity: steelKg,
          unit: 'Kg',
          secondaryLabel: `${(steelKg / 100).toFixed(1)} Quintal`,
        },
        { product: wireProduct, quantity: bindingWireKg, unit: 'Kg' },
        { product: stoneProduct, quantity: aggregateCuFt, unit: 'Cu.Ft' },
      ],
    };
  }

  if (input.stage === 'brickwork') {
    const wall = input.wallThickness ?? 9;
    const bagsPerSqFt = wall === 4.5 ? 0.032 : 0.055;
    const bags = Math.max(1, Math.ceil(safeArea * bagsPerSqFt));
    return {
      stage: 'brickwork',
      titleEn: `Brickwork Masonry (${wall}-inch Wall)`,
      titleHi: `ईंट चिनाई (${wall}-इंच दीवार)`,
      summaryMetricEn: `${safeArea} Sq.Ft · ${bags} Bags`,
      summaryMetricHi: `${safeArea} वर्ग फुट · ${bags} बैग`,
      rows: [{ product: cementProduct, quantity: bags, unit: 'Bags' }],
    };
  }

  if (input.stage === 'plaster') {
    const coat = input.plasterThickness ?? 15;
    const coatFactor = coat / 15;
    const bags = Math.max(1, Math.ceil(safeArea * 0.018 * coatFactor));
    return {
      stage: 'plaster',
      titleEn: `Wall Plaster (${coat}mm Coat)`,
      titleHi: `दीवार प्लास्टर (${coat}mm परत)`,
      summaryMetricEn: `${safeArea} Sq.Ft · ${bags} Bags`,
      summaryMetricHi: `${safeArea} वर्ग फुट · ${bags} बैग`,
      rows: [{ product: cementProduct, quantity: bags, unit: 'Bags' }],
    };
  }

  const pccThick = input.pccThickness ?? 4;
  const pccRatio = pccThick / 4;
  const bags = Math.max(1, Math.ceil(safeArea * 0.045 * pccRatio));
  const aggregateCuFt = Math.max(10, Math.ceil(safeArea * 0.28 * pccRatio));
  return {
    stage: 'pcc',
    titleEn: `PCC Floor / Base (${pccThick}-inch Concrete)`,
    titleHi: `पीसीसी फर्श बेस (${pccThick}-इंच मोटाई)`,
    summaryMetricEn: `${safeArea} Sq.Ft · ${bags} Bags`,
    summaryMetricHi: `${safeArea} वर्ग फुट · ${bags} बैग`,
    rows: [
      { product: cementProduct, quantity: bags, unit: 'Bags' },
      { product: stoneProduct, quantity: aggregateCuFt, unit: 'Cu.Ft' },
    ],
  };
}

export interface TransportLoadInput {
  cementBags: number;
  steelQuintals: number;
  stoneLoads: number;
  needsDumperUnloading: boolean;
}

export interface TransportLoadPlan {
  cementKg: number;
  steelKg: number;
  stoneKg: number;
  totalKg: number;
  totalTons: number;
  vehicleClassEn: string;
  vehicleClassHi: string;
  unloadingNoteEn: string;
  unloadingNoteHi: string;
}

/**
 * Computes physical payload weight (zero pricing) to recommend the right dispatch vehicle class.
 * Standard weights: Cement bag = 50 kg, Steel = 100 kg/quintal, Standard stone load = 2500 kg.
 */
export function calculateTransportLoadPlan(input: TransportLoadInput): TransportLoadPlan {
  const bags = clampNumber(input.cementBags, 0, 2000, 0);
  const steelQ = clampNumber(input.steelQuintals, 0, 500, 0);
  const stoneL = clampNumber(input.stoneLoads, 0, 50, 0);

  const cementKg = Math.round(bags * 50);
  const steelKg = Math.round(steelQ * 100);
  const stoneKg = Math.round(stoneL * 2500);
  const totalKg = cementKg + steelKg + stoneKg;
  const totalTons = Number((totalKg / 1000).toFixed(2));

  if (totalKg === 0) {
    return {
      cementKg: 0,
      steelKg: 0,
      stoneKg: 0,
      totalKg: 0,
      totalTons: 0,
      vehicleClassEn: 'Select Load Quantities',
      vehicleClassHi: 'लोड मात्रा दर्ज करें',
      unloadingNoteEn: 'Enter cement bags, steel quintals, or stone loads to plan dispatch.',
      unloadingNoteHi: 'वाहन सुझाव हेतु सीमेंट बैग, सरिया क्विंटल या गिट्टी लोड दर्ज करें।',
    };
  }

  if (input.needsDumperUnloading || stoneL > 0) {
    const heavy = totalTons > 8;
    return {
      cementKg,
      steelKg,
      stoneKg,
      totalKg,
      totalTons,
      vehicleClassEn: heavy ? 'Heavy Multi-Axle Dumper / Tipper' : 'Hydraulic Dumper / Tipper',
      vehicleClassHi: heavy ? 'हैवी मल्टी-एक्सल डंपर / टिपर' : 'हाइड्रोलिक डंपर / टिपर',
      unloadingNoteEn: 'Hydraulic tipper unloading suited for crushed stone, pebbles & bulk site drops.',
      unloadingNoteHi: 'गिट्टी, पेबल्स और बल्क मटेरियल की तेज अनलोडिंग हेतु डंपर सुविधा।',
    };
  }

  if (totalTons <= 1.8) {
    return {
      cementKg,
      steelKg,
      stoneKg,
      totalKg,
      totalTons,
      vehicleClassEn: 'Light Commercial Pickup / Tempo',
      vehicleClassHi: 'लाइट पिकअप / टेम्पो',
      unloadingNoteEn: 'Fast local dispatch ideal for narrow streets and residential lanes.',
      unloadingNoteHi: 'संकीर्ण गलियों व घरेलू साइट के लिए तेज स्थानीय डिलीवरी।',
    };
  }

  if (totalTons <= 5.5) {
    return {
      cementKg,
      steelKg,
      stoneKg,
      totalKg,
      totalTons,
      vehicleClassEn: 'Tractor-Trolley / Medium 407 Carrier',
      vehicleClassHi: 'ट्रैक्टर-ट्रॉली / मीडियम 407 वाहन',
      unloadingNoteEn: 'Balanced capacity for mid-size house slabs, village roads, and mixed orders.',
      unloadingNoteHi: 'मध्यम निर्माण कार्य, ग्रामीण सड़कों और मिश्रित सामग्री लोड के लिए उपयुक्त।',
    };
  }

  return {
    cementKg,
    steelKg,
    stoneKg,
    totalKg,
    totalTons,
    vehicleClassEn: 'Heavy 6-Wheeler / 10-Wheeler Material Truck',
    vehicleClassHi: 'हैवी 6-व्हीलर / 10-व्हीलर मटेरियल ट्रक',
    unloadingNoteEn: 'Bulk construction dispatch for full-slab, institutional, or multi-ton orders.',
    unloadingNoteHi: 'बड़ी छत ढलाई, प्रोजेक्ट और बल्क टन भार के लिए हैवी ट्रक डिस्पैच।',
  };
}

export interface GrainLotInput {
  sackCount: number;
  sackWeightKg: 50 | 60 | 100;
}

export interface GrainLotCalculation {
  totalKg: number;
  totalQuintals: number;
  totalMetricTons: number;
}

export function calculateGrainLot(input: GrainLotInput): GrainLotCalculation {
  const sacks = clampNumber(input.sackCount, 0, 50000, 0);
  const totalKg = Math.round(sacks * input.sackWeightKg);
  const totalQuintals = Number((totalKg / 100).toFixed(2));
  const totalMetricTons = Number((totalKg / 1000).toFixed(3));
  return { totalKg, totalQuintals, totalMetricTons };
}

export function generateReferenceCode(prefix: 'TR' | 'GR' | 'SL'): string {
  const now = new Date();
  const stamp = `${String(now.getHours()).padStart(2, '0')}${String(now.getMinutes()).padStart(2, '0')}`;
  const rand = Math.floor(100 + Math.random() * 900);
  return `VPB-${prefix}-${stamp}${rand}`;
}

export function formatWhatsAppEstimate(
  estimate: ConstructionEstimateResult,
  extraMeta?: { name?: string; site?: string }
): string {
  const lines = [
    `Namaste ${BUSINESS_INFO.proprietor} ji (${BUSINESS_INFO.name}),`,
    `Material Quantity Estimate — ${estimate.titleEn}:`,
    ...estimate.rows.map(
      (r, idx) =>
        `${idx + 1}. ${r.product.name.en} [HSN ${r.product.hsnCode}] — ${r.quantity} ${r.unit}${
          r.secondaryLabel ? ` (${r.secondaryLabel})` : ''
        }`
    ),
    extraMeta?.name?.trim() ? `Name: ${extraMeta.name.trim()}` : '',
    extraMeta?.site?.trim() ? `Site: ${extraMeta.site.trim()}` : '',
  ].filter(Boolean);
  return lines.join('\n');
}
