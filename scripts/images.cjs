// One-time conversion (Sharp 0.35.6). Always use the original, uncropped art.
const sharp = require('sharp');
const fs = require('node:fs');
const path = require('node:path');
process.chdir(path.resolve(__dirname, '..'));
fs.mkdirSync('assets/screen', { recursive: true });
async function convert(source, widths) {
  const name = path.parse(source).name;
  for (const width of widths) {
    const info = await sharp('assets/' + source)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 93, alphaQuality: 100, effort: 5, smartSubsample: true })
      .toFile('assets/screen/' + name + '-' + width + '.webp');
    console.log(name, info.width, info.height, info.size);
  }
}
Promise.all([
  ...fs.readdirSync('assets').filter(file => /^banner-.*\.png$/.test(file))
    .map(file => convert(file, [960, 1920, 3840])),
  convert('retrato.webp', [640, 1024, 1440])
]).catch(error => { console.error(error); process.exitCode = 1; });
