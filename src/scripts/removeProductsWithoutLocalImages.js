import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'src', 'lib', 'generatedProducts.json');

async function removeProductsWithoutLocalImages() {
  if (!fs.existsSync(dataPath)) {
    console.log('No generatedProducts.json found; nothing to remove.');
    return;
  }

  const products = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  const before = products.length;

  const publicPath = path.join(process.cwd(), 'public');

  const remaining = products.filter(p => {
    if (!p.images || p.images.length === 0) return true;
    const hasLocal = p.images.some(img => {
      if (img.startsWith('http')) return false;
      const full = path.join(publicPath, img.replace(/^\//, ''));
      return fs.existsSync(full);
    });
    return hasLocal;
  });

  const removed = before - remaining.length;
  fs.writeFileSync(dataPath, JSON.stringify(remaining, null, 2), 'utf8');
  console.log(`Removed ${removed} products that only had external image URLs`);
}

removeProductsWithoutLocalImages().catch(console.error);
