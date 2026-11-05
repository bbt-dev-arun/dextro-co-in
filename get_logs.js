import puppeteer from 'puppeteer';

(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();

        page.on('console', msg => {
            console.log(`[PAGE CONSOLE] ${msg.type().toUpperCase()}: ${msg.text()}`);
        });

        page.on('pageerror', err => {
            console.log(`[PAGE ERROR]: ${err.message}`);
        });

        page.on('requestfailed', request => {
            console.log(`[REQUEST FAILED]: ${request.url()} - ${request.failure()?.errorText}`);
        });

        await page.goto('http://localhost:5174', { waitUntil: 'networkidle0' });

        // Output body HTML to see if React renders anything
        const html = await page.content();
        console.log(`[PAGE HTML LENGTH]: ${html.length} characters`);
        console.log(`[PAGE HTML SNIPPET]:`, html.substring(0, 500));

        await browser.close();
    } catch (e) {
        console.error('Puppeteer Script Error:', e);
    }
})();
