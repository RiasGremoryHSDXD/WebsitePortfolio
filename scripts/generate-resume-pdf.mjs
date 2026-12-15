import puppeteer from 'puppeteer';
import http from 'http';
import fs from 'fs';
import path from 'path';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json; charset=utf-8',
  '.pdf': 'application/pdf',
};

function startStaticServer(rootDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let filePath = path.join(rootDir, decodeURIComponent(reqUrl.pathname));

      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html');
      } else if (!fs.existsSync(filePath) && fs.existsSync(`${filePath}.html`)) {
        filePath = `${filePath}.html`;
      }

      if (!filePath.startsWith(rootDir) || !fs.existsSync(filePath)) {
        res.writeHead(404);
        res.end('Not Found');
        return;
      }

      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });

    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

(async () => {
  const outDir = path.join(process.cwd(), 'out');
  if (!fs.existsSync(path.join(outDir, 'resume', 'index.html'))) {
    throw new Error('Missing out/resume/index.html. Run `npm run build` first.');
  }

  console.log('Starting static server for out/...');
  const { server, port } = await startStaticServer(outDir);
  const browser = await puppeteer.launch({ headless: true });

  try {
    const page = await browser.newPage();
    const url = `http://127.0.0.1:${port}/resume/`;
    console.log(`Navigating to ${url}...`);

    await page.goto(url, { waitUntil: 'networkidle0', timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);

    await page.addStyleTag({
      content: `
        @page { size: A4 portrait; margin: 12mm 14mm; }
        @media print {
          body {
            background: #ffffff !important;
            color: #111827 !important;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .print\\:hidden { display: none !important; }
        }
      `,
    });

    const pdfPath = path.join(process.cwd(), 'public', 'resume.pdf');
    await page.pdf({
      path: pdfPath,
      format: 'A4',
      printBackground: true,
      displayHeaderFooter: false,
      margin: { top: '12mm', right: '14mm', bottom: '12mm', left: '14mm' },
    });

    if (process.env.RESUME_PREVIEW_PATH) {
      await page.emulateMediaType('print');
      await page.setViewport({ width: 794, height: 1123, deviceScaleFactor: 2 });
      await page.screenshot({ path: process.env.RESUME_PREVIEW_PATH, fullPage: true });
      console.log(`Preview screenshot saved at ${process.env.RESUME_PREVIEW_PATH}`);
    }

    const pdfData = fs.readFileSync(pdfPath);
    const matches = pdfData.toString('latin1').match(/\/Type\s*\/Page\b/g);
    const sizeKb = (pdfData.length / 1024).toFixed(1);
    console.log(`PDF successfully generated at ${pdfPath} (${sizeKb} KB)`);
    console.log(`Final PDF page count: ${matches ? matches.length : 'unknown'}`);
  } finally {
    await browser.close();
    server.close();
  }
})();
