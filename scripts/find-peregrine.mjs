import { list } from '@vercel/blob';

const { blobs } = await list({ prefix: 'reports/', limit: 500 });
const results = await Promise.all(
  blobs.map(async (b) => {
    const r = await fetch(b.url, { cache: 'no-store' });
    if (!r.ok) return null;
    return r.json();
  })
);
const peregrines = results
  .filter(Boolean)
  .filter((r) => (r.name || '').toLowerCase().includes('peregrine'));
console.log(JSON.stringify(peregrines, null, 2));
