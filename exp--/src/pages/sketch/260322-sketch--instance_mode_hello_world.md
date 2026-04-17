---
title: "Instance Mode Hello World"
date: "260322"
description: "First sketch using the new Instance Mode architecture. A simple rotating square."
canvas:
  width: 800
  height: 800
  background: "#f0f0f0"
---

<script>
export default function sketch(p) {
  let rotation = 0;
  let cols = 4;
  let rows = 4;
  let cellSize;
  let gap = 20;

  p.setup = function() {
    p.createCanvas(800, 800);
    p.background("#f0f0f0");
    p.stroke(0);
    p.noFill();
    cellSize = (p.width - gap * (cols + 1)) / cols;
  };

  p.draw = function() {
    p.background("#f0f0f0");

    for (let i = 0; i < cols; i++) {
      for (let j = 0; j < rows; j++) {
        const x = gap + i * (cellSize + gap) + cellSize / 2;
        const y = gap + j * (cellSize + gap) + cellSize / 2;

        p.push();
        p.translate(x, y);
        p.rotate(p.frameCount * 0.01 + i * 0.3 + j * 0.5);
        p.rectMode(p.CENTER);
        p.strokeWeight(1 + i * 0.3);
        p.rect(0, 0, cellSize * 0.8, cellSize * 0.8);
        p.pop();
      }
    }

    // Stop after 500 frames
    if (p.frameCount > 500) {
      p.noLoop();
    }
  };
}
</script>

<style>
  p {
    display: block;
  }
</style>
