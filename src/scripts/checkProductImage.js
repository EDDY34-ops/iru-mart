import fs from 'fs';
import path from 'path';

const dataPath = path.join(process.cwd(), 'src', 'lib', 'generatedProducts.json');

async function checkProductImage() {
  const productName = 'Luxury Bath Towel Set';

  if (!fs.existsSync(dataPath)) {
    console.log('No generatedProducts.json found; run populateProducts.js first.');
    return;
  }

  const products = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  const product = products.find(p => p.name && p.name.toLowerCase() === productName.toLowerCase());

  if (!product) {
    console.log(`Product "${productName}" not found in generatedProducts.json`);
    return;
  }

  console.log('Product found:');
  console.log('- ID:', product.id);
  console.log('- Name:', product.name);
  console.log('- Images:', product.images);

  const publicPath = path.join(process.cwd(), 'public');
  if (product.images && product.images.length > 0) {
    console.log('\nChecking image files in public folder:');
    for (const imgPath of product.images) {
      const fullPath = path.join(publicPath, imgPath.replace(/^\//, ''));
      const exists = fs.existsSync(fullPath);
      console.log(`- ${imgPath}: ${exists ? 'EXISTS' : 'MISSING'}`);
    }
  }
}

checkProductImage().catch(console.error);
