const fs = require('fs');
const path = require('path');
const https = require('https');

// Create hero images directory if it doesn't exist
const heroDir = path.join(process.cwd(), 'public', 'hero image');
if (!fs.existsSync(heroDir)) {
  fs.mkdirSync(heroDir, { recursive: true });
}

// Hero images for e-commerce site
const heroImages = [
  {
    name: 'hero-shopping.jpg',
    url: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg'
  },
  {
    name: 'hero-supermarket.jpg',
    url: 'https://images.pexels.com/photos/1289781/pexels-photo-1289781.jpeg'
  },
  {
    name: 'hero-products.jpg',
    url: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg'
  },
  {
    name: 'hero-commerce.jpg',
    url: 'https://images.pexels.com/photos/128878/pexels-photo-128878.jpeg'
  },
  {
    name: 'hero-delivery.jpg',
    url: 'https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg'
  }
];

function downloadImage(url, filename) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(heroDir, filename);
    const file = fs.createWriteStream(filePath);

    https.get(url, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to download ${filename}: ${response.statusCode}`));
        return;
      }

      response.pipe(file);

      file.on('finish', () => {
        file.close();
        console.log(`Downloaded ${filename}`);
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(filePath, () => {}); // Delete the file on error
      reject(err);
    });
  });
}

async function createHeroImages() {
  console.log('Creating hero images...');

  for (const image of heroImages) {
    try {
      await downloadImage(image.url, image.name);
    } catch (error) {
      console.error(`Error downloading ${image.name}:`, error.message);
    }
  }

  console.log('Hero images creation completed!');
}

createHeroImages().catch(console.error);
