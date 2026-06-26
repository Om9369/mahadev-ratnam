const puppeteer = require('puppeteer');
const { allProducts } = require('../src/data/allProducts.js');
const fs = require('fs');
const path = require('path');

const BASE_URL = 'http://localhost:3000';
const OUTPUT_DIR = path.join(__dirname, '../public/screenshots');

// Create output directory if it doesn't exist
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function generateProductScreenshots() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    console.log('Starting screenshot generation...');
    
    for (const product of allProducts) {
      console.log(`Generating screenshot for: ${product.name}`);
      
      const page = await browser.newPage();
      
      // Set viewport to standard desktop size
      await page.setViewport({ width: 1200, height: 630 });
      
      const productUrl = `${BASE_URL}/products/${product.slug}`;
      
      try {
        await page.goto(productUrl, { waitUntil: 'networkidle0' });
        
        // Wait for product to load
        await page.waitForSelector('main', { timeout: 10000 });
        
        // Take screenshot
        const screenshotPath = path.join(OUTPUT_DIR, `${product.slug}.png`);
        await page.screenshot({
          path: screenshotPath,
          fullPage: false,
          clip: {
            x: 0,
            y: 0,
            width: 1200,
            height: 630
          }
        });
        
        console.log(`✓ Saved: ${product.slug}.png`);
      } catch (error) {
        console.error(`✗ Failed for ${product.name}:`, error.message);
      } finally {
        await page.close();
      }
    }
    
    console.log('Screenshot generation complete!');
  } finally {
    await browser.close();
  }
}

async function generateOGImage() {
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    console.log('Generating OG image...');
    
    const page = await browser.newPage();
    await page.setViewport({ width: 1200, height: 630 });
    
    await page.goto(BASE_URL, { waitUntil: 'networkidle0' });
    
    const ogPath = path.join(OUTPUT_DIR, 'og-image.png');
    await page.screenshot({
      path: ogPath,
      fullPage: false
    });
    
    console.log('✓ OG image saved!');
  } finally {
    await browser.close();
  }
}

// Run the functions
if (require.main === module) {
  (async () => {
    try {
      await generateProductScreenshots();
      await generateOGImage();
    } catch (error) {
      console.error('Error:', error);
      process.exit(1);
    }
  })();
}

module.exports = { generateProductScreenshots, generateOGImage };
