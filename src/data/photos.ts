/**
 * TEMPORARY IMAGES
 * Supplied by the client in chat: workerColumnRepair (17-11-2026, not used at the moment), the hero
 * "before" / "after" pair (29-11-2026; "before" cropped 1 px on the left, "after" 1 px on the right, so
 * the two line up pixel for pixel), areaConcreteRepair (29-11-2026, a light 1–2 px edge trimmed),
 * areaFloorsCoatings, areaWaterproofing, areaResearch, areaDrillingSawing and approachInspection
 * (all 29-11-2026).
 * All other images:
 * royalty-free stock photos (Unsplash License / Pexels License) used as illustration until
 * DD Contracting supplies its own site photos. None of them is a DD Contracting project.
 */
import workerColumnRepair from '../assets/images/worker-column-repair.webp';
import heroColumnsBefore from '../assets/images/hero-columns-before.webp';
import heroColumnsAfter from '../assets/images/hero-columns-after.webp';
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
import approachExecution from '../assets/images/approach-execution.jpg';
import approachInspection from '../assets/images/approach-inspection.webp';

/**
 * A tiny, slightly blurred copy of the hero "before" photo (160×90, about 1 kB), inlined in the HTML
 * as a data URL: the hero shows an image on the very first paint, before the real photo arrives.
 * Recreate it when the "before" photo changes (same aspect ratio, so both sit in the same place).
 */
export { default as heroColumnsBeforePlaceholder } from '../assets/images/hero-columns-before-placeholder.webp?inline';

export const photos = {
  workerColumnRepair,
  heroColumnsBefore,
  heroColumnsAfter,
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
  approachExecution,
  approachInspection,
};

/** Where each temporary image comes from, so it can be replaced deliberately later. */
export const photoSources: Record<keyof typeof photos, string> = {
  workerColumnRepair: 'Supplied by the client (chat, 17-11-2026)',
  heroColumnsBefore: 'Supplied by the client (chat, 29-11-2026)',
  heroColumnsAfter: 'Supplied by the client (chat, 29-11-2026)',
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
  approachExecution: 'https://unsplash.com/photos/bzzSg8hTKKY',
  approachInspection: 'Supplied by the client (chat, 29-11-2026)',
};
