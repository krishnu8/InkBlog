const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setViewport({ width: 1280, height: 800 });
    
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle2' });
    await page.screenshot({ path: 'homepage.png' });
    
    await page.goto('http://localhost:3000/admin/login', { waitUntil: 'networkidle2' });
    await page.screenshot({ path: 'login.png' });
    
    await browser.close();
    console.log("Screenshots taken.");
  } catch (err) {
    console.error("Error:", err);
  }
})();
