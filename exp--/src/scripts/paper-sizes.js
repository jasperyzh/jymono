/**
 * paper-sizes.js
 * ===============
 * Standardized paper sizes mapped to pixels at various DPI settings.
 * Used for pen plotter artwork and print-ready exports.
 *
 * Reference: https://en.wikipedia.org/wiki/Paper_size
 * Based on canvas-sketch paper-sizes.js by Matt DesLauriers
 *
 * @example
 *   import { PAPER_SIZES, mmToPx, inToPx } from './paper-sizes.js';
 *   const a4px = mmToPx(210, 300); // A4 width at 300 DPI
 */

const MM_PER_INCH = 25.4;

export const PAPER_SIZES = {
  // ISO 216 A-Series (mm)
  "4a0": { width: 1682, height: 2378 },
  "2a0": { width: 1189, height: 1682 },
  a0: { width: 841, height: 1189 },
  a1: { width: 594, height: 841 },
  a2: { width: 420, height: 594 },
  a3: { width: 297, height: 420 },
  a4: { width: 210, height: 297 },
  a5: { width: 148, height: 210 },
  a6: { width: 105, height: 148 },
  a7: { width: 74, height: 105 },
  a8: { width: 52, height: 74 },
  a9: { width: 37, height: 52 },
  a10: { width: 26, height: 37 },

  // ISO 269 B-Series (mm)
  b0: { width: 1000, height: 1414 },
  b1: { width: 707, height: 1000 },
  b2: { width: 500, height: 707 },
  b3: { width: 353, height: 500 },
  b4: { width: 250, height: 353 },
  b5: { width: 176, height: 250 },
  b6: { width: 125, height: 176 },
  b7: { width: 88, height: 125 },
  b8: { width: 62, height: 88 },
  b9: { width: 44, height: 62 },
  b10: { width: 31, height: 44 },

  // ISO 217 C-Series (mm)
  c0: { width: 917, height: 1297 },
  c1: { width: 648, height: 917 },
  c2: { width: 458, height: 648 },
  c3: { width: 324, height: 458 },
  c4: { width: 229, height: 324 },
  c5: { width: 162, height: 229 },
  c6: { width: 114, height: 162 },
  c7: { width: 81, height: 114 },
  c8: { width: 57, height: 81 },
  c9: { width: 40, height: 57 },
  c10: { width: 28, height: 40 },

  // North American sizes (inches)
  letter: { width: 8.5, height: 11, units: "in" },
  legal: { width: 8.5, height: 14, units: "in" },
  ledger: { width: 11, height: 17, units: "in" },
  tabloid: { width: 11, height: 17, units: "in" },
  "ansi-a": { width: 8.5, height: 11, units: "in" },
  "ansi-b": { width: 11, height: 17, units: "in" },
  "ansi-c": { width: 17, height: 22, units: "in" },
  "ansi-d": { width: 22, height: 34, units: "in" },
  "ansi-e": { width: 34, height: 44, units: "in" },

  // Architectural sizes (inches)
  "arch-a": { width: 9, height: 12, units: "in" },
  "arch-b": { width: 12, height: 18, units: "in" },
  "arch-c": { width: 18, height: 24, units: "in" },
  "arch-d": { width: 24, height: 36, units: "in" },
  "arch-e": { width: 36, height: 48, units: "in" },
  "arch-e1": { width: 30, height: 42, units: "in" },
  "arch-e2": { width: 26, height: 38, units: "in" },
  "arch-e3": { width: 27, height: 39, units: "in" },

  // Photographic (inches)
  "2r": { width: 2.5, height: 3.5, units: "in" },
  "3r": { width: 3.5, height: 5, units: "in" },
  "4r": { width: 4, height: 6, units: "in" },
  "5r": { width: 5, height: 7, units: "in" },
  "6r": { width: 6, height: 8, units: "in" },
  "8r": { width: 8, height: 10, units: "in" },
  "10r": { width: 10, height: 12, units: "in" },
  "11r": { width: 11, height: 14, units: "in" },
  "12r": { width: 12, height: 15, units: "in" },
};

/**
 * Convert mm to pixels at a given DPI.
 * @param {number} mm - Millimeters
 * @param {number} dpi - Dots per inch
 * @returns {number} Pixel value
 */
export function mmToPx(mm, dpi = 96) {
  const inches = mm / MM_PER_INCH;
  return Math.round(inches * dpi);
}

/**
 * Convert inches to pixels at a given DPI.
 * @param {number} inches - Inches
 * @param {number} dpi - Dots per inch
 * @returns {number} Pixel value
 */
export function inToPx(inches, dpi = 96) {
  return Math.round(inches * dpi);
}

/**
 * Get paper dimensions in pixels at a given DPI.
 * @param {string} size - Paper size name (e.g., "A4", "letter")
 * @param {number} dpi - Dots per inch (default: 300 for print)
 * @returns {{width: number, height: number}|null} Dimensions in pixels
 */
export function getPaperDimensions(size, dpi = 300) {
  const lowerSize = size.toLowerCase().replace(/\s+/g, "-");
  const paper = PAPER_SIZES[lowerSize];

  if (!paper) {
    console.warn(`[paper-sizes] Unknown paper size: ${size}`);
    return null;
  }

  if (paper.units === "in") {
    return {
      width: inToPx(paper.width, dpi),
      height: inToPx(paper.height, dpi),
    };
  }

  return {
    width: mmToPx(paper.width, dpi),
    height: mmToPx(paper.height, dpi),
  };
}

/**
 * Get all available paper size names.
 * @returns {string[]} Array of paper size names
 */
export function getPaperSizeNames() {
  return Object.keys(PAPER_SIZES);
}

export default PAPER_SIZES;
