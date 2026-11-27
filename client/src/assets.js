/**
 * OM Foods / Anmol — Centralized Assets Registry
 * Reference all static imagery from here so they can be easily swapped or migrated to CDN.
 */

export const ASSETS = {
  // Brand Logos
  logo: '/assets/anmol-logo.png',
  
  // Real packaging photos
  packFrontClean: '/assets/pack-front-clean.png',
  packOnTable: '/assets/pack-on-table.jpg',
  packBack1: '/assets/pack-back-1.jpg',
  packBack2: '/assets/pack-back-2.jpg',
  packLifestyle: '/assets/pack-lifestyle.jpg',
  packBulkBag: '/assets/pack-bulk-bag.jpg',
  artworkFlat: '/assets/artwork-flat.jpg',

  // Product Photo Slot Helper
  getProductImage: (slug, index = 1) => {
    if (slug === 'atta') {
      const attaImages = [
        '/assets/pack-front-clean.png',
        '/assets/pack-on-table.jpg',
        '/assets/pack-back-1.jpg',
        '/assets/pack-lifestyle.jpg'
      ]
      return attaImages[index - 1] || attaImages[0]
    }
    // Convention for other products: /assets/products/<slug>/<index>.jpg
    return `/assets/products/${slug}/${index}.jpg`
  },

  // Story / Process Photo Slot Helper
  getStoryImage: (key) => {
    // Falls back to slot convention under /assets/story/<key>.jpg
    return `/assets/story/${key}.jpg`
  }
}

export default ASSETS
