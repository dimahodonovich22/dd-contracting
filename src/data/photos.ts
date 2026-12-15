/**
 * TEMPORARY IMAGES
 * Supplied by the client in chat: workerColumnRepair (17-11-2026, header of the concrete repair page), the hero
 * "before" / "after" pair (29-11-2026; "before" cropped 1 px on the left, "after" 1 px on the right, so
 * the two line up pixel for pixel), the car park floor "before" / "after" pair in the header of the
 * services page (29-11-2026; "before" cropped 1 px on the left and top, "after" 1 px on the right and
 * bottom; what remains is under 1 px), areaConcreteRepair (29-11-2026, a light 1–2 px edge trimmed),
 * areaFloorsCoatings, areaWaterproofing, areaResearch, areaDrillingSawing and approachInspection
 * (all 29-11-2026).
 * All other images:
 * royalty-free stock photos (Unsplash License / Pexels License) used as illustration until
 * DD Contracting supplies its own site photos. None of them is a DD Contracting project.
 */
import type { ImageMetadata } from 'astro';
import workerColumnRepair from '../assets/images/worker-column-repair.webp';
import heroColumnsBefore from '../assets/images/hero-columns-before.webp';
import heroColumnsAfter from '../assets/images/hero-columns-after.webp';
import heroCarParkFloorBefore from '../assets/images/hero-car-park-floor-before.webp';
import heroCarParkFloorAfter from '../assets/images/hero-car-park-floor-after.webp';
import areaConcreteRepair from '../assets/images/area-concrete-repair.webp';
import areaFloorsCoatings from '../assets/images/area-floors-coatings.webp';
import areaWaterproofing from '../assets/images/area-waterproofing.webp';
import areaResearch from '../assets/images/area-research.webp';
import areaDrillingSawing from '../assets/images/area-drilling-sawing.webp';
import areaSteel from '../assets/images/area-steel.jpg';
import areaGroundwork from '../assets/images/area-groundwork.jpg';
import workConcreteStructures from '../assets/images/work-concrete-structures.jpg';
import workCarParkFloor from '../assets/images/work-car-park-floor.jpg';
import workFacade from '../assets/images/work-facade.jpg';
import workConcreteCutting from '../assets/images/work-concrete-cutting.jpg';
import approachExecution from '../assets/images/approach-execution.jpg';
import approachInspection from '../assets/images/approach-inspection.webp';
import signSpallingConcrete from '../assets/images/sign-spalling-concrete.webp';
import signExposedReinforcement from '../assets/images/sign-exposed-reinforcement.webp';
import signRustStainsCracks from '../assets/images/sign-rust-stains-cracks.webp';
import signImpactDamage from '../assets/images/sign-impact-damage.webp';

/**
 * Tiny, slightly blurred copies of the "before" photos of a before/after pair (160×90, about 1 kB),
 * inlined in the HTML as data URLs: the header shows an image on the very first paint, before the
 * real photo arrives. Recreate one when its "before" photo changes (same aspect ratio, so both sit
 * in the same place).
 */
export { default as heroColumnsBeforePlaceholder } from '../assets/images/hero-columns-before-placeholder.webp?inline';
export { default as heroCarParkFloorBeforePlaceholder } from '../assets/images/hero-car-park-floor-before-placeholder.webp?inline';
/** The same for single header photos (same aspect ratio as each photo). */
export { default as workerColumnRepairPlaceholder } from '../assets/images/worker-column-repair-placeholder.webp?inline';
export { default as workConcreteStructuresPlaceholder } from '../assets/images/work-concrete-structures-placeholder.webp?inline';
export { default as signRustStainsCracksPlaceholder } from '../assets/images/sign-rust-stains-cracks-placeholder.webp?inline';
export { default as areaSteelPlaceholder } from '../assets/images/area-steel-placeholder.webp?inline';
export { default as workCarParkFloorPlaceholder } from '../assets/images/work-car-park-floor-placeholder.webp?inline';
export { default as areaFloorsCoatingsPlaceholder } from '../assets/images/area-floors-coatings-placeholder.webp?inline';
export { default as areaWaterproofingPlaceholder } from '../assets/images/area-waterproofing-placeholder.webp?inline';
export { default as workFacadePlaceholder } from '../assets/images/work-facade-placeholder.webp?inline';
export { default as heroCarParkFloorAfterPlaceholder } from '../assets/images/hero-car-park-floor-after-placeholder.webp?inline';
export { default as approachInspectionPlaceholder } from '../assets/images/approach-inspection-placeholder.webp?inline';
export { default as areaResearchPlaceholder } from '../assets/images/area-research-placeholder.webp?inline';
export { default as areaDrillingSawingPlaceholder } from '../assets/images/area-drilling-sawing-placeholder.webp?inline';
export { default as workConcreteCuttingPlaceholder } from '../assets/images/work-concrete-cutting-placeholder.webp?inline';
export { default as approachExecutionPlaceholder } from '../assets/images/approach-execution-placeholder.webp?inline';
export { default as areaGroundworkPlaceholder } from '../assets/images/area-groundwork-placeholder.webp?inline';
export { default as signSpallingConcretePlaceholder } from '../assets/images/sign-spalling-concrete-placeholder.webp?inline';

