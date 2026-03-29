/**
 * PRESET_CATALOG
 * ─────────────────────────────────────────────────────────────────────────────
 * A curated list of OSM preset IDs with display metadata (icon, color).
 * The `id` maps directly to a path in the id-tagging-schema GitHub repo:
 *   https://raw.githubusercontent.com/openstreetmap/id-tagging-schema/main/data/presets/{id}.json
 *
 * To add more presets, simply add an entry here. The fetch service will
 * automatically resolve the correct GitHub Raw URL.
 */

export const PRESET_CATALOG = [
  // ── Amenity ────────────────────────────────────────────────────────────
  { id: 'amenity/cafe',               name: 'Café',              icon: '☕', color: '#92400e', bg: '#451a03' },
  { id: 'amenity/restaurant',         name: 'Restaurant',        icon: '🍽️', color: '#7c3aed', bg: '#2e1065' },
  { id: 'amenity/restaurant/pizza',   name: 'Pizza Restaurant',  icon: '🍕', color: '#dc2626', bg: '#450a0a' },
  { id: 'amenity/fast_food',          name: 'Fast Food',         icon: '🍟', color: '#b45309', bg: '#451a03' },
  { id: 'amenity/bar',                name: 'Bar',               icon: '🍺', color: '#1d4ed8', bg: '#1e3a8a' },
  { id: 'amenity/bank',               name: 'Bank',              icon: '🏦', color: '#0891b2', bg: '#0c4a6e' },
  { id: 'amenity/atm',                name: 'ATM',               icon: '💳', color: '#0891b2', bg: '#0c4a6e' },
  { id: 'amenity/hospital',           name: 'Hospital',          icon: '🏥', color: '#dc2626', bg: '#450a0a' },
  { id: 'amenity/pharmacy',           name: 'Pharmacy',          icon: '💊', color: '#16a34a', bg: '#052e16' },
  { id: 'amenity/clinic',             name: 'Clinic',            icon: '🩺', color: '#dc2626', bg: '#450a0a' },
  { id: 'amenity/school',             name: 'School',            icon: '🏫', color: '#d97706', bg: '#451a03' },
  { id: 'amenity/library',            name: 'Library',           icon: '📚', color: '#7c3aed', bg: '#2e1065' },
  { id: 'amenity/fuel',               name: 'Fuel Station',      icon: '⛽', color: '#db2777', bg: '#500724' },
  { id: 'amenity/parking',            name: 'Parking',           icon: '🅿️', color: '#2563eb', bg: '#1e3a8a' },
  { id: 'amenity/post_office',        name: 'Post Office',       icon: '📬', color: '#0891b2', bg: '#0c4a6e' },
  { id: 'amenity/police',             name: 'Police',            icon: '🚔', color: '#1d4ed8', bg: '#1e3a8a' },
  { id: 'amenity/fire_station',       name: 'Fire Station',      icon: '🚒', color: '#dc2626', bg: '#450a0a' },
  { id: 'amenity/toilets',            name: 'Toilets',           icon: '🚻', color: '#0891b2', bg: '#0c4a6e' },
  { id: 'amenity/place_of_worship',   name: 'Place of Worship',  icon: '🕌', color: '#7c3aed', bg: '#2e1065' },
  // ── Shop ───────────────────────────────────────────────────────────────
  { id: 'shop/supermarket',           name: 'Supermarket',       icon: '🛒', color: '#16a34a', bg: '#052e16' },
  { id: 'shop/bakery',                name: 'Bakery',            icon: '🥐', color: '#b45309', bg: '#451a03' },
  { id: 'shop/clothes',               name: 'Clothes',           icon: '👗', color: '#9333ea', bg: '#3b0764' },
  { id: 'shop/electronics',           name: 'Electronics',       icon: '💻', color: '#2563eb', bg: '#1e3a8a' },
  { id: 'shop/books',                 name: 'Bookshop',          icon: '📖', color: '#7c3aed', bg: '#2e1065' },
  { id: 'shop/hairdresser',           name: 'Hairdresser',       icon: '✂️', color: '#db2777', bg: '#500724' },
  // ── Tourism ────────────────────────────────────────────────────────────
  { id: 'tourism/hotel',              name: 'Hotel',             icon: '🏨', color: '#0284c7', bg: '#0c4a6e' },
  { id: 'tourism/museum',             name: 'Museum',            icon: '🏛️', color: '#6d28d9', bg: '#2e1065' },
  { id: 'tourism/attraction',         name: 'Attraction',        icon: '🎡', color: '#d97706', bg: '#451a03' },
  { id: 'tourism/camp_site',          name: 'Camp Site',         icon: '⛺', color: '#15803d', bg: '#052e16' },
  // ── Leisure ────────────────────────────────────────────────────────────
  { id: 'leisure/park',               name: 'Park',              icon: '🌳', color: '#15803d', bg: '#052e16' },
  { id: 'leisure/playground',         name: 'Playground',        icon: '🛝', color: '#d97706', bg: '#451a03' },
  { id: 'leisure/sports_centre',      name: 'Sports Centre',     icon: '🏟️', color: '#1d4ed8', bg: '#1e3a8a' },
  { id: 'leisure/swimming_pool',      name: 'Swimming Pool',     icon: '🏊', color: '#0891b2', bg: '#0c4a6e' },
  // ── Highway ────────────────────────────────────────────────────────────
  { id: 'highway/bus_stop',           name: 'Bus Stop',          icon: '🚌', color: '#1d4ed8', bg: '#1e3a8a' },
  { id: 'highway/crossing',           name: 'Crossing',          icon: '🚶', color: '#f59e0b', bg: '#451a03' },
  // ── Natural ────────────────────────────────────────────────────────────
  { id: 'natural/tree',               name: 'Tree',              icon: '🌲', color: '#15803d', bg: '#052e16' },
  { id: 'natural/water',              name: 'Water',             icon: '💧', color: '#0891b2', bg: '#0c4a6e' },
]

/**
 * Get catalog metadata for a given preset ID.
 * Returns undefined if the preset is not in the catalog.
 */
export const getCatalogEntry = (id) => PRESET_CATALOG.find(p => p.id === id)

/**
 * Group presets by their top-level category (first path segment).
 * e.g. { amenity: [...], shop: [...], tourism: [...] }
 */
export const groupByCategory = (presets) => {
  return presets.reduce((acc, preset) => {
    const category = preset.id.split('/')[0]
    ;(acc[category] = acc[category] || []).push(preset)
    return acc
  }, {})
}
