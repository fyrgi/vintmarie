
import dress1 from '../assets/products/dress-001.jpg';
import dress11 from '../assets/products/blue-dress-1.jpeg';
import dress12 from '../assets/products/blue-dress-2.jpeg';
import dress13 from '../assets/products/blue-dress-3.jpeg';
import dress14 from '../assets/products/blue-dress-4.jpeg';
import dress2 from '../assets/products/dress-002.jpg';
import dress21 from '../assets/products/red-dress-dots-1.jpeg';
import dress22 from '../assets/products/red-dress-dots-2.jpeg';
import dress23 from '../assets/products/red-dress-dots-3.jpeg';
import dress24 from '../assets/products/red-dress-dots-4.jpeg';
import dress3 from '../assets/products/dress-003.jpg';
import dress4 from '../assets/products/dress-004.jpg';

import top1 from '../assets/products/top-001.jpg';
import top2 from '../assets/products/top-002.jpg';
import top3 from '../assets/products/top-003.jpg';
import top4 from '../assets/products/top-004.jpg';

import trousers1 from '../assets/products/trousers-001.jpg';
import trousers2 from '../assets/products/trousers-002.jpg';
import trousers3 from '../assets/products/trousers-003.jpg';
import trousers4 from '../assets/products/trousers-004.jpg';

import jacket1 from '../assets/products/jacket-001.jpg';
import jacket2 from '../assets/products/jacket-002.jpg';
import jacket3 from '../assets/products/jacket-003.jpg';
import jacket4 from '../assets/products/jacket-004.jpg';

import skirt1 from '../assets/products/skirt-001.jpg';
import skirt2 from '../assets/products/skirt-002.jpg';
import skirt3 from '../assets/products/skirt-003.jpg';
import skirt4 from '../assets/products/skirt-004.jpg';

// All values are fictional demonstration data.
// Prices are illustrative SEK values. Measurements are in centimetres.
// Materials, condition, stock, weights and policies are not verified.

