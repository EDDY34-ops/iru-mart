const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');
const publicDir = path.join(projectRoot, 'public');

console.log('Scanning directory:', publicDir);
console.log('\nProducts by category:\n');

const categories = fs.readdirSync(publicDir)
  .filter(item => {
    const fullPath = path.join(publicDir, item);
    return fs.statSync(fullPath).isDirectory() && item !== 'hero image';
  });

let totalImages = 0;

categories.forEach(category => {
  const categoryPath = path.join(publicDir, category);
  const files = fs.readdirSync(categoryPath)
    .filter(file => /\.(jpg|jpeg|png|gif|webp)$/i.test(file));
  
  console.log(`${category}: ${files.length} products`);
  files.forEach(file => {
    console.log(`  - ${file}`);
  });
  
  totalImages += files.length;
});

console.log('\nTotal products:', totalImages);