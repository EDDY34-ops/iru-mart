import { readFileSync, readdirSync, statSync, writeFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

const categoryMap = {
  'accessories': '1',
  'baby clothes': '2',
  'bags': '3',
  'clothing': '4',
  'electronics': '5',
  'hat': '6',
  'health': '7',
  'laptops': '8',
  'pant': '9',
  'shirt': '10',
  'shoes': '11',
  'suit': '12',
  'watch': '13',
  'Handcrafted Frame': '14',
  'Handcrafted Statue': '15',
  'towel': '16',
  'jbl': '1'
};

function getImageFiles(dir, basePath = '') {
  let files = [];
  const items = readdirSync(dir);
  
  for (const item of items) {
    const fullPath = join(dir, item);
    const stat = statSync(fullPath);
    if (stat.isDirectory()) {
      files = files.concat(getImageFiles(fullPath, join(basePath, item)));
    } else if (/\.(jpg|jpeg|png|gif|webp)$/i.test(item)) {
      files.push({
        path: '/' + join(basePath, item).replace(/\\/g, '/'),
        folder: basePath.split('/')[0] || basePath,
        filename: item
      });
    }
  }
  return files;
}

const publicDir = join(__dirname, '..', 'public');
console.log('Reading from:', publicDir);

const images = getImageFiles(publicDir);
console.log(`Found ${images.length} images`);

const products = images.map((img, index) => ({
  id: (index + 1).toString(),
  category_id: categoryMap[img.folder.toLowerCase()] || '1',
  name: img.filename.replace(/\.(jpg|jpeg|png|gif|webp)$/i, '').replace(/[-_]/g, ' '),
  slug: img.filename.replace(/\.(jpg|jpeg|png|gif|webp)$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
  description: 'High quality ' + img.filename.replace(/\.(jpg|jpeg|png|gif|webp)$/i, ''),
  price: Math.floor(Math.random() * 90000) + 10000,
  purchase_price: null,
  currency: 'RWF',
  sku: `PRD-${index + 1}`,
  stock_quantity: Math.floor(Math.random() * 90) + 10,
  images: [img.path],
  dimensions: { width: 30, height: 40, depth: 5, unit: 'cm' },
  weight: Math.random() * 3,
  tags: [img.folder.toLowerCase()],
  is_featured: Math.random() < 0.2,
  is_active: true,
  rating: (Math.random() * 2 + 3).toFixed(1),
  review_count: Math.floor(Math.random() * 100),
  created_at: '2025-10-15T18:43:53.652Z',
  updated_at: '2025-10-15T18:43:53.652Z'
}));

const outputPath = join(__dirname, '..', 'src', 'lib', 'mockData.ts');
const content = 'export const products = ' + JSON.stringify(products, null, 2) + ';\n';

writeFileSync(outputPath, content, 'utf8');
console.log(`Successfully generated ${products.length} products`);