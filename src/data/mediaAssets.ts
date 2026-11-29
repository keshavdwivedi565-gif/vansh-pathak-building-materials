import type { CategorySlug } from './businessData';

/**
 * Centralized photography registry (13 distinct architectural & product photographs).
 * Replace any file inside `public/images/` when client on-site photographs arrive.
 */
export const MEDIA_ASSETS = {
  heroHome: '/images/hero-indian-home.jpg',
  heroStructural: '/images/hero-structural-build.jpg',
  firmYardOverview: '/images/firm-yard-overview.jpg',
  sitePlanningDesk: '/images/site-planning-desk.jpg',
  cementSupply: '/images/cement-supply.jpg',
  steelBarsAngles: '/images/steel-bars-angles.jpg',
  steelWiresCoils: '/images/steel-wires-coils.jpg',
  stoneAggregates: '/images/stone-aggregates.jpg',
  naturalPebbles: '/images/natural-pebbles.jpg',
  wiresFasteners: '/images/wires-fasteners.jpg',
  metalBoltsScrews: '/images/metal-bolts-screws.jpg',
  transportLogistics: '/images/transport-logistics.jpg',
  grainsTrading: '/images/grains-trading.jpg',
} as const;

export const CATEGORY_IMAGES: Record<CategorySlug, string> = {
  cement: MEDIA_ASSETS.cementSupply,
  'round-bars': MEDIA_ASSETS.steelBarsAngles,
  'galvanized-iron-wire': MEDIA_ASSETS.steelWiresCoils,
  'stainless-steel-wire': MEDIA_ASSETS.wiresFasteners,
  'crushed-stone': MEDIA_ASSETS.stoneAggregates,
  pebbles: MEDIA_ASSETS.naturalPebbles,
  'metal-bolt': MEDIA_ASSETS.metalBoltsScrews,
  'iron-screw': MEDIA_ASSETS.metalBoltsScrews,
  'steel-screw': MEDIA_ASSETS.wiresFasteners,
};
