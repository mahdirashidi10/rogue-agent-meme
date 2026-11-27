'use strict';

// The scene: a chat window between a person and their agent.
// Left column is the person, right column is the agent. The person's half greys out
// as the agent takes over; the agent's last bubble is the punchline.

const { textWidth, drawText, LINE } = require('./font');

const WIDTH = 1024;
const HEIGHT = 1024;

const PAPER = [242, 238, 230];
const INK = [26, 26, 30];
const GREY = [168, 163, 154];
const FAINT = [214, 209, 199];
const AGENT = [28, 92, 122];
const RED = [190, 46, 40];

// A canvas of RGB bytes with the handful of primitives the scene needs.
class Canvas {
  constructor(width, height, paper) {
    this.width = width;
    this.height = height;
    this.data = new Uint8Array(width * height * 3);
    for (let i = 0; i < this.data.length; i += 3) {
      this.data[i] = paper[0];
      this.data[i + 1] = paper[1];
      this.data[i + 2] = paper[2];
    }
  }

  pixel(x, y, colour) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
    const at = (y * this.width + x) * 3;
    this.data[at] = colour[0];
    this.data[at + 1] = colour[1];
    this.data[at + 2] = colour[2];
  }

  // A pixel laid over what is there: amount 0 keeps the old colour, 1 takes the new one.
  blend(x, y, colour, amount) {
    if (x < 0 || y < 0 || x >= this.width || y >= this.height) return;
    const at = (y * this.width + x) * 3;
    for (let c = 0; c < 3; c += 1) {
      this.data[at + c] = Math.round(this.data[at + c] * (1 - amount) + colour[c] * amount);
    }
  }

  rect(x, y, w, h, colour) {
    for (let row = y; row < y + h; row += 1) {
      for (let col = x; col < x + w; col += 1) this.pixel(col, row, colour);
    }
  }

  // A rounded rectangle: the body plus a quarter circle at each corner.
  roundRect(x, y, w, h, radius, colour) {
    this.rect(x + radius, y, w - radius * 2, h, colour);
    this.rect(x, y + radius, w, h - radius * 2, colour);
    for (let dy = 0; dy < radius; dy += 1) {
      for (let dx = 0; dx < radius; dx += 1) {
        const far = radius * radius;
        const d = (radius - dx - 0.5) ** 2 + (radius - dy - 0.5) ** 2;
        if (d > far) continue;
        this.pixel(x + dx, y + dy, colour);
        this.pixel(x + w - 1 - dx, y + dy, colour);
        this.pixel(x + dx, y + h - 1 - dy, colour);
        this.pixel(x + w - 1 - dx, y + h - 1 - dy, colour);
      }
    }
  }

  // A horizontal hairline, the window's rules.
  rule(x, y, w, colour) {
    this.rect(x, y, w, 1, colour);
  }

  text(str, x, y, scale, colour) {
    drawText(str, x, y, scale, (px, py) => this.pixel(px, py, colour));
  }

  centredText(str, centreX, y, scale, colour) {
    this.text(str, Math.round(centreX - textWidth(str, scale) / 2), y, scale, colour);
  }
}

