import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
import housing from '../api/housing.js';

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp' };
const root = resolve('.');
const publicFiles = new Set(['/index.html', '/editorial.css', '/editorial-scenes.js', '/prototype.js']);
const publicDirectories = ['/fonts/', '/illustrashion/', '/exam/'];
const port = Number(process.env.PORT ?? '3000');
createServer(async (req, res) => {
  try {
    let path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (path === '/api/housing') return await housing(req, res);
    if (path === '/exam') { res.writeHead(308, { Location: '/exam/' }); return res.end(); }
    if (path.endsWith('/')) path += 'index.html';
    if (path.split('/').some(part => part.startsWith('.')) ||
        (!publicFiles.has(path) && !publicDirectories.some(directory => path.startsWith(directory)))) {
      res.writeHead(404); return res.end();
    }
    const file = resolve(root, `.${path}`);
    if (!file.startsWith(`${root}${sep}`) || !types[extname(file)]) { res.writeHead(404); return res.end(); }
    const result = await readFile(file);
    res.writeHead(200, { 'Content-Type': types[extname(file)], 'X-Content-Type-Options': 'nosniff' });
    res.end(req.method === 'HEAD' ? undefined : result);
  } catch {
    res.writeHead(404); res.end();
  }
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/exam/`));