export const photos = {
  workerColumnRepair,
  heroColumnsBefore,
  heroColumnsAfter,
  heroCarParkFloorBefore,
  heroCarParkFloorAfter,
  areaConcreteRepair,
  areaFloorsCoatings,
  areaWaterproofing,
  areaResearch,
  areaDrillingSawing,
  areaSteel,
  areaGroundwork,
  workConcreteStructures,
  workCarParkFloor,
  workFacade,
  workConcreteCutting,
  approachExecution,
  approachInspection,
  /** Backgrounds of the "typical signs" cards. */
  signSpallingConcrete,
  /** White frame trimmed, mirrored horizontally at the client's request (722×455). */
  signExposedReinforcement,
  /** Stock photo, Unsplash License (1200×1799, portrait). */
  signRustStainsCracks,
  /** Small original (600×450, brickwork above the wall trimmed to 600×350): soft on large screens. */
  signImpactDamage,
};

/** Where each temporary image comes from, so it can be replaced deliberately later. */
export const photoSources: Record<keyof typeof photos, string> = {
  workerColumnRepair: 'Supplied by the client (chat, 17-11-2026)',
  heroColumnsBefore: 'Supplied by the client (chat, 29-11-2026)',
  heroColumnsAfter: 'Supplied by the client (chat, 29-11-2026)',
  heroCarParkFloorBefore: 'Supplied by the client (chat, 29-11-2026)',
  heroCarParkFloorAfter: 'Supplied by the client (chat, 29-11-2026)',
  areaConcreteRepair: 'Supplied by the client (chat, 29-11-2026)',
  areaFloorsCoatings: 'Supplied by the client (chat, 29-11-2026)',
  areaWaterproofing: 'Supplied by the client (chat, 29-11-2026)',
  areaResearch: 'Supplied by the client (chat, 29-11-2026)',
  areaDrillingSawing: 'Supplied by the client (chat, 29-11-2026)',
  areaSteel: 'https://unsplash.com/photos/T96azs3nDK0',
  areaGroundwork: 'https://unsplash.com/photos/HvvPceHYLOg',
  workConcreteStructures: 'https://unsplash.com/photos/L4gJ1Go7BmM',
  workCarParkFloor: 'https://unsplash.com/photos/2dHoPvX-OPM',
  workFacade: 'https://unsplash.com/photos/gIuwiRLL0TU',
  workConcreteCutting: 'https://unsplash.com/photos/t9eQm2y1tn8',
  approachExecution: 'https://unsplash.com/photos/bzzSg8hTKKY',
  signSpallingConcrete: 'Supplied by the client (chat, 29-11-2026)',
  signExposedReinforcement: 'Supplied by the client (chat, 29-11-2026)',
  signRustStainsCracks: 'https://unsplash.com/photos/YbCYUgBp9xQ (Annie Spratt, Unsplash License)',
  signImpactDamage: 'Supplied by the client (chat, 29-11-2026)',
  approachInspection: 'Supplied by the client (chat, 29-11-2026)',
};

export interface AreaPhoto {
  image: ImageMetadata;
  alt: string;
  /** CSS object-position, set near the subject so it works for wide cards and for squarer crops. */
  position: string;
}

/**
 * The photo of each service area, keyed by area slug. One source for the homepage cards and the
 * services overview, so a replaced photo changes everywhere at once.
 */
const areaPhotos: Record<string, AreaPhoto> = {
  'concrete-repair-strengthening': {
    image: areaConcreteRepair,
    alt: 'Worker in a hard hat smoothing fresh repair mortar onto a concrete wall with a steel trowel',
    position: '50% 40%',
  },
  'floors-coatings': {
    image: areaFloorsCoatings,
    alt: 'Worker in a respirator spreading a grey resin coating across a garage floor with a squeegee',
    position: '25% 50%',
  },
  'roofs-facades-waterproofing': {
    image: areaWaterproofing,
    alt: 'Roofers in hard hats laying and torching bituminous membrane across a large flat roof',
    position: '100% 50%',
  },
  'investigation-quality-control': {
    image: areaResearch,
    alt: 'Gloved hand on a pressure-type air meter used to test fresh concrete on site',
    position: '35% 50%',
  },
  'drilling-sawing-demolition': {
    image: areaDrillingSawing,
    alt: 'Diamond core drill mounted on a concrete wall, with a drilled-out core and a finished opening beside it',
    position: '40% 50%',
  },
  'steel-installation': {
    image: areaSteel,
    alt: 'Steel frame of a building under construction against a blue sky',
    position: '50% 50%',
  },
  'roads-groundwork': {
    image: areaGroundwork,
    alt: 'Excavator digging a foundation trench',
    position: '45% 50%',
  },
};

/** The photo of a service area; a missing one fails the build instead of leaving an empty frame. */
export function areaPhoto(slug: string): AreaPhoto {
  const photo = areaPhotos[slug];
  if (!photo) throw new Error(`No photo for service area: ${slug}`);
  return photo;
}
