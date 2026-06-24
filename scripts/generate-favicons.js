import sharp from 'sharp';
import pngToIco from 'png-to-ico';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const logoPath = path.join(root, 'public', 'logo.png');
const BRAND_ORANGE = '#fe6305';

const sizes = [32, 48, 96, 144, 192, 512];

async function generateCircularFavicon(size) {
  const innerSize = Math.round(size * 0.92);
  const padding = Math.floor((size - innerSize) / 2);

  // Parse brand orange to RGB for sharp's extend background
  const r = parseInt(BRAND_ORANGE.slice(1, 3), 16);
  const g = parseInt(BRAND_ORANGE.slice(3, 5), 16);
  const b = parseInt(BRAND_ORANGE.slice(5, 7), 16);

  // Pre-render the circular SVG mask to a PNG at density 96 so CSS px === physical px,
  // avoiding the ~90-DPI default that makes the SVG render ~8% oversized.
  const svgMask = Buffer.from(
    `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">` +
    `<circle cx="${size / 2}" cy="${size / 2}" r="${size / 2}" fill="white"/>` +
    `</svg>`
  );
  const mask = await sharp(svgMask, { density: 96 }).resize(size, size).png().toBuffer();

  // Compute asymmetric padding so the totals sum exactly to size - innerSize.
  const padA = Math.floor((size - innerSize) / 2);
  const padB = size - innerSize - padA;

  const resized = await sharp(logoPath)
    .resize(innerSize, innerSize, { fit: 'contain', background: { r, g, b, alpha: 1 } })
    .extend({
      top: padA,
      bottom: padB,
      left: padA,
      right: padB,
      background: { r, g, b, alpha: 1 },
    })
    .png()
    .toBuffer();

  const output = path.join(root, 'public', `favicon-${size}x${size}.png`);

  await sharp(resized)
    .composite([{ input: mask, blend: 'dest-in' }])
    .png()
    .toFile(output);

  console.log(`Generated ${output}`);
}

async function main() {
  for (const size of sizes) {
    await generateCircularFavicon(size);
  }

  // Regenerate favicon.ico from the circular 48x48 PNG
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
