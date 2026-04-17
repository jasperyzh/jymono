/**
 * new-sketch.js - Sketch Generator Script
 * ========================================
 * Generates a new sketch file in src/content/sketches/
 * Usage: node scripts/new-sketch.js <sketch_name> [options]
 *
 * Options:
 *   --plotter    Include pen plotter boilerplate (A4 canvas, SVG export)
 *   --a4         Set canvas size to A4 (300 DPI) - 2480x3508 px
 *   --a3         Set canvas size to A3 (300 DPI) - 3508x4961 px
 *
 * @example
 *   node scripts/new-sketch.js particle_flow
 *   node scripts/new-sketch.js sine_waves --plotter
 *   node scripts/new-sketch.js grid_pattern --a4 --plotter
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..");

const args = process.argv.slice(2);

// Parse options
const options = {
  plotter: false,
  size: "square", // "square", "a4", "a3"
};

const positionalArgs = [];
for (const arg of args) {
  if (arg === "--plotter") {
    options.plotter = true;
  } else if (arg === "--a4") {
    options.size = "a4";
  } else if (arg === "--a3") {
    options.size = "a3";
  } else {
    positionalArgs.push(arg);
  }
}

if (positionalArgs.length === 0) {
  console.error("❌ Error: Please provide a name for the sketch.");
  console.error(
    "Usage: node scripts/new-sketch.js <sketch_name> [--plotter] [--a4|--a3]",
  );
  console.error("");
  console.error("Options:");
  console.error(
    "  --plotter    Include pen plotter boilerplate (SVG export, plotter dimensions)",
  );
  console.error("  --a4         Set canvas to A4 size (300 DPI)");
  console.error("  --a3         Set canvas to A3 size (300 DPI)");
  process.exit(1);
}

const sketchName = positionalArgs
  .join("_")
  .replace(/[^a-z0-9_]/gi, "")
  .toLowerCase();

// Generate YYMMDD date string
const date = new Date();
const yy = String(date.getFullYear()).slice(-2);
const mm = String(date.getMonth() + 1).padStart(2, "0");
const dd = String(date.getDate()).padStart(2, "0");
const dateStr = `${yy}${mm}${dd}`;

const filename = `${dateStr}-sketch--${sketchName}.md`;
const destPath = path.join(projectRoot, "src", "content", "sketches", filename);

// Canvas dimensions based on size
const dimensions = {
  square: { width: 800, height: 800, plotter: "1:1" },
  a4: { width: 2480, height: 3508, plotter: "A4" },
  a3: { width: 3508, height: 4961, plotter: "A3" },
};

const dim = dimensions[options.size];

const sketchCode = generateSketchTemplate(
  sketchName.replace(/_/g, " "),
  dim,
  options.plotter,
);

if (fs.existsSync(destPath)) {
  console.error(`❌ Error: Sketch already exists at ${destPath}`);
  process.exit(1);
}

try {
  fs.writeFileSync(destPath, sketchCode);
  console.log(
    `✅ Successfully created new sketch: src/content/sketches/${filename}`,
  );
  console.log(`\nOpen http://localhost:4321/sketches/${dateStr} to view it.`);
  console.log("\nTo start the dev server:");
  console.log("  cd exp-- && npm run dev");
  if (options.plotter) {
    console.log("\n📐 Pen Plotter mode enabled:");
    console.log(`  - Canvas: ${dim.width}x${dim.height}px (${dim.plotter})`);
    console.log("  - SVG export ready (press 's' or '8' in sketch)");
  }
} catch (error) {
  console.error("❌ Error creating sketch:", error);
  process.exit(1);
}

function generateSketchTemplate(name, dim, isPlotter) {
  const year = new Date().getFullYear();
  const plotterBlock = isPlotter
    ? `
plotter:
  enabled: true
  size: "${dim.plotter}"
  dpi: 300
  margin: 10          # mm
  pen_width: 0.3      # mm (0.3mm gel pen typical)
`
    : "";

  const plotterSetup = isPlotter
    ? `
// --- PLOTTER SETTINGS (used by LayoutSketch for SVG export) ---
const PLOTTER = {
  enabled: true,
  size: "${dim.plotter}",
  dpi: 300,
  margin: 10,        // mm
  penWidth: 0.3,     // mm
};
`
    : "";

  return `---
title: "${name}"
date: "${dateStr}"
description: ""

canvas:
  width: ${dim.width}
  height: ${dim.height}
  background: "#ffffff"

${plotterBlock}
---

<!--
  HOW TO WRITE INSTANCE MODE SKETCHES
  ====================================

  This file uses p5.js Instance Mode. Your sketch code goes inside the
  'export default function sketch(p)' block below.

  To convert from Global Mode (p5 online editor):
  1. Wrap ALL p5 functions/variables with 'p.'
     - createCanvas() -> p.createCanvas()
     - background()   -> p.background()
     - mouseX, mouseY -> p.mouseX, p.mouseY
     - PI, HALF_PI    -> p.PI, p.HALF_PI
     - random()       -> p.random()
     - noise()        -> p.noise()
  2. Wrap setup() and draw() as:
     - p.setup = function() { ... }
     - p.draw = function() { ... }
  3. Remove 'function' keyword before setup/draw

  EXAMPLE CONVERSION:
  ===================
  GLOBAL MODE (p5 online editor):
  --------------------
  function setup() {
    createCanvas(400, 400);
    background(220);
  }

  function draw() {
    ellipse(mouseX, mouseY, 50, 50);
  }

  INSTANCE MODE (this file):
  ---------------------------
  export default function sketch(p) {
    p.setup = function() {
      p.createCanvas(400, 400);
      p.background(220);
    };

    p.draw = function() {
      p.ellipse(p.mouseX, p.mouseY, 50, 50);
    };
  }
-->

<script>
// IMPORTS: Add any additional utilities or libraries here
// Example: import { someUtility } from '../scripts/utils.js';
// If using HatchFill or PixelDisplay, they are available globally via LayoutSketch

${plotterSetup}

// YOUR SKETCH CODE HERE
// ---------------------
export default function sketch(p) {
  // Called once when the sketch is initialized
  p.setup = function() {
    p.createCanvas(${dim.width}, ${dim.height});
    p.background("#ffffff");
    p.noFill();
    p.stroke(0);
    p.strokeWeight(1);
  };

  // Called continuously after setup()
  p.draw = function() {
    // Example: draw a rotating square
    const cx = p.width / 2;
    const cy = p.height / 2;
    const size = 200;

    p.push();
    p.translate(cx, cy);
    p.rotate(p.frameCount * 0.02);
    p.rectMode(p.CENTER);
    p.rect(0, 0, size, size);
    p.pop();

    // Stop looping after 1 rotation (optional)
    if (p.frameCount > 314) {
      p.noLoop();
    }
  };
}
</script>

<style>
/* Add sketch-specific styles here if needed */
</style>
`;
}
