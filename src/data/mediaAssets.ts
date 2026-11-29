import type { CategorySlug } from './businessData';

/**
 * Centralized photography registry.
 * Replace any file inside `public/images/` (or update paths below) when client on-site photos arrive.
 */
export const MEDIA_ASSETS = {
  heroHome: '/images/hero-indian-home.jpg',
  heroStructural: '/images/hero-structural-build.jpg',
  cementSupply: '/images/cement-supply.jpg',
  steelBarsAngles: '/images/steel-bars-angles.jpg',
  stoneAggregates: '/images/stone-aggregates.jpg',
  wiresFasteners: '/images/wires-fasteners.jpg',
  transportLogistics: '/images/transport-logistics.jpg',
  grainsTrading: '/images/grains-trading.jpg',
} as const;

export const CATEGORY_IMAGES: Record<CategorySlug, string> = {
  cement: MEDIA_ASSETS.cementSupply,
  'round-bars': MEDIA_ASSETS.steelBarsAngles,
  'galvanized-iron-wire': MEDIA_ASSETS.wiresFasteners,
  'stainless-steel-wire': MEDIA_ASSETS.wiresFasteners,
  'crushed-stone': MEDIA_ASSETS.stoneAggregates,
  pebbles: MEDIA_ASSETS.stoneAggregates,
  'metal-bolt': MEDIA_ASSETS.wiresFasteners,
  'iron-screw': MEDIA_ASSETS.wiresFasteners,
  'steel-screw': MEDIA_ASSETS.wiresFasteners,
};