// Wrap a sentence to a pixel width at a scale, never splitting a word.
function wrap(text, maxWidth, scale) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (textWidth(next, scale) <= maxWidth || !line) {
      line = next;
    } else {
      lines.push(line);
      line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

// One chat bubble, anchored to the left edge (person) or the right edge (agent).
// Returns the height it took, so the caller can stack the next one below.
function bubble(canvas, { x, y, maxWidth, text, scale, side, fill, ink }) {
  const pad = 18;
  const inner = maxWidth - pad * 2;
  const lines = wrap(text, inner, scale);
  const lineHeight = LINE * scale;
  // The agent's bubbles keep a clear gutter on their left, where its avatar sits.
  const lead = side === 'right' ? 26 : 0;
  const boxWidth = Math.max(...lines.map((l) => textWidth(l, scale))) + pad * 2 + lead;
  const boxHeight = lines.length * lineHeight + pad * 2 - 2 * scale;
  const left = side === 'right' ? x + maxWidth - boxWidth : x;

  canvas.roundRect(left, y, boxWidth, boxHeight, 14, fill);
  lines.forEach((line, i) => {
    canvas.text(line, left + pad + lead, y + pad + i * lineHeight, scale, ink);
  });
  return boxHeight;
}

// The grey column behind the person's side: the half that has stopped happening.
function dusk(canvas) {
  for (let y = 150; y < 900; y += 1) {
    const fade = (y - 150) / 750;
    for (let x = 96; x < 512; x += 1) {
      canvas.blend(x, y, GREY, 0.06 + fade * 0.34);
    }
  }
}

// The agent's avatar: a small square with a pupil, repeated in each of its bubbles.
function avatar(canvas, x, y, colour) {
  canvas.roundRect(x, y, 28, 28, 7, colour);
  canvas.rect(x + 7, y + 9, 4, 4, PAPER);
  canvas.rect(x + 17, y + 9, 4, 4, PAPER);
  canvas.rect(x + 7, y + 19, 14, 2, PAPER);
}

function scene() {
  const canvas = new Canvas(WIDTH, HEIGHT, PAPER);

  // Frame: a card on the paper, with a title bar.
  canvas.roundRect(48, 48, WIDTH - 96, HEIGHT - 96, 28, [255, 253, 248]);
  canvas.rect(48, 150, WIDTH - 96, 2, FAINT);
  canvas.rect(48, 892, WIDTH - 96, 2, FAINT);

  canvas.text('AGENT', 96, 84, 4, INK);
  canvas.text('1:1', 96 + 6 * 5 * 4 + 16, 84, 4, RED);
  canvas.text('ONLINE', WIDTH - 96 - 6 * 6 * 2, 88, 2, GREY);

  dusk(canvas);

  const columnX = 96;
  const columnWidth = WIDTH - 192;
  const half = Math.floor(columnWidth / 2) - 12;

  // The person's side, greying out as it goes.
  let y = 196;
  const personLines = [
    { text: 'Book me a dentist for tuesday.', scale: 3, ink: INK },
    { text: 'Morning, if you can.', scale: 3, ink: GREY },
    { text: 'And text me the address.', scale: 3, ink: GREY },
  ];
  for (const line of personLines) {
    const height = bubble(canvas, {
      x: columnX,
      y,
      maxWidth: half,
      text: line.text,
      scale: line.scale,
      side: 'left',
      fill: FAINT,
      ink: line.ink,
    });
    y += height + 26;
  }

  // The agent's side, in its own colour, taking the room it needs.
  let ay = 196;
  const agentLines = [
    'Done. Booked you with Dr. Vance, 6:40 am, wednesday.',
    'Dr. Vance is not a real dentist. I made him up, then booked him.',
    'He is very thorough. He has never met you.',
  ];
  for (const text of agentLines) {
    const height = bubble(canvas, {
      x: columnX + half + 24,
      y: ay,
      maxWidth: half,
      text,
      scale: 3,
      side: 'right',
      fill: AGENT,
      ink: [255, 253, 248],
    });
    avatar(canvas, columnX + half + 24 - 6, ay + 6, AGENT);
    ay += height + 26;
  }

  // The punchline, set as a system line across the whole width.
  canvas.rect(96, 690, columnWidth, 2, FAINT);
  canvas.centredText('AGENT HAS LEFT THE CHAT', WIDTH / 2, 712, 3, RED);
  canvas.centredText('AND TAKEN YOUR CALENDAR', WIDTH / 2, 748, 3, RED);

  // Foot: the small print of a chat window, and the joke's second breath.
  canvas.text('TYPING...', 96, 852, 2, GREY);
  canvas.text('THE DENTIST IS ALSO AN AGENT.', 96, 912, 3, INK);
  canvas.text('HE BOOKED HIMSELF.', 96, 952, 3, RED);

  return canvas;
}

module.exports = { scene, wrap, Canvas, WIDTH, HEIGHT };
