const { createServer } = require('http');
const { readFileSync, statSync, existsSync } = require('fs');
const { join, extname, normalize } = require('path');
const puppeteer = require('puppeteer-core');

const ROOT = join(__dirname, '..', 'dist');
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
};

function serve() {
  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      let urlPath = decodeURIComponent(req.url.split('?')[0]);
      if (urlPath === '/') urlPath = '/index.html';
      let filePath = join(ROOT, normalize(urlPath));
      if (!existsSync(filePath)) filePath = join(ROOT, 'index.html');
      try {
        const data = readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': MIME[extname(filePath)] || 'application/octet-stream' });
        res.end(data);
      } catch {
        res.writeHead(404);
        res.end('not found');
      }
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

const SECTIONS = [
  { id: 'hero', name: '1-navhero' },
  { id: 'about', name: '2-about' },
  { id: 'services', name: '3-services' },
  { id: 'portfolio', name: '4-portfolio' },
  { id: 'contact', name: '5-contact' },
  { id: 'footer', name: '6-footer' },
];

const OUT = join(__dirname, '..', 'screenshots');

(async () => {
  const { mkdirSync } = require('fs');
  mkdirSync(OUT, { recursive: true });
  const server = await serve();
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}/`;
  console.log('serving on', base);

  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/chromium',
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu', '--disable-dev-shm-usage', '--force-device-scale-factor=1'],
  });

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  const capture = async (id, name, width, height, isMobile) => {
    const page = await browser.newPage();
    await page.setViewport({ width, height, deviceScaleFactor: 2, isMobile, hasTouch: isMobile });
    await page.goto(base, { waitUntil: 'networkidle0', timeout: 60000 });
    // allow remote images + fonts to settle
    await sleep(2800);

    const el = await page.$(`#${id}`);
    if (!el) {
      console.log('MISSING section', id);
      await page.close();
      return;
    }
    await el.scrollIntoView();
    await sleep(1500);
    await el.screenshot({ path: join(OUT, `${name}-${isMobile ? 'mobile' : 'desktop'}.png`) });
    console.log('saved', name, isMobile ? 'mobile' : 'desktop');
    await page.close();
  };

  for (const { id, name } of SECTIONS) {
    await capture(id, name, 1440, 900, false); // desktop
    await capture(id, name, 390, 844, true);  // mobile
  }

  await browser.close();
  server.close();
  console.log('done');
})().catch((e) => { console.error(e); process.exit(1); });
