# Print Canvas — Figma Plugin

![Figma](https://img.shields.io/badge/Figma-F24E1E?style=flat&logo=figma&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=flat&logo=vite&logoColor=FFD62E)

**Print Canvas** is a professional Figma plugin built with the official Figma UI3 design system. It allows designers to generate precise print frames with bleeds, margins, facing pages, fold lines, and multi-page layouts directly inside Figma.

---

## Features

- **Rich Preset Library:**
  - **ISO A, ISO B, ISO C** series formats.
  - **Business Cards:** Standard (90×50), Euro (85×55), US (88.9×50.8).
  - **Flyers & Postcards:** A6, A5, DL, Square (148×148), Postcards (105×148).
  - **Booklets & Brochures:** Multi-page booklets, bi-fold, and tri-fold brochures with automatic fold guidelines.
- **Precise Bleeds & Margins:**
  - Independent 4-side bleed control (Top, Bottom, Inside/Left, Outside/Right).
  - Facing pages support with automatic spine bleed suppression for single-page and book layouts.
  - Separate fold margin controls for brochures.
- **Multi-page & Facing Pages Layouts:**
  - Configurable page count, direction (Horizontal / Vertical), and gap.
  - Facing pages spreads with optional single first page (Cover).
- **Dynamic DPI Calculation:**
  - 72, 96, 150, 300, and 600 DPI conversion from mm to exact Figma canvas pixels.
- **One-Click Frame Generation:**
  - Generate Net (Trim size) or Gross (Bleedbox) frames with locked layout guides and margin guides.
- **Native UI3 Design System:**
  - 100% compliant with Figma's UI3 Community design tokens and adaptive Dark/Light theme switching.
- **Bilingual Interface:**
  - Full support for English (`ENG`) and Russian (`RU`).

---

## Tech Stack

- **UI Framework:** React + TypeScript
- **Design System:** Figma UI3 Community Design System (Tokens, Runtime Adapter, Primitives)
- **Build Tools:** Vite + `vite-plugin-singlefile` + `esbuild`

---

## Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build plugin:**
   ```bash
   npm run build
   ```

3. **Development watch mode:**
   ```bash
   npm run dev
   ```

4. **Load into Figma:**
   - In Figma Desktop, go to **Plugins** → **Development** → **Import plugin from manifest...**
   - Select `manifest.json` from the project root.

---

## License

MIT License.

