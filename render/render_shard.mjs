// Shard-aware headless Chromium renderer for Creatorize PBR Shorts (local stills OR GitHub Actions 20-runner Fleet)
import { createRequire } from 'node:module';
const req = createRequire(import.meta.url);
if (!globalThis.WebSocket) globalThis.WebSocket = req('ws');
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { launch } from '../stylekit/tools/cdp.mjs';

const args = Object.fromEntries(
  process.argv.slice(2).map(a => {
    const [k, v] = a.replace(/^--/, '').split('=');
    return [k, v ?? 'true'];
  })
);

const ROOT = process.cwd();
const WIDTH = Number(args.width || 1080);
const HEIGHT = Number(args.height || 1920);
const SHARD = Number(args.shard || 0);
const SHARDS = Number(args.shards || 1);
const WORKERS = Number(args.workers || Math.min(2, Math.max(1, os.cpus().length)));
const OUT_DIR = path.resolve(ROOT, args.out || 'out_frames');
const FILM = args.film || 'scenes/film.mjs';
const STILLS = args.stills ? args.stills.split(',').map(Number) : null;

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.ttf': 'font/ttf', '.wav': 'audio/wav', '.png': 'image/png', '.jpg': 'image/jpeg',
};

function resolvePath(urlPath) {
  const clean = decodeURIComponent(urlPath.split('?')[0]);
  if (clean === '/' || clean === '/render_host.html') return path.join(ROOT, 'render/render_host.html');
  if (clean.startsWith('/cartoon/vendor/')) {
    const f = clean.slice('/cartoon/vendor/'.length);
    const p1 = path.join(ROOT, 'node_modules/three/build', f);
    if (fs.existsSync(p1)) return p1;
    const p2 = path.join(ROOT, 'node_modules/three/examples/jsm', f);
    if (fs.existsSync(p2)) return p2;
  }
  if (clean.startsWith('/cartoon/')) return path.join(ROOT, clean);
  if (clean.startsWith('/project/')) return path.join(ROOT, clean.slice('/project/'.length));
  if (clean.startsWith('/fonts/')) return path.join(ROOT, 'fonts', clean.slice('/fonts/'.length));
  return null;
}

const server = http.createServer((req, res) => {
  const fp = resolvePath(req.url || '/');
  if (!fp || !fs.existsSync(fp) || fs.statSync(fp).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(fp).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  if (req.method === 'HEAD') return res.end();
  fs.createReadStream(fp).pipe(res);
});

await new Promise(r => server.listen(0, '127.0.0.1', r));
const baseUrl = `http://localhost:${server.address().port}/render_host.html`;
fs.mkdirSync(OUT_DIR, { recursive: true });

try {
  // Probe film metadata once
  const probeBrowser = await launch({ headless: true });
  const probePage = await probeBrowser.newPage(baseUrl, { width: WIDTH, height: HEIGHT });
  await probePage.waitFor('typeof window.bootFilm === "function"', 30000);
  const info = await probePage.evaluate(`window.bootFilm({ width: ${WIDTH}, height: ${HEIGHT}, film: ${JSON.stringify(FILM)} })`);
  console.log('Film info:', JSON.stringify(info));

  if (STILLS) {
    for (let i = 0; i < STILLS.length; i++) {
      const b64 = await probePage.evaluate(`window.renderFrame(${STILLS[i].toFixed(6)})`);
      fs.writeFileSync(path.join(OUT_DIR, `still_${i + 1}.jpg`), Buffer.from(b64, 'base64'));
      console.log(`Saved still_${i + 1}.jpg at t=${STILLS[i]}s`);
    }
    if (probePage.errors.length || probePage.failed.length) {
      throw new Error(`Page errors: ${JSON.stringify(probePage.errors)} failed: ${JSON.stringify(probePage.failed)}`);
    }
    await probePage.close();
    await probeBrowser.close();
    process.exit(0);
  }

  await probePage.close();
  await probeBrowser.close();

  const totalFrames = info.N;
  const start = Math.floor((SHARD * totalFrames) / SHARDS);
  const end = Math.floor(((SHARD + 1) * totalFrames) / SHARDS);
  const myFrames = [];
  for (let f = start; f < end; f++) myFrames.push(f);
  console.log(`Shard ${SHARD}/${SHARDS}: frames ${start}..${end - 1} (${myFrames.length} frames) across ${WORKERS} workers`);

  const t0 = Date.now();
  let done = 0;

  async function runWorker(wIdx) {
    const b = await launch({ headless: true });
    const p = await b.newPage(baseUrl, { width: WIDTH, height: HEIGHT });
    try {
      await p.waitFor('typeof window.bootFilm === "function"', 30000);
      await p.evaluate(`window.bootFilm({ width: ${WIDTH}, height: ${HEIGHT}, film: ${JSON.stringify(FILM)} })`);
      for (let i = wIdx; i < myFrames.length; i += WORKERS) {
        const frameIdx = myFrames[i];
        const t = frameIdx / info.fps;
        const b64 = await p.evaluate(`window.renderFrame(${t.toFixed(6)})`);
        fs.writeFileSync(path.join(OUT_DIR, `f_${String(frameIdx).padStart(5, '0')}.jpg`), Buffer.from(b64, 'base64'));
        done++;
        if (done % 10 === 0 || done === myFrames.length) {
          console.log(`[Shard ${SHARD}] ${done}/${myFrames.length} (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
        }
      }
      if (p.errors.length || p.failed.length) {
        throw new Error(`Worker ${wIdx} errors: ${JSON.stringify(p.errors)} failed: ${JSON.stringify(p.failed)}`);
      }
    } finally {
      await p.close();
      await b.close();
    }
  }

  await Promise.all(Array.from({ length: WORKERS }, (_, idx) => runWorker(idx)));
  console.log(`Shard ${SHARD} complete in ${((Date.now() - t0) / 1000).toFixed(1)}s`);
} finally {
  server.close();
}
