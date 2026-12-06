const urls = [
  'https://upload.wikimedia.org/wikipedia/commons/b/be/Kuvempu.jpg',
  'https://upload.wikimedia.org/wikipedia/en/5/50/DRBendre.jpg',
  'https://upload.wikimedia.org/wikipedia/kn/6/6c/Gka.jpg',
  'https://upload.wikimedia.org/wikipedia/kn/9/9c/Gokak.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Mysore_Palace_Morning.jpg/1280px-Mysore_Palace_Morning.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f5/Jog_Falls_05092016.jpg/960px-Jog_Falls_05092016.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Bisi_Bele_Bath_%28Bisibelebath%29.JPG/960px-Bisi_Bele_Bath_%28Bisibelebath%29.JPG',
  'https://upload.wikimedia.org/wikipedia/commons/b/be/Belgaum_Fort.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Dollu-kunitha.jpg/960px-Dollu-kunitha.jpg',
  'https://upload.wikimedia.org/wikipedia/commons/0/0f/Adikavi_Pampa.png',
];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
for (const u of urls) {
  await sleep(800);
  const r = await fetch(u, { headers: { 'User-Agent': 'KannadaRajyotsavaEducational/1.0' } });
  console.log(r.status, r.headers.get('content-type'), u.slice(40, 110));
}
