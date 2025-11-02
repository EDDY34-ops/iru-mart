import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Dynamically scan public/ for images (exclude 'hero image' folder)
const publicDir = path.join(__dirname, '..', '..', 'public');

function getAllImages(dir, rel = '') {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  const items = fs.readdirSync(dir);
  for (const it of items) {
    const full = path.join(dir, it);
    const stat = fs.statSync(full);
    const relPath = rel ? `${rel}/${it}` : it;
    if (stat.isDirectory()) {
      if (it.toLowerCase() === 'hero image' || it.toLowerCase() === 'hero-image' || it.toLowerCase() === 'hero') continue;
      out.push(...getAllImages(full, relPath));
    } else if (/\.(jpg|jpeg|png)$/i.test(it) && it !== 'Iru mart.jpg') {
      // Determine category as the first path segment
      const segments = relPath.split('/');
      const category = segments.length > 1 ? segments[0] : 'uncategorized';
      out.push({ path: relPath.replace(/\\/g, '/'), category });
    }
  }
  return out;
}

const images = getAllImages(publicDir);

// Category display mapping
const categoryMappings = {
  'accessories': { name: 'Accessories', icon: 'Headphones' },
  'baby clothes': { name: 'Baby Clothes', icon: 'Baby' },
  'bags': { name: 'Bags', icon: 'ShoppingBag' },
  'clothing': { name: 'Clothing', icon: 'Shirt' },
  'electronics': { name: 'Electronics', icon: 'Monitor' },
  'hat': { name: 'Hats', icon: 'Hat' },
  'health': { name: 'Health', icon: 'Heart' },
  'jbl': { name: 'JBL', icon: 'Headphones' },
  'laptops': { name: 'Laptops', icon: 'Laptop' },
  'pant': { name: 'Pants', icon: 'Pants' },
  'shirt': { name: 'Shirts', icon: 'Shirt' },
  'shoes': { name: 'Shoes', icon: 'Shoe' },
  'sports': { name: 'Sports', icon: 'Dumbbell' },
  'suit': { name: 'Suits', icon: 'Suit' },
  'watch': { name: 'Watches', icon: 'Watch' },
  'handcrafted frame': { name: 'Handcrafted Frames', icon: 'Frame' },
  'handcrafted statue': { name: 'Handcrafted Statues', icon: 'Sculpture' }
};

function cleanName(filename) {
  return filename
    .replace(/\.(jpg|jpeg|png)$/i, '')
    .replace(/download \(\d+\)/gi, 'Product')
    .replace(/pexels-[a-z0-9-]+/gi, 'Product')
    .replace(/__/g, ' ')
    .replace(/_/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function generateCategories() {
  const categoriesSet = new Set(images.map(i => i.category.toLowerCase()));
  const categories = [];
  let id = 1;
  for (const catName of categoriesSet) {
    const mapped = categoryMappings[catName] || { name: catName.replace(/\b\w/g, c => c.toUpperCase()), icon: 'Image' };
    categories.push({
      id: id.toString(),
      name: mapped.name,
      slug: mapped.name.toLowerCase().replace(/\s+/g, '-'),
      description: `${mapped.name} category`,
      icon: mapped.icon,
      image_url: null,
      parent_id: null,
      display_order: id,
      is_active: true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    });
    id++;
  }
  return categories;
}

function generateProducts(categories) {
  const categoryMap = {};
  categories.forEach(cat => {
    categoryMap[cat.name.toLowerCase()] = cat.id;
  });

  const products = [];
  let id = 1;
  for (const img of images) {
    const catName = img.category.toLowerCase();
    const mapped = categoryMappings[catName] || { name: catName.replace(/\b\w/g, c => c.toUpperCase()) };
    const category_id = categoryMap[mapped.name.toLowerCase()];

    if (!category_id) continue;

    const filename = img.path.split('/').slice(1).join('/');
    const name = cleanName(path.basename(filename));
    const price = Math.floor(Math.random() * 90) + 10; // 10-100 in RWF thousands
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const product = {
      id: id.toString(),
      category_id: category_id,
      name: name || path.basename(filename, path.extname(filename)),
      slug: slug || path.basename(filename, path.extname(filename)).toLowerCase().replace(/\s+/g, '-'),
      description: `High quality ${name}`,
      price: price * 1000, // Convert to RWF
      purchase_price: null,
      currency: 'RWF',
      sku: `PRD-${id.toString().padStart(3, '0')}`,
      stock_quantity: Math.floor(Math.random() * 50) + 10,
      images: [`/${img.path}`],
      dimensions: { width: 30, height: 40, depth: 5, unit: 'cm' },
      weight: Math.random() * 2 + 0.5,
      tags: [mapped.name.toLowerCase()],
      is_featured: Math.random() > 0.8,
      is_active: true,
      rating: parseFloat((Math.random() * 2 + 3).toFixed(1)), // 3-5
      review_count: Math.floor(Math.random() * 100),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    products.push(product);
    id++;
  }
  return products;
}

const categories = generateCategories();
const products = generateProducts(categories);

console.log('// Generated mock categories');
console.log('export const mockCategories: Category[] =', JSON.stringify(categories, null, 2));
console.log('');
console.log('// Generated mock products');
console.log('export const mockProducts: Product[] =', JSON.stringify(products, null, 2));
