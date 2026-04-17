/**
 * p5-instance-wrapper.js
 * ======================
 * Core p5 Instance Mode loader for sketch pages.
 * Handles canvas mounting, hotkeys, SVG/PNG export, and pen plotter integration.
 *
 * Usage:
 *   import { P5Wrapper } from '../scripts/p5-instance-wrapper.js';
 *   // Then in a <script type="module">:
 *   P5Wrapper.mount(sketchFn, containerId, options);
 */

import p5 from "p5";

export const P5Wrapper = {
  instances: new Map(),

  /**
   * Mount a p5 sketch into a container element.
   * @param {Function} sketchFn - The sketch function (export default function sketch(p) {...})
   * @param {string|HTMLElement} container - DOM element or ID string
   * @param {Object} options - Configuration options
   */
  mount(sketchFn, container, options = {}) {
    const containerEl =
      typeof container === "string"
        ? document.getElementById(container)
        : container;

    if (!containerEl) {
      console.error(`[P5Wrapper] Container not found: ${container}`);
      return null;
    }

    const id = containerEl.id || `p5-${Date.now()}`;

    if (this.instances.has(id)) {
      console.warn(
        `[P5Wrapper] Instance ${id} already mounted. Removing old instance.`,
      );
      this.instances.get(id).remove();
    }

    const instance = new p5(sketchFn, containerEl);
    this.instances.set(id, instance);

    return instance;
  },

  /**
   * Remove a p5 instance by container ID.
   * @param {string} id - Container ID
   */
  remove(id) {
    if (this.instances.has(id)) {
      this.instances.get(id).remove();
      this.instances.delete(id);
    }
  },

  /**
   * Capture the current canvas as PNG and trigger download.
   * @param {string} id - Container ID (optional, uses first instance)
   */
  async capturePNG(id) {
    let instance;
    if (id && this.instances.has(id)) {
      instance = this.instances.get(id);
    } else {
      const firstKey = this.instances.keys().next().value;
      if (firstKey) instance = this.instances.get(firstKey);
    }

    if (!instance) {
      console.error("[P5Wrapper] No p5 instance found for PNG export.");
      return;
    }

    const canvas = instance.canvas;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.download = `sketch-${Date.now()}.png`;
    link.href = dataUrl;
    link.click();
  },

  /**
   * Capture the current canvas as SVG (requires p5.svg renderer).
   * Falls back to canvas-based SVG generation.
   * @param {string} id - Container ID
   * @param {Object} plotterOptions - Pen plotter options
   */
  captureSVG(id, plotterOptions = {}) {
    let instance;
    if (id && this.instances.has(id)) {
      instance = this.instances.get(id);
    } else {
      const firstKey = this.instances.keys().next().value;
      if (firstKey) instance = this.instances.get(firstKey);
    }

    if (!instance) {
      console.error("[P5Wrapper] No p5 instance found for SVG export.");
      return;
    }

    const canvas = instance.canvas;
    const width = canvas?.width || instance.width;
    const height = canvas?.height || instance.height;

    // Try using the SVG renderer if available
    if (instance._renderer?.constructor.name === "SVGRenderer") {
      const svgEl = canvas.querySelector("svg");
      if (svgEl) {
        const serializer = new XMLSerializer();
        const svgStr = serializer.serializeToString(svgEl);
        this._downloadSVG(svgStr, plotterOptions);
        return;
      }
    }

    // Fallback: Convert canvas paths to SVG using PlotterUtils
    if (typeof PlotterUtils !== "undefined") {
      PlotterUtils.exportFromCanvas(canvas, plotterOptions);
    } else {
      console.warn(
        "[P5Wrapper] PlotterUtils not available. Using raster fallback.",
      );
      this._canvasToSVG(canvas, plotterOptions);
    }
  },

  _downloadSVG(svgString, options = {}) {
    const blob = new Blob([svgString], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.download = `sketch-${Date.now()}.svg`;
    link.href = url;
    link.click();
    URL.revokeObjectURL(url);
  },

  _canvasToSVG(canvas, options = {}) {
    // Simple fallback: export canvas as-is wrapped in SVG
    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    const svg = `<?xml version="1.0" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <image href="${canvas.toDataURL()}" width="${width}" height="${height}"/>
</svg>`;

    this._downloadSVG(svg, options);
  },

  /**
   * Collect all drawn lines from the canvas for pen plotting.
   * Uses the PlotterUtils if available for precise SVG generation.
   * @param {string} id - Container ID
   * @param {Object} plotterOptions - Paper size, units, etc.
   */
  exportForPlotter(id, plotterOptions = {}) {
    const defaults = {
      size: "A4",
      dpi: 300,
      margin: 10,
      units: "mm",
      lineWidth: 0.3,
    };
    const opts = { ...defaults, ...plotterOptions };

    this.captureSVG(id, opts);
  },
};

/**
 * Global hotkey handler.
 * Registers sketch-level hotkeys for export and debug.
 */
export function initHotkeys(instanceId) {
  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;

    switch (e.key) {
      case "s":
      case "8":
        P5Wrapper.captureSVG(instanceId);
        break;
      case "p":
      case "9":
        P5Wrapper.capturePNG(instanceId);
        break;
      case "h":
        const guiEl = document.querySelector(".lil-gui");
        if (guiEl) {
          guiEl.style.display = guiEl.style.display === "none" ? "" : "none";
        }
        break;
    }
  });
}

export default P5Wrapper;
