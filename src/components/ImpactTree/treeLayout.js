/**
 * Harmony Tree Artwork & Marker Coordinate Configuration
 *
 * To replace the tree artwork:
 * 1. Place the new square/portrait artwork in `public/images/`
 * 2. Update `TREE_ARTWORK.src` and `TREE_ARTWORK.aspectRatio` below
 * 3. Adjust `MARKER_SLOTS` percentage coordinates (x: 0-100, y: 0-100) to align
 *    with the canopy branches of the new artwork.
 */

export const TREE_ARTWORK = {
  src: '/images/harmony-tree.jpg',
  alt: 'شجرة الأثر — هدى هارموني',
  aspectRatio: '1 / 1',
  width: 1024,
  height: 1024,
};

/**
 * Deterministic pool of luminous orb positions calibrated to `harmony-tree.jpg`.
 * `variant`: 'gold' | 'plum' — alternates warm golden light orbs and royal amethyst orbs.
 */
export const MARKER_SLOTS = [
  { id: 'slot-01', x: 50.0, y: 15.0, variant: 'gold', size: 'lg', delay: 0.0 },
  { id: 'slot-02', x: 34.5, y: 20.5, variant: 'plum', size: 'md', delay: 0.08 },
  { id: 'slot-03', x: 64.5, y: 20.5, variant: 'gold', size: 'md', delay: 0.14 },
  { id: 'slot-04', x: 44.0, y: 27.5, variant: 'gold', size: 'md', delay: 0.2 },
  { id: 'slot-05', x: 58.5, y: 27.5, variant: 'plum', size: 'md', delay: 0.26 },
  { id: 'slot-06', x: 24.5, y: 31.0, variant: 'gold', size: 'md', delay: 0.32 },
  { id: 'slot-07', x: 75.5, y: 31.0, variant: 'gold', size: 'md', delay: 0.38 },
  { id: 'slot-08', x: 35.0, y: 37.5, variant: 'plum', size: 'md', delay: 0.44 },
  { id: 'slot-09', x: 66.0, y: 38.0, variant: 'gold', size: 'md', delay: 0.5 },
  { id: 'slot-10', x: 19.0, y: 45.5, variant: 'plum', size: 'md', delay: 0.56 },
  { id: 'slot-11', x: 81.5, y: 45.5, variant: 'gold', size: 'md', delay: 0.62 },
  { id: 'slot-12', x: 28.0, y: 55.5, variant: 'gold', size: 'md', delay: 0.68 },
  // Additional pre-calibrated slots for future testimonials
  { id: 'slot-13', x: 72.5, y: 55.5, variant: 'plum', size: 'sm', delay: 0.72 },
  { id: 'slot-14', x: 42.0, y: 17.5, variant: 'gold', size: 'sm', delay: 0.76 },
  { id: 'slot-15', x: 57.5, y: 17.5, variant: 'plum', size: 'sm', delay: 0.8 },
  { id: 'slot-16', x: 27.5, y: 41.5, variant: 'gold', size: 'sm', delay: 0.84 },
  { id: 'slot-17', x: 73.0, y: 41.5, variant: 'plum', size: 'sm', delay: 0.88 },
  { id: 'slot-18', x: 50.0, y: 34.0, variant: 'gold', size: 'sm', delay: 0.92 },
];

/**
 * Resolves a deterministic marker slot for each testimonial without overlapping.
 * Preserves explicit `markerSlot` when valid and unclaimed, otherwise assigns the next free slot.
 */
export function assignMarkersToStories(stories) {
  const usedSlots = new Set();
  return stories.map((story, idx) => {
    let slotIndex =
      typeof story.markerSlot === 'number' &&
      story.markerSlot >= 0 &&
      story.markerSlot < MARKER_SLOTS.length &&
      !usedSlots.has(story.markerSlot)
        ? story.markerSlot
        : null;

    if (slotIndex === null) {
      slotIndex = MARKER_SLOTS.findIndex((_, i) => !usedSlots.has(i));
      if (slotIndex === -1) {
        slotIndex = idx % MARKER_SLOTS.length;
      }
    }

    usedSlots.add(slotIndex);
    return {
      ...story,
      slot: MARKER_SLOTS[slotIndex],
    };
  });
}
