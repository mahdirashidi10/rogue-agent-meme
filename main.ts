// Entrypoint: draws the scene and writes it out as a PNG.
//   node main.ts [output-path]
// The words live in src/copy.js, the drawing in src/scene.js, the PNG in src/render.js.
// Deterministic: the same scene writes the same bytes every run.
// The punchline lives in src/copy.js so the joke can be sharpened without touching the drawing.

const fs = require('node:fs');
const path = require('node:path');

const { scene, WIDTH, HEIGHT } = require('./src/scene');
const { encodePng } = require('./src/render');

function main() {
  const outPath = process.argv[2] || path.join(__dirname, 'out', 'meme.png');
  const canvas = scene();
  const png = encodePng(WIDTH, HEIGHT, canvas.data);

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, png);

  const kb = (png.length / 1024).toFixed(1);
  process.stdout.write(`wrote ${outPath} (${WIDTH}x${HEIGHT}, ${kb} KB)\n`);
}

main();
