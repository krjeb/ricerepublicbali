import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const logoPath = path.join(root, 'public', 'logo-cropped.png');
const BRAND_ORANGE = '#DD6A39';

const sizes = [32, 48, 96, 144, 192, 512];

// logo.png has a solid #ee6126 background baked in.
// Chroma-key it out: pixels within `softEdge` of the bg colour get partial
// alpha; pixels within `hardEdge` become fully transparent.
const LOGO_BG = { r: 0xee, g: 0x61, b: 0x26 };
const HARD_EDGE = 20;
const SOFT_EDGE = 50;

async function removeLogoBg(inputBuffer) {
  const { data, info } = await sharp(inputBuffer)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { width, height } = info;
  const { r: br, g: bg, b: bb } = LOGO_BG;

  for (let i = 0; i < width * height; i++) {
    const o = i * 4;
    const dr = data[o] - br, dg = data[o + 1] - bg, db = data[o + 2] - bb;
    const dist = Math.sqrt(dr * dr + dg * dg + db * db);
    if (dist < HARD_EDGE) {
      data[o + 3] = 0;
    } else if (dist < SOFT_EDGE) {
      data[o + 3] = Math.round(((dist - HARD_EDGE) / (SOFT_EDGE - HARD_EDGE)) * 255);
    }
  }

  return sharp(data, { raw: { width, height, channels: 4 } }).png().toBuffer();
}

async function generateCircularFavicon(size) {
  const innerSize = Math.round(size * 0.72);
  const padA = Math.floor((size - innerSize) / 2);
  const padB = size - innerSize - padA;

  const r = parseInt(BRAND_ORANGE.slice(1, 3), 16);
  const g = parseInt(BRAND_ORANGE.slice(3, 5), 16);
  const b = parseInt(BRAND_ORANGE.slice(5, 7), 16);

  // Exact-color orange background as raw RGBA — bypasses sharp's gamma pipeline.
  const bgRaw = Buffer.alloc(size * size * 4);
  for (let i = 0; i < size * size; i++) {
    bgRaw[i * 4]     = r;
    bgRaw[i * 4 + 1] = g;
    bgRaw[i * 4 + 2] = b;
    bgRaw[i * 4 + 3] = 255;
  }
  const bgPng = await sharp(bgRaw, { raw: { width: size, height: size, channels: 4 } })
    .png()
    .toBuffer();

  // Resize logo to innerSize, strip its baked-in background, then pad to canvas.
  const logoResized = await sharp(logoPath)
    .resize(innerSize, innerSize, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  const logoNoBg = await removeLogoBg(logoResized);

  const logoPadded = await sharp(logoNoBg)
    .extend({ top: padA, bottom: padB, left: padA, right: padB, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();

  // Composite transparent-bg logo over exact-color background.
  const composited = await sharp(bgPng)
    .composite([{ input: logoPadded, blend: 'over' }])
    .png()
    .toBuffer();

  // Pre-render circular SVG mask at density 96 to guarantee exact pixel dimensions.
  const svgMask = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">` +
    `<circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="white"/>` +
    `</svg>`
  );
  const mask = await sharp(svgMask, { density: 96 }).resize(size, size).png().toBuffer();

  const output = path.join(root, 'public', `favicon-${size}x${size}.png`);

  await sharp(composited)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toFile(output);

  console.log(`Generated ${output}`);
}

async function main() {
  for (const size of sizes) {
    await generateCircularFavicon(size);
  }

  const src48 = path.join(root, 'public', 'favicon-48x48.png');
  const icoBuffer = await pngToIco([src48]);
  const icoPath = path.join(root, 'public', 'favicon.ico');
  fs.writeFileSync(icoPath, icoBuffer);
  console.log(`Generated ${icoPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
