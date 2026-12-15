import fs from 'node:fs/promises';
import path from 'node:path';

const IMG_DIR = path.resolve('public/images/colleges');
const MANIFEST_PATH = path.resolve('data/odisha_college_logos/manifest.json');

function detectActualExtension(buf) {
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return '.png';
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return '.jpg';
  if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) return '.gif';
  if (buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP') return '.webp';
  const head = buf.subarray(0, 240).toString('utf8');
  if (/^\s*(<\?xml|<svg|<!--)/i.test(head)) return '.svg';
  return null;
}

async function run() {
  const renamed = new Map();
  const files = await fs.readdir(IMG_DIR);

  for (const file of files) {
    const fullPath = path.join(IMG_DIR, file);
    const buf = await fs.readFile(fullPath);
    const currentExt = path.extname(file).toLowerCase();
    const actualExt = detectActualExtension(buf);
    if (actualExt && actualExt !== currentExt) {
      const nextFile = file.slice(0, -currentExt.length) + actualExt;
      await fs.rename(fullPath, path.join(IMG_DIR, nextFile));
      renamed.set(file, nextFile);
    }
  }

  const manifest = JSON.parse(await fs.readFile(MANIFEST_PATH, 'utf8'));
  let updatedCount = 0;
  for (const entry of manifest) {
    if (renamed.has(entry.filename)) {
      entry.filename = renamed.get(entry.filename);
      updatedCount++;
    }
  }

  await fs.writeFile(MANIFEST_PATH, JSON.stringify(manifest, null, 2) + '\n', 'utf8');
  console.log(`Renamed ${renamed.size} mismatched logo files; updated ${updatedCount} manifest entries.`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