export const product = [
  {
    products: [
      // DRESSES
      {
        id: 1,
        title: 'Blue Tiered Sundress',
        description: 'A blue sleeveless dress featuring a tiered skirt.',
        category: 'dresses',
        price: 449,
        discountPercentage: 5,
        stock: 0,
        tags: ['blue', 'sleeveless', 'tiered', 'summer', 'casual', 'featured'],
        era: '1970s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible signs of wear.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: 92,
            waist: 76,
            hips: 104,
            length: 95,
          },
        },
        sku: 'VTM-DRS-001',
        weight: 0.30,
        materialsAndCare: {
          materials: 'Cotton (illustrative)',
          careInstructions: ['Machine wash at 30°C', 'Wash with similar colours', 'Air dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [dress1, dress11, dress12, dress13, dress14],
        thumbnail: dress1,
      },
      {
        id: 2,
        title: 'Red Polka-Dot Dress',
        description: 'A red sleeveless dress featuring a polka-dot pattern.',
        category: 'dresses',
        price: 399,
        discountPercentage: 0,
        stock: 2,
        tags: ['red', 'polka-dot', 'sleeveless', 'patterned', 'casual'],
        era: '1960s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible damage.',
        },
        size: {
          tagged: 'S',
          estimatedModern: 'S',
          measurementsCm: {
            bust: 88,
            waist: 70,
            hips: 98,
            length: 90,
          },
        },
        sku: 'VTM-DRS-002',
        weight: 0.28,
        materialsAndCare: {
          materials: 'Polyester (illustrative)',
          careInstructions: ['Machine wash at 30°C', 'Wash inside out', 'Do not bleach'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [dress2, dress21, dress22, dress23, dress24],
        thumbnail: dress2,
      },
      {
        id: 3,
        title: 'Coral Sleeveless Dress',
        description: 'A coral-pink sleeveless dress with a pleated skirt.',
        category: 'dresses',
        price: 499,
        discountPercentage: 0,
        stock: 4,
        tags: ['coral', 'pink', 'pleated', 'sleeveless', 'summer'],
        era: '1980s',
        condition: {
          grade: 'B',
          note: 'Mockup condition: very good. Minor signs of previous use.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: 94,
            waist: 78,
            hips: 106,
            length: 96,
          },
        },
        sku: 'VTM-DRS-003',
        weight: 0.32,
        materialsAndCare: {
          materials: 'Viscose blend (illustrative)',
          careInstructions: ['Gentle wash at 30°C', 'Use mild detergent', 'Hang to dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [dress3],
        thumbnail: dress3,
      },
      {
        id: 4,
        title: 'Yellow Patterned Dress',
        description: 'A yellow sleeveless dress featuring an all-over pattern.',
        category: 'dresses',
        price: 429,
        discountPercentage: 15,
        stock: 2,
        tags: ['yellow', 'patterned', 'sleeveless', 'summer', 'colourful', 'featured'],
        era: '1970s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible signs of wear.',
        },
        size: {
          tagged: 'L',
          estimatedModern: 'L',
          measurementsCm: {
            bust: 100,
            waist: 84,
            hips: 112,
            length: 98,
          },
        },
        sku: 'VTM-DRS-004',
        weight: 0.31,
        materialsAndCare: {
          materials: 'Cotton blend (illustrative)',
          careInstructions: ['Machine wash at 30°C', 'Wash with similar colours', 'Air dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [dress4],
        thumbnail: dress4,
      },

      // TOPS
      {
        id: 5,
        title: 'White Button-Up Shirt',
        description: 'A classic white long-sleeve button-up shirt.',
        category: 'tops',
        price: 349,
        discountPercentage: 0,
        stock: 5,
        tags: ['white', 'button-up', 'long-sleeve', 'classic', 'casual'],
        era: '1990s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible marks or damage.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: 96,
            waist: 90,
            hips: 100,
            length: 68,
          },
        },
        sku: 'VTM-TOP-001',
        weight: 0.25,
        materialsAndCare: {
          materials: 'Cotton (illustrative)',
          careInstructions: ['Machine wash at 40°C', 'Iron at medium temperature', 'Wash with whites'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [top1],
        thumbnail: top1,
      },
      {
        id: 6,
        title: 'Ivory Blouse',
        description: 'An ivory long-sleeve blouse.',
        category: 'tops',
        price: 379,
        discountPercentage: 6,
        stock: 3,
        tags: ['ivory', 'blouse', 'long-sleeve', 'elegant', 'neutral'],
        era: '1980s',
        condition: {
          grade: 'B',
          note: 'Mockup condition: very good. Minor signs of previous use.',
        },
        size: {
          tagged: 'S',
          estimatedModern: 'S',
          measurementsCm: {
            bust: 90,
            waist: 82,
            hips: 96,
            length: 62,
          },
        },
        sku: 'VTM-TOP-002',
        weight: 0.20,
        materialsAndCare: {
          materials: 'Viscose (illustrative)',
          careInstructions: ['Gentle wash at 30°C', 'Do not tumble dry', 'Iron at low temperature'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [top2],
        thumbnail: top2,
      },
      {
        id: 7,
        title: 'White Collared Blouse',
        description: 'A white collared blouse.',
        category: 'tops',
        price: 329,
        discountPercentage: 0,
        stock: 4,
        tags: ['white', 'collared', 'blouse', 'minimalist', 'classic'],
        era: '2000s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible signs of wear.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: 94,
            waist: 86,
            hips: 100,
            length: 64,
          },
        },
        sku: 'VTM-TOP-003',
        weight: 0.22,
        materialsAndCare: {
          materials: 'Cotton blend (illustrative)',
          careInstructions: ['Machine wash at 30°C', 'Wash with similar colours', 'Iron at medium temperature'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [top3],
        thumbnail: top3,
      },
      {
        id: 8,
        title: 'Black Short-Sleeve T-Shirt',
        description: 'A simple black short-sleeve T-shirt.',
        category: 'tops',
        price: 199,
        discountPercentage: 0,
        stock: 6,
        tags: ['black', 't-shirt', 'short-sleeve', 'basic', 'casual'],
        era: '1990s',
        condition: {
          grade: 'B',
          note: 'Mockup condition: very good. Light signs of previous use.',
        },
        size: {
          tagged: 'L',
          estimatedModern: 'L',
          measurementsCm: {
            bust: 104,
            waist: 100,
            hips: 106,
            length: 70,
          },
        },
        sku: 'VTM-TOP-004',
        weight: 0.18,
        materialsAndCare: {
          materials: 'Cotton (illustrative)',
          careInstructions: ['Machine wash at 30°C', 'Wash inside out', 'Do not bleach'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [top4],
        thumbnail: top4,
      },

      // TROUSERS
      {
        id: 9,
        title: 'Beige Flared Trousers',
        description: 'A pair of beige flared trousers.',
        category: 'trousers',
        price: 449,
        discountPercentage: 5,
        stock: 3,
        tags: ['beige', 'flared', 'trousers', 'high-waisted', 'casual'],
        era: '1970s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible signs of wear.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: null,
            waist: 76,
            hips: 100,
            length: 104,
          },
        },
        sku: 'VTM-TRS-001',
        weight: 0.45,
        materialsAndCare: {
          materials: 'Polyester blend (illustrative)',
          careInstructions: ['Machine wash at 30°C', 'Wash with similar colours', 'Hang to dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [trousers1],
        thumbnail: trousers1,
      },
      {
        id: 10,
        title: 'White Wide-Leg Trousers',
        description: 'A pair of white wide-leg trousers.',
        category: 'trousers',
        price: 479,
        discountPercentage: 0,
        stock: 2,
        tags: ['white', 'wide-leg', 'trousers', 'minimalist', 'summer'],
        era: '1990s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible marks or damage.',
        },
        size: {
          tagged: 'S',
          estimatedModern: 'S',
          measurementsCm: {
            bust: null,
            waist: 70,
            hips: 96,
            length: 102,
          },
        },
        sku: 'VTM-TRS-002',
        weight: 0.42,
        materialsAndCare: {
          materials: 'Linen blend (illustrative)',
          careInstructions: ['Gentle wash at 30°C', 'Wash with whites', 'Air dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [trousers2],
        thumbnail: trousers2,
      },
      {
        id: 11,
        title: 'Black Flared Trousers',
        description: 'A pair of black flared trousers.',
        category: 'trousers',
        price: 429,
        discountPercentage: 0,
        stock: 4,
        tags: ['black', 'flared', 'trousers', 'classic', 'versatile'],
        era: '1980s',
        condition: {
          grade: 'B',
          note: 'Mockup condition: very good. Minor signs of previous use.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: null,
            waist: 76,
            hips: 102,
            length: 105,
          },
        },
        sku: 'VTM-TRS-003',
        weight: 0.46,
        materialsAndCare: {
          materials: 'Polyester and elastane blend (illustrative)',
          careInstructions: ['Machine wash at 30°C', 'Wash inside out', 'Do not tumble dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [trousers3],
        thumbnail: trousers3,
      },
      {
        id: 12,
        title: 'Dark Denim Jeans',
        description: 'A pair of dark blue denim jeans.',
        category: 'trousers',
        price: 499,
        discountPercentage: 0,
        stock: 3,
        tags: ['dark-blue', 'denim', 'jeans', 'casual', 'classic'],
        era: '2000s',
        condition: {
          grade: 'B',
          note: 'Mockup condition: very good. Light denim wear.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: null,
            waist: 78,
            hips: 102,
            length: 106,
          },
        },
        sku: 'VTM-TRS-004',
        weight: 0.65,
        materialsAndCare: {
          materials: 'Cotton denim (illustrative)',
          careInstructions: ['Wash inside out at 30°C', 'Wash with dark colours', 'Air dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [trousers4],
        thumbnail: trousers4,
      },

      // JACKETS
      {
        id: 13,
        title: 'Navy Tailored Blazer',
        description: 'A navy single-breasted tailored blazer.',
        category: 'jackets',
        price: 799,
        discountPercentage: 8,
        stock: 2,
        tags: ['navy', 'blazer', 'tailored', 'formal', 'classic'],
        era: '1980s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible damage.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: 100,
            waist: 92,
            hips: 104,
            length: 70,
          },
        },
        sku: 'VTM-JKT-001',
        weight: 0.65,
        materialsAndCare: {
          materials: 'Polyester and viscose blend (illustrative)',
          careInstructions: ['Dry clean recommended', 'Do not bleach', 'Store on a hanger'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [jacket1],
        thumbnail: jacket1,
      },
      {
        id: 14,
        title: 'Light Beige Blazer',
        description: 'A light beige tailored blazer.',
        category: 'jackets',
        price: 749,
        discountPercentage: 0,
        stock: 3,
        tags: ['beige', 'blazer', 'tailored', 'neutral', 'smart-casual'],
        era: '1990s',
        condition: {
          grade: 'B',
          note: 'Mockup condition: very good. Minor signs of previous use.',
        },
        size: {
          tagged: 'S',
          estimatedModern: 'S',
          measurementsCm: {
            bust: 94,
            waist: 86,
            hips: 100,
            length: 68,
          },
        },
        sku: 'VTM-JKT-002',
        weight: 0.60,
        materialsAndCare: {
          materials: 'Polyester blend (illustrative)',
          careInstructions: ['Dry clean recommended', 'Do not tumble dry', 'Store on a hanger'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [jacket2],
        thumbnail: jacket2,
      },
      {
        id: 15,
        title: 'Cream Oversized Blazer',
        description: 'A cream-coloured tailored blazer.',
        category: 'jackets',
        price: 849,
        discountPercentage: 15,
        stock: 2,
        tags: ['cream', 'oversized', 'blazer', 'relaxed-fit', 'modern'],
        era: 'Contemporary',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible signs of wear.',
        },
        size: {
          tagged: 'L',
          estimatedModern: 'L',
          measurementsCm: {
            bust: 112,
            waist: 108,
            hips: 116,
            length: 74,
          },
        },
        sku: 'VTM-JKT-003',
        weight: 0.70,
        materialsAndCare: {
          materials: 'Polyester and viscose blend (illustrative)',
          careInstructions: ['Dry clean recommended', 'Avoid prolonged sunlight', 'Store on a hanger'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [jacket3],
        thumbnail: jacket3,
      },
      {
        id: 16,
        title: 'Brown Tailored Blazer',
        description: 'A brown single-breasted tailored blazer.',
        category: 'jackets',
        price: 779,
        discountPercentage: 0,
        stock: 1,
        tags: ['brown', 'blazer', 'tailored', 'classic', 'autumn', 'featured'],
        era: '1970s',
        condition: {
          grade: 'B',
          note: 'Mockup condition: very good. Light signs of previous use.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: 100,
            waist: 92,
            hips: 104,
            length: 71,
          },
        },
        sku: 'VTM-JKT-004',
        weight: 0.68,
        materialsAndCare: {
          materials: 'Polyester blend (illustrative)',
          careInstructions: ['Dry clean recommended', 'Do not bleach', 'Store on a hanger'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [jacket4],
        thumbnail: jacket4,
      },

      // SKIRTS
      {
        id: 17,
        title: 'Soft Pink Pleated Skirt',
        description: 'A soft pink pleated skirt.',
        category: 'skirts',
        price: 329,
        discountPercentage: 0,
        stock: 4,
        tags: ['pink', 'pleated', 'skirt', 'feminine', 'casual'],
        era: '1980s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible signs of wear.',
        },
        size: {
          tagged: 'S',
          estimatedModern: 'S',
          measurementsCm: {
            bust: null,
            waist: 70,
            hips: 96,
            length: 55,
          },
        },
        sku: 'VTM-SKT-001',
        weight: 0.25,
        materialsAndCare: {
          materials: 'Polyester (illustrative)',
          careInstructions: ['Gentle wash at 30°C', 'Do not wring', 'Hang to dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [skirt1],
        thumbnail: skirt1,
      },
      {
        id: 18,
        title: 'Red Pleated Skirt',
        description: 'A bright red pleated skirt.',
        category: 'skirts',
        price: 299,
        discountPercentage: 15,
        stock: 3,
        tags: ['red', 'pleated', 'skirt', 'colourful', 'casual'],
        era: '1970s',
        condition: {
          grade: 'B',
          note: 'Mockup condition: very good. Minor signs of previous use.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: null,
            waist: 76,
            hips: 102,
            length: 58,
          },
        },
        sku: 'VTM-SKT-002',
        weight: 0.27,
        materialsAndCare: {
          materials: 'Polyester blend (illustrative)',
          careInstructions: ['Machine wash at 30°C', 'Wash with similar colours', 'Air dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [skirt2],
        thumbnail: skirt2,
      },
      {
        id: 19,
        title: 'Brown Asymmetric Skirt',
        description: 'A brown skirt with a contrasting lace detail.',
        category: 'skirts',
        price: 379,
        discountPercentage: 0,
        stock: 2,
        tags: ['brown', 'asymmetric', 'lace-detail', 'skirt', 'unique'],
        era: '1960s',
        condition: {
          grade: 'B',
          note: 'Mockup condition: very good. Minor signs of previous use.',
        },
        size: {
          tagged: 'M',
          estimatedModern: 'M',
          measurementsCm: {
            bust: null,
            waist: 74,
            hips: 100,
            length: 68,
          },
        },
        sku: 'VTM-SKT-003',
        weight: 0.30,
        materialsAndCare: {
          materials: 'Viscose and polyester blend (illustrative)',
          careInstructions: ['Gentle wash at 30°C', 'Use a laundry bag', 'Do not tumble dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [skirt3],
        thumbnail: skirt3,
      },
      {
        id: 20,
        title: 'Pale Pink Long Skirt',
        description: 'A pale pink long skirt.',
        category: 'skirts',
        price: 399,
        discountPercentage: 0,
        stock: 3,
        tags: ['pale-pink', 'long-skirt', 'flowing', 'casual', 'feminine', 'featured'],
        era: '1990s',
        condition: {
          grade: 'A',
          note: 'Mockup condition: excellent. No visible signs of wear.',
        },
        size: {
          tagged: 'L',
          estimatedModern: 'L',
          measurementsCm: {
            bust: null,
            waist: 82,
            hips: 110,
            length: 90,
          },
        },
        sku: 'VTM-SKT-004',
        weight: 0.35,
        materialsAndCare: {
          materials: 'Cotton blend (illustrative)',
          careInstructions: ['Machine wash at 30°C', 'Wash with similar colours', 'Air dry'],
        },
        shippingAndReturns: {
          shipping: 'Mockup: Standard shipping, 2–5 business days. Cost: 49 SEK.',
          returns: 'Mockup: Returns accepted within 14 days. Items must be in original condition.',
        },
        meta: {
          createdAt: '2026-12-07T10:00:00.000Z',
          updatedAt: '2026-12-07T10:00:00.000Z',
        },
        images: [skirt4],
        thumbnail: skirt4,
      },
    ],
  },
];
