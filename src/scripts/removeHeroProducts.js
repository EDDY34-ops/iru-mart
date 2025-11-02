import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'src', 'lib', 'generatedProducts.json');

async function removeHeroProducts() {
  if (!fs.existsSync(dataPath)) {
    console.log('No generatedProducts.json found; nothing to remove.');
    return;
  }

  const products = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  const before = products.length;

  const remaining = products.filter(p => {
    if (!p.images || p.images.length === 0) return true;
    return !p.images.some(img => img.startsWith('/hero image/') || img.startsWith('hero image/'));
  });

  const removed = before - remaining.length;
  fs.writeFileSync(dataPath, JSON.stringify(remaining, null, 2), 'utf8');
  console.log(`Removed ${removed} products that referenced hero image folder`);
}

removeHeroProducts().catch(console.error);
