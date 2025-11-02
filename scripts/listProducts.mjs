// List all products and their categories
import fs from 'fs';
import path from 'path';

function countProductsByCategory(baseDir) {
  const categories = fs.readdirSync(baseDir)
    .filter(item => fs.statSync(path.join(baseDir, item)).isDirectory())
    .filter(dir => dir !== 'hero image'); // Exclude hero image directory

  const counts = {};
  let totalImages = 0;

  categories.forEach(category => {
    const categoryPath = path.join(baseDir, category);
    const files = fs.readdirSync(categoryPath)
      .filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
    counts[category] = files.length;
    totalImages += files.length;
    console.log(`${category}: ${files.length} products`);
    // List all product names in this category
    files.forEach(file => {
      console.log(`  - ${file}`);
    });
  });

  console.log('\nTotal images:', totalImages);
  return counts;
}

// Get the script directory
const scriptDir = path.dirname(new URL(import.meta.url).pathname);
// Go up one level to the project root
const projectRoot = path.resolve(scriptDir, '..');
const publicDir = path.join(projectRoot, 'public');
console.log('Scanning directory:', publicDir);
console.log('\nProducts by category:\n');
countProductsByCategory(publicDir);