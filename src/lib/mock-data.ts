import type { Product } from '@/types';

export const platforms = [
  { id: 'amazon', name: 'Amazon', baseDelivery: '2-3 days', priceMultiplier: 1.0 },
  { id: 'flipkart', name: 'Flipkart', baseDelivery: '3-4 days', priceMultiplier: 1.05 },
  { id: 'myntra', name: 'Myntra', baseDelivery: '2-4 days', priceMultiplier: 0.98 },
  { id: 'meesho', name: 'Meesho', baseDelivery: '4-6 days', priceMultiplier: 0.85 },
  { id: 'ajio', name: 'Ajio', baseDelivery: '3-5 days', priceMultiplier: 1.02 },
  { id: 'zepto', name: 'Zepto', baseDelivery: '10 mins', priceMultiplier: 1.15 },
  { id: 'tatacliq', name: 'TataCliq', baseDelivery: '3-4 days', priceMultiplier: 1.08 }
];

export const productDatabase = {
  'nike-shoes': { baseName: 'Nike Air Max', basePrice: 8500, category: 'shoes' },
  'adidas-shoes': { baseName: 'Adidas Ultraboost', basePrice: 9200, category: 'shoes' },
  'shoes': { baseName: 'Running Shoes', basePrice: 3500, category: 'shoes' },
  'nike-tshirt': { baseName: 'Nike Dri-FIT T-Shirt', basePrice: 1500, category: 'apparel' },
  'adidas-tshirt': { baseName: 'Adidas Performance Tee', basePrice: 1400, category: 'apparel' },
  'zara-tshirt': { baseName: 'Zara Cotton T-Shirt', basePrice: 1200, category: 'apparel' },
  'h&m-tshirt': { baseName: 'H&M Basic Tee', basePrice: 800, category: 'apparel' },
  'tshirt': { baseName: 'Premium Cotton T-Shirt', basePrice: 900, category: 'apparel' },
  'levis-jeans': { baseName: 'Levi\'s 511 Slim Fit', basePrice: 3500, category: 'apparel' },
  'zara-jeans': { baseName: 'Zara Skinny Jeans', basePrice: 2800, category: 'apparel' },
  'jeans': { baseName: 'Classic Denim Jeans', basePrice: 2200, category: 'apparel' },
  'samsung-mobile': { baseName: 'Samsung Galaxy S23', basePrice: 125000, category: 'electronics' },
  'apple-mobile': { baseName: 'iPhone 15', basePrice: 135000, category: 'electronics' },
  'mobile': { baseName: 'Smartphone', basePrice: 15000, category: 'electronics' },
  'samsung-laptop': { baseName: 'Samsung Galaxy Book', basePrice: 55000, category: 'electronics' },
  'apple-laptop': { baseName: 'MacBook Air M2', basePrice: 115000, category: 'electronics' },
  'laptop': { baseName: 'Gaming Laptop', basePrice: 45000, category: 'electronics' },
  'nike-watch': { baseName: 'Nike Sports Watch', basePrice: 4500, category: 'accessories' },
  'apple-watch': { baseName: 'Apple Watch Series 9', basePrice: 42000, category: 'accessories' },
  'watch': { baseName: 'Digital Watch', basePrice: 2500, category: 'accessories' },
  'headphones': { baseName: 'Wireless Headphones', basePrice: 3500, category: 'electronics' },
  'samsung-headphones': { baseName: 'Samsung Galaxy Buds', basePrice: 12000, category: 'electronics' },
  'apple-headphones': { baseName: 'AirPods Pro', basePrice: 24000, category: 'electronics' }
};

// This mock data is kept for compatibility but the page now uses dynamic generation
export const mockProducts: Product[] = [];

export const filterOptions = {
  brands: ['nike', 'adidas', 'samsung', 'apple', 'levis', 'zara', 'h&m'],
  productTypes: ['shoes', 'tshirt', 'jeans', 'mobile', 'laptop', 'headphones', 'watch'],
  sizes: {
    Shoes: ['6', '7', '8', '9', '10'],
    'T-shirt': ['xs', 's', 'm', 'l', 'xl'],
  },
};
