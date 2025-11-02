import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// This script generates a local products JSON by scanning public/ images.
// Output file: src/lib/generatedProducts.json

function getAllImages(dir, rel = '') {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  const items = fs.readdirSync(dir);
  for (const it of items) {
    const full = path.join(dir, it);
    const stat = fs.statSync(full);
    const relPath = rel ? `${rel}/${it}` : it;
    if (stat.isDirectory()) {
      out.push(...getAllImages(full, relPath));
    } else if (/\.(jpg|jpeg|png)$/i.test(it) && it !== 'Iru mart.jpg') {
      const category = relPath.includes('/') ? relPath.split('/')[0] : 'uncategorized';
      out.push({ path: relPath.replace(/\\/g, '/'), category });
    }
  }
  return out;
}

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

function generate(categories, images) {
  const categoryMap = {};
  categories.forEach(cat => (categoryMap[cat.name.toLowerCase()] = cat.id));

  const products = [];
  let id = 1;
  for (const img of images) {
    const catName = img.category.toLowerCase();
    const category_id = categoryMap[catName] || '0';

    const filename = img.path.split('/').slice(1).join('/');
    const name = cleanName(path.basename(filename));
    const price = Math.floor(Math.random() * 90) + 10;
    const slug = name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');

    const product = {
      id: id.toString(),
      category_id,
      name: name || path.basename(filename, path.extname(filename)),
      slug: slug || path.basename(filename, path.extname(filename)).toLowerCase().replace(/\s+/g, '-'),
      description: `High quality ${name}`,
      price: price * 1000,
      purchase_price: null,
      currency: 'RWF',
      sku: `PRD-${id.toString().padStart(3, '0')}`,
      stock_quantity: Math.floor(Math.random() * 50) + 10,
      images: [`/${img.path}`],
      dimensions: { width: 30, height: 40, depth: 5, unit: 'cm' },
      weight: Math.random() * 2 + 0.5,
      tags: [catName],
      is_featured: Math.random() > 0.8,
      is_active: true,
      rating: parseFloat((Math.random() * 2 + 3).toFixed(1)),
      review_count: Math.floor(Math.random() * 100),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };

    products.push(product);
    id++;
  }

  return products;
}

function generateCategories(images) {
  const categorySet = new Set(images.map(i => i.category.toLowerCase()));
  const categories = [];
  let id = 1;
  for (const name of categorySet) {
    categories.push({ id: id.toString(), name, slug: name.replace(/\s+/g, '-'), created_at: new Date().toISOString(), updated_at: new Date().toISOString() });
    id++;
  }
  return categories;
}

async function main() {
  const publicDir = path.join(__dirname, '..', '..', 'public');
  const images = getAllImages(publicDir);
  const categories = generateCategories(images);
  const products = generate(categories, images);

  const outPath = path.join(process.cwd(), 'src', 'lib', 'generatedProducts.json');
  fs.writeFileSync(outPath, JSON.stringify(products, null, 2), 'utf8');
  console.log(`Wrote ${products.length} products to ${outPath}`);
}

main().catch(console.error);