---
id: doc-001
title: Wave Function Collapse Concept
type: other
created_date: '2026-03-18 09:26'
---
# Wave Function Collapse (WFC) Algorithm

Wave Function Collapse is a procedural generation algorithm based on quantum mechanics concepts. It generates patterns that are locally similar to a given input or follow a set of predefined rules.

## Core Concepts

### 1. Tileset and Adjacency Rules
A set of tiles is defined, along with rules specifying which tiles can be adjacent to each other in specific directions (North, South, East, West).

### 2. Superposition
Initially, every cell in the grid is in a "superposition" of all possible tiles.

### 3. Entropy
Entropy represents the number of possible tiles a cell can take. A cell with many options has high entropy, while a cell with only one option has zero entropy (collapsed).

## The Algorithm

1. **Initialize:** Create a grid where every cell contains all possible tiles.
2. **Find Lowest Entropy:** Find the cell(s) with the minimum entropy (lowest number of possible tiles > 1). If multiple cells have the same lowest entropy, pick one randomly.
3. **Collapse:** Randomly pick one tile from the possible options for that cell and remove all others.
4. **Propagate:** Update the neighbors of the collapsed cell. For each neighbor, remove any tiles that are no longer compatible with the remaining tiles in the current cell. If a neighbor's possible tiles change, propagate that change to its neighbors.
5. **Iterate:** Repeat steps 2-4 until:
    - All cells are collapsed (success).
    - A cell has zero possible tiles (contradiction/failure).

## Implementation Strategy for p5.js
- Use a 2D array or a 1D array with index mapping for the grid.
- Each cell object should track its list of possible tile indices.
- A simple tileset can be represented by colors or simple shapes for a prototype.
