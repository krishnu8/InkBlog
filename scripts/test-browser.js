const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch();
    
    const routes = [
      'http://localhost:3000',
      'http://localhost:3000/categories',
      'http://localhost:3000/search',
      'http://localhost:3000/admin',
      'http://localhost:3000/admin/login'
    ];

    for (const route of routes) {
      console.log(`\nNavigating to ${route}...`);
      const page = await browser.newPage();
      
      const errors = [];
      
      page.on('console', msg => {
        if (msg.type() === 'error' && !msg.text().includes('favicon.ico')) {
          errors.push(`Console Error: ${msg.text()}`);
        }
      });
      
      page.on('pageerror', error => {
        errors.push(`Page Error: ${error.message}`);
      });

      const response = await page.goto(route, { waitUntil: 'networkidle2', timeout: 15000 });
      console.log(`Status: ${response.status()}`);
      
      if (errors.length > 0) {
        console.log("=== ERRORS ===");
        errors.forEach(e => console.log(e));
      } else {
        console.log("No client errors.");
      }
      
      await page.close();
    }
    
    await browser.close();
  } catch (err) {
    console.error("Puppeteer Error:", err);
  }
})();
