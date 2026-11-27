'use strict';

// Entrypoint: draws the scene and writes it out as a PNG.
//   node build.js [output-path]
// Deterministic: the same scene writes the same bytes every run.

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

  process.stdout.write(`wrote ${outPath} (${WIDTH}x${HEIGHT}, ${png.length} bytes)\n`);
}

main();
