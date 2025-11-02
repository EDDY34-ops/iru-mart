import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// This script previously used .
// It now scans the local `public/` folder and produces a report
// about potential local image matches. It no longer modifies a remote DB.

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
    } else if (/\.(jpg|jpeg|png)$/i.test(it)) {
      out.push('/' + path.relative(path.join(__dirname, '..', '..', 'public'), full).replace(/\\/g, '/'));
    }
  }
  return out;
}

async function fixImagePaths() {
  const publicPath = path.join(__dirname, '..', '..', 'public');
  console.log('Scanning public folder for images...');
  const images = getAllImages(publicPath);
  console.log(`Found ${images.length} image files in public/`);

  // Produce a small report mapping potential product-name -> images
  const reportPath = path.join(__dirname, 'reports');
  if (!fs.existsSync(reportPath)) fs.mkdirSync(reportPath, { recursive: true });
  const outFile = path.join(reportPath, 'local-image-report.json');

  const report = {
    generated_at: new Date().toISOString(),
    image_count: images.length,
    images
  };

  fs.writeFileSync(outFile, JSON.stringify(report, null, 2), 'utf8');
  console.log(`Wrote local image report to ${outFile}`);
}

fixImagePaths().catch(console.error);
