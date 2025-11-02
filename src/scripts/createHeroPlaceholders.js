const fs = require('fs');
const path = require('path');

// Create hero images directory if it doesn't exist
const heroDir = path.join(process.cwd(), 'public', 'hero image');
if (!fs.existsSync(heroDir)) {
  fs.mkdirSync(heroDir, { recursive: true });
}

// Hero images for e-commerce site - URLs for manual download
const heroImages = [
  {
    name: 'hero-shopping.jpg',
    url: 'https://images.pexels.com/photos/264636/pexels-photo-264636.jpeg',
    description: 'Shopping cart with groceries'
  },
  {
    name: 'hero-supermarket.jpg',
    url: 'https://images.pexels.com/photos/1289781/pexels-photo-1289781.jpeg',
    description: 'Supermarket aisle'
  },
  {
    name: 'hero-products.jpg',
    url: 'https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg',
    description: 'Various products display'
  },
  {
    name: 'hero-commerce.jpg',
    url: 'https://images.pexels.com/photos/128878/pexels-photo-128878.jpeg',
    description: 'E-commerce shopping'
  },
  {
    name: 'hero-delivery.jpg',
    url: 'https://images.pexels.com/photos/209439/pexels-photo-209439.jpeg',
    description: 'Delivery and shipping'
  }
];

// Create a README file with download instructions
const readmeContent = `# Hero Images for IRU Mart

Please download the following images manually and place them in this folder:

${heroImages.map(img => `- **${img.name}**: ${img.description}\n  Download from: ${img.url}`).join('\n\n')}

## Instructions:
1. Right-click each URL above and "Save image as..."
2. Save each image with the exact filename shown
3. Place all images in this \`hero image\` folder

These images will be used for the hero section of your e-commerce website.
`;

fs.writeFileSync(path.join(heroDir, 'README.md'), readmeContent);

console.log('Hero images README created!');
console.log('Please download the images manually from the URLs in public/hero image/README.md');
