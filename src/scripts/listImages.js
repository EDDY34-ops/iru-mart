import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function getAllImages(dir, relativePath = '') {
  const images = [];
  const items = fs.readdirSync(dir);

  for (const item of items) {
    const fullPath = path.join(dir, item);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      images.push(...getAllImages(fullPath, path.join(relativePath, item)));
    } else if (/\.(jpg|jpeg|png)$/i.test(item) && item !== 'Iru mart.jpg') {
      images.push(path.join(relativePath, item));
    }
  }

  return images;
}

const publicDir = path.join(__dirname, '..', '..', 'public');
const images = getAllImages(publicDir);
console.log('Found images:');
images.forEach(img => console.log(img));
