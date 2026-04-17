/**
 * plotter.js - Pen Plotter SVG Export Utilities
 * =============================================
 * Converts p5.js canvas paths into clean SVG files for AxiDraw/pen plotters.
 * Inspired by canvas-sketch's penplot.js and penplotsvg.js.
 *
 * Reference: guide--axidraw_axicli_hidden_line.md
 * AxiDraw CLI: axicli filename.svg --hiding
 *
 * @example
 *   import { PlotterUtils } from './plotter.js';
 *   PlotterUtils.exportPolylines(myLines, { size: 'A4', dpi: 300 });
 */

import { getPaperDimensions, mmToPx } from "./paper-sizes.js";

// SVG conversion constant: pixels per mm (at 96 DPI reference)
const TO_PX = 3.7795275591; // 96 DPI / 25.4 mm per inch
const DEFAULT_LINE_WIDTH_MM = 0.3;

export const PlotterUtils = {
  /**
   * Export polylines (array of point arrays) as an SVG file.
   * @param {Array<Array<[number, number]>>} polylines - Array of polylines
   * @param {Object} options - Export options
   * @param {string} options.size - Paper size (e.g., "A4", "letter")
   * @param {number} options.dpi - Resolution (default: 300)
   * @param {number} options.margin - Margin in mm (default: 10)
   * @param {number} options.penWidth - Pen width in mm (default: 0.3)
   * @param {number} options.units - Units: "mm" or "in" (default: "mm")
   */
  exportPolylines(polylines, options = {}) {
    const {
      size = "A4",
      dpi = 300,
      margin = 10,
      penWidth = DEFAULT_LINE_WIDTH_MM,
      units = "mm",
    } = options;

    const dimensions = getPaperDimensions(size, dpi);
    if (!dimensions) {
      throw new Error(`Unknown paper size: ${size}`);
    }

    const marginPx = mmToPx(margin, dpi);
    const drawWidth = dimensions.width - marginPx * 2;
    const drawHeight = dimensions.height - marginPx * 2;

    // Build SVG path commands from polylines
    const pathData = this.polylinesToSVGPath(polylines, units);

    // SVG dimensions in mm for proper physical sizing
    const widthMm = (dimensions.width / dpi) * 25.4;
    const heightMm = (dimensions.height / dpi) * 25.4;
    const viewWidth = drawWidth;
    const viewHeight = drawHeight;

    const svg = `<?xml version="1.0" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
  "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<svg width="${widthMm.toFixed(3)}mm" height="${heightMm.toFixed(3)}mm"
     xmlns="http://www.w3.org/2000/svg" version="1.1"
     viewBox="0 0 ${viewWidth} ${viewHeight}">
  <g transform="translate(${marginPx}, ${marginPx})">
    <path d="${pathData}"
          fill="none"
          stroke="#000000"
          stroke-width="${penWidth}"
          stroke-linecap="round"
          stroke-linejoin="round"/>
  </g>
</svg>`;

    this._download(svg, `plot-${Date.now()}.svg`);
  },

  /**
   * Convert an array of polylines to an SVG path string.
   * @param {Array<Array<[number, number]>>} polylines
   * @param {string} units
   * @returns {string} SVG path data string
   */
  polylinesToSVGPath(polylines, units = "mm") {
    const decimalPlaces = 3;
    const commands = [];

    for (const line of polylines) {
      for (let j = 0; j < line.length; j++) {
        const point = line[j];
        const type = j === 0 ? "M" : "L";
        const x = point[0].toFixed(decimalPlaces);
        const y = point[1].toFixed(decimalPlaces);
        commands.push(`${type}${x} ${y}`);
      }
    }

    return commands.join(" ");
  },

  /**
   * Export lines drawn on a canvas element as SVG.
   * @param {HTMLCanvasElement} canvas
   * @param {Object} options
   */
  exportFromCanvas(canvas, options = {}) {
    // Get canvas image data and trace edges (simplified approach)
    // For full precision, use the p5.svg renderer or manual path collection
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    // Simple raster-to-SVG fallback (wraps canvas as image)
    const dataUrl = canvas.toDataURL();
    const svg = `<?xml version="1.0" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <image href="${dataUrl}" x="0" y="0" width="${width}" height="${height}"/>
</svg>`;

    this._download(svg, `canvas-export-${Date.now()}.svg`);
  },

  /**
   * Collect lines from a p5 instance and export as SVG.
   * @param {Object} p5Instance - Active p5 instance
   * @param {Array} lines - Array of line segments [{x1,y1,x2,y2}, ...]
   * @param {Object} options
   */
  exportLines(p5Instance, lines, options = {}) {
    // Convert line segments to polylines
    const polylines = lines.map((line) => [
      [line.x1, line.y1],
      [line.x2, line.y2],
    ]);
    this.exportPolylines(polylines, options);
  },

  /**
   * Create a clipping path for the drawing area (margin-safe zone).
   * @param {number} width - Drawing width in pixels
   * @param {number} height - Drawing height in pixels
   * @param {number} margin - Margin in mm
   * @param {number} dpi
   * @returns {string} SVG clipPath definition
   */
  createClipPath(width, height, margin, dpi) {
    const m = mmToPx(margin, dpi);
    return `<clipPath id="draw-area">
  <rect x="${m}" y="${m}" width="${width - m * 2}" height="${height - m * 2}"/>
</clipPath>`;
  },

  /**
   * Quick export with minimal options.
   * @param {Array<Array>} polylines
   * @param {string} size
   */
  quickExport(polylines, size = "A4") {
    this.exportPolylines(polylines, { size, dpi: 300 });
  },

  _download(content, filename) {
    const blob = new Blob([content], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = filename;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  },
};

/**
 * Hidden Line Removal Helper
 * ===========================
 * For AxiDraw's --hiding flag, foreground objects must have a fill.
 * This utility adds a white fill to paths for proper occlusion.
 */
export const HiddenLineHelper = {
  /**
   * Wrap SVG paths with a white fill for hidden-line removal.
   * @param {string} svgContent - Raw SVG string
   * @param {string} fillColor - Fill color (default: "#ffffff")
   * @returns {string} Modified SVG with fills
   */
  addFillsForHiding(svgContent, fillColor = "#ffffff") {
    // Add fill to all paths that don't have one
    return svgContent.replace(
      /<path\s+([^>]*stroke="[^"]*"[^>]*)>/g,
      `<path $1 fill="${fillColor}">`,
    );
  },

  /**
   * Create a foreground rectangle for hiding (covers lines behind it).
   * @param {number} width
   * @param {number} height
   * @param {string} fillColor
   * @returns {string} SVG rect element
   */
  createForegroundRect(width, height, fillColor = "#ffffff") {
    return `<rect width="${width}" height="${height}" fill="${fillColor}" />`;
  },
};

export default PlotterUtils;
