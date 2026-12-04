// One-time script: moves the base64 images embedded in app.js into image files.
// Run from the repo root: node scripts/extract-images.js

const fs = require("fs");
const path = require("path");

const APP_FILE = "app.js";
const EXPECTED_COUNT = 433;

// Matches one question's image, e.g.
// "id":"2018-B1","y":2018,"n":1,"t":"OTH","img":"data:image/webp;base64,AAAA..."
const IMAGE_PATTERN =
  /("id":"(\d{4})-([A-Z]?\d+)","y":\d+,"n":\d+,"t":"[A-Z]+","img":")data:image\/webp;base64,([A-Za-z0-9+/=]+)"/g;

const source = fs.readFileSync(APP_FILE, "utf8");
const images = [];

// Swap each embedded image for a file path, remembering the image data.
const updated = source.replace(IMAGE_PATTERN, (match, prefix, year, number, base64) => {
  const filePath = `images/${year}/${number}.webp`;
  images.push({ filePath, base64 });
  return `${prefix}${filePath}"`;
});

// Safety check: stop before changing anything if the count is off.
if (images.length !== EXPECTED_COUNT) {
  console.error(`Expected ${EXPECTED_COUNT} images, found ${images.length}. Nothing was changed.`);
  process.exit(1);
}

// Write each image file.
for (const { filePath, base64 } of images) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, Buffer.from(base64, "base64"));
}

// Save app.js only once every image is written.
fs.writeFileSync(APP_FILE, updated);

const before = (Buffer.byteLength(source) / 1024 / 1024).toFixed(1);
const after = (Buffer.byteLength(updated) / 1024).toFixed(0);
console.log(`Wrote ${images.length} images. app.js: ${before} MB -> ${after} KB`);
