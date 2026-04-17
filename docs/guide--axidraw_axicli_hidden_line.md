This `README.md` is designed for your `~/plotter_tools` directory. It covers how to activate your environment, connect to your iDraw 2.0, and use the Hidden Line Removal feature.

***

# iDraw 2.0 / AxiDraw Plotter Tools

This directory contains the Python virtual environment and configuration needed to control the iDraw 2.0 pen plotter using the `axicli` (AxiDraw Command Line Interface).

## 1. Setup & Environment
The tools are installed inside a Virtual Environment (`venv`) to keep the system Python clean.

### Activate the environment
Every time you open a new terminal, you must activate the environment:
```bash
cd ~/plotter_tools
source venv/bin/activate
```
*(Your terminal prompt should now show `(venv)` at the beginning.)*

### Update/Reinstall CLI
If the tools are missing, run:
```bash
pip install setuptools
pip install https://cdn.evilmadscientist.com/dl/ad/public/AxiDraw_API.zip
```

---

## 2. Hardware Connection
The plotter usually connects via `/dev/ttyACM0` or `/dev/ttyUSB0`.

### Identify the Port
Plug in the plotter and run:
```bash
ls /dev/ttyACM*
# OR
ls /dev/ttyUSB*
```

### Fix Permissions
If you get a "Permission Denied" error, run this (replace with your port):
```bash
sudo chmod 666 /dev/ttyACM0
```

---

## 3. Using `axicli`
The general syntax is: `axicli [input_file.svg] [options]`

### Basic Plot
```bash
axicli drawing.svg
```

### Preview Mode (No Pen Movement)
Check the path and timing without actually drawing:
```bash
axicli drawing.svg --preview
```

---

## 4. Hidden Line Removal (`--hiding`)
This is the "Hidden Line Removal" feature. It prevents the pen from drawing lines that are "behind" other objects.

### Requirements:
*   **Solid Fills:** In Inkscape, the objects in the "foreground" **must** have a fill color (usually White). If an object has no fill, it is treated as transparent.
*   **Paths:** The parts you want to draw must have a **Stroke**.

### Run with Hiding:
```bash
axicli drawing.svg --hiding
```

### Generate a "Cleaned" SVG:
If you want to see exactly what the command does, generate a preview file:
```bash
axicli drawing.svg --hiding --preview --output hidden_result.svg
```

---

## 5. Common Modifiers
| Flag | Description |
| :--- | :--- |
| `--hiding` | Enable hidden-line removal (requires objects with fills). |
| `--port /dev/ttyACM0` | Manually specify the plotter port. |
| `--speed_pendown 25` | Set drawing speed (1-100). |
| `--pen_pos_up 60` | Set pen height when "UP" (percentage). |
| `--pen_pos_down 40` | Set pen height when "DOWN" (percentage). |
| `--reorder 1` | Optimizes drawing order to reduce air travel time. |

---

## 6. Troubleshooting
*   **Driver Issue:** Ensure the CH341 driver is loaded (see previous notes).
*   **BRLTTY Conflict:** If the port keeps disappearing, run `sudo apt remove brltty`.
*   **Plotter Not Moving:** Ensure the plotter is powered on (12V adapter) and the USB cable is secure.
*   **Not Hiding:** Ensure the foreground object has a `fill:#ffffff` style in the SVG.