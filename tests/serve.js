import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';

const types = {
  '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript',
  '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.txt': 'text/plain',
};
const port = Number(process.env.PORT || 4173);
createServer(async (req, res) => {
  let path = req.url.split('?')[0];
  if (path === '/') path = '/index.html';
  if (path !== '/index.html' && !/^\/(src|vendor)\/(fonts\/)?[\w.-]+$/.test(path)) {
    return res.writeHead(404).end();
  }
  try {
    const file = await readFile('.' + path);
    res.writeHead(200, { 'Content-Type': types[extname(path)] }).end(file);
  } catch {
    res.writeHead(404).end();
  }
}).listen(port, '127.0.0.1', () => console.log(`http://127.0.0.1:${port}/`));
