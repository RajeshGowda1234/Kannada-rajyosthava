import fs from 'fs';
import path from 'path';

function walk(dir, out = []) {
  for (const n of fs.readdirSync(dir)) {
    const f = path.join(dir, n);
    if (fs.statSync(f).isDirectory()) walk(f, out);
    else if (/\.(js|jsx)$/.test(n)) out.push(f);
  }
  return out;
}

const urls = new Set();
for (const f of walk('src')) {
  const t = fs.readFileSync(f, 'utf8');
  for (const m of t.matchAll(/https:\/\/upload\.wikimedia\.org[^'")\s]+/g)) urls.add(m[0]);
}

const list = [...urls];
let ok = 0;
const bad = [];
for (let i = 0; i < list.length; i += 6) {
  const chunk = list.slice(i, i + 6);
  const results = await Promise.all(chunk.map(async (u) => {
    try {
      const r = await fetch(u, {
        method: 'GET',
        headers: { 'User-Agent': 'KannadaRajyotsavaEducational/1.0', Range: 'bytes=0-200' },
      });
      return [r.status, u];
    } catch (e) {
      return ['ERR', u];
    }
  }));
  for (const [s, u] of results) {
    if (s === 200 || s === 206) ok += 1;
    else bad.push(`${s} ${u}`);
  }
}
console.log('ok', ok, 'bad', bad.length, 'total', list.length);
for (const line of bad) console.log(line);
