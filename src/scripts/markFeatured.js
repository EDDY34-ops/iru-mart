import fs from 'fs';
import path from 'path';

// Simple local implementation: mark the first 8 products in generatedProducts.json as featured
const dataPath = path.join(process.cwd(), 'src', 'lib', 'generatedProducts.json');

async function markFeaturedProducts() {
  if (!fs.existsSync(dataPath)) {
    console.log('No generatedProducts.json found; run populateProducts.js first.');
    return;
  }

  const raw = fs.readFileSync(dataPath, 'utf8');
  const products = JSON.parse(raw);

  for (let i = 0; i < Math.min(8, products.length); i++) {
    products[i].is_featured = true;
    console.log(`Marked ${products[i].name || products[i].id} as featured`);
  }

  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2), 'utf8');
  console.log('Updated generatedProducts.json with featured flags');
}

markFeaturedProducts().catch(console.error);
