import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const ALLOWED_FILES = new Map([
  ['/', 'index.html'],
  ['/index.html', 'index.html'],
  ['/Manoj-Kumar-PM-Resume.pdf', 'Manoj-Kumar-PM-Resume.pdf'],
  ['/og-image.png', 'og-image.png'],
]);

app.disable('x-powered-by');

app.use((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).end();
  }
  const file = ALLOWED_FILES.get(req.path);
  if (file) {
    return res.sendFile(path.join(__dirname, file));
  }
  return res.status(404).type('text').send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
