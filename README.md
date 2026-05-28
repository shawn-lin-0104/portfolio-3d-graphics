# Portfolio 2: 3D Graphics

A collection of interactive 3D graphics scenes built for CS559 (Computer Graphics) at the University of Wisconsin–Madison, Spring 2025. All scenes are built with **Three.js** and run in the browser.

## Project Overview

Nine standalone 3D scenes covering core real-time graphics techniques — from scene hierarchy and animation to texturing, reflections, and environment mapping.

## Scenes

- **Snowman** — Classic 3-ball snowman built from Three.js primitives (spheres, cone, cylinder)
- **Flying Object & Radar Dish** — Articulated helicopter/quadcopter flying in a circle; a radar dish on the ground that dynamically tracks it using `lookAt`
- **Amusement Park Rides** — Animated carousel and additional rides built with the CS559 scene graph framework
- **Construction Equipment** — Two articulated machines (e.g. excavator, crane) with UI sliders controlling joint angles
- **Buildings with Textures** — Custom mesh buildings with applied textures; at least one mesh defined procedurally in code
- **Vehicle with Environment Map** — Reflective vehicle using cube map environment mapping and a skybox
- **Real-World Object** — A real object modeled from simple geometry with a hand-photographed texture
- **Free Creative Scene** — An open-ended 3D scene combining techniques from across the portfolio

## Tech Stack

- Three.js (r3f / vanilla)
- JavaScript (ES6 modules)
- HTML5 / CSS

## Running Locally

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

---

# CS559 Workbook, Spring 2025

This set of web pages forms a "workbook" assignment for
CS559, Computer Graphics at the University of Wisconsin for Spring 2025.

Students should run a local web server and start with the `index.html` page.
The html files may not work as "files" without a local server.

Information about the class is available on the course web:
https://pages.graphics.cs.wisc.edu/559-sp25-regular/
https://pages.graphics.cs.wisc.edu/559-sp25-honors/

The `for_students` sub-directory contains files for the students to read and
modify. 

The `libs` sub-directory contains libraries used by the workbook. These
have separate open source licenses provided in the directories. 

The workbook content was primarily developed by Prof. Michael Gleicher with
assistance from the course staff, including Young Wu, over the years.

Students are granted the right to use the workbook content for their work
in class.

The workbook content is Copyright &copy; 2025, Michael Gleicher.

This workbook is provided under a Creative Commons Attribution-NonCommercial 4.0 International license. See https://creativecommons.org/licenses/by-nc/4.0/ for the explanation and https://creativecommons.org/licenses/by-nc/4.0/legalcode for the license itself.