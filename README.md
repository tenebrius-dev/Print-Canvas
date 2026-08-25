<a id="top" name="top"></a>

# 🖨️ Print Canvas — Figma Plugin

<p align="center">
  <img src="https://img.shields.io/badge/Figma-UI3_Native-F24E1E?style=for-the-badge&logo=figma&logoColor=white" alt="Figma UI3" />
  <img src="https://img.shields.io/badge/Version-2.0.0-0D99FF?style=for-the-badge" alt="Version 2.0.0" />
  <img src="https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Offline-Ready-10B981?style=for-the-badge" alt="Offline Ready" />
</p>

<a id="languages" name="languages"></a>
<p align="center">
  <b>Language / Язык:</b><br/>
  <a href="#english">🇬🇧 English</a> &nbsp;•&nbsp; <a href="#russian">🇷🇺 Русский</a>
</p>

---

<a id="english" name="english"></a>
## 🇬🇧 English

**Print Canvas** is a professional Figma plugin built with the native **Figma UI3** design system. It automates millimeter-to-pixel math and generates prepress-ready canvas frames with customizable bleeds, margins, facing spreads, brochure fold guides, and multi-page layouts in seconds.

### ✨ Key Features

- 📏 **Extensive Print Preset Library:**
  - **ISO Standards:** Full ISO A (A1–A6), ISO B (B1–B6), and ISO C (C3–C6 Envelopes).
  - **Business Cards:** Standard (90×50 mm), Euro (85×55 mm), and US (88.9×50.8 mm).
  - **Flyers & Postcards:** A6, A5, DL, Square (148×148 mm), and Postcard (105×148 mm).
  - **Booklets & Folded Brochures:** Multi-page booklets, Bi-fold, and Tri-fold spreads with automatic fold guidelines.
  - **Custom Dimensions:** Freely scale dimensions with a proportional aspect ratio lock.

- ✂️ **Advanced 4-Side Bleeds & Safe Margins:**
  - Independent or linked control for Top, Bottom, Inside/Left, and Outside/Right.
  - Dedicated **Fold Margins** for multi-panel brochures.
  - Intelligent spine bleed suppression for facing page spreads.
  - Pixel-perfect, symmetric Safe Area coordinate positioning.

- 🎯 **Dynamic DPI Scaling:**
  - Presets for **72, 96, 150, and 300 DPI** with real-time millimeter-to-pixel conversions.

- 📖 **Multi-Page & Facing Spreads:**
  - Bulk page generation arranged horizontally or vertically with custom gap spacing.
  - Facing page spreads with support for single first page (Cover).

- 🖼️ **Dual Output Modes:**
  - **With Bleeds (Bleedbox):** Outer bleed frame with inner Safe Area frame and locked layout guides.
  - **Without Bleeds (Cropbox / Trim):** Clean net-size frames with margin guides.

- 🎨 **100% Native Figma UI3:**
  - Fully integrated with Figma UI3 design tokens and automatic Dark/Light theme switching.

- 📦 **Offline Font Bundling:**
  - Inter and JetBrains Mono fonts are bundled locally for zero network latency and strict `networkAccess: "none"` sandboxing.

- 🌐 **Bilingual Interface:**
  - Instant on-the-fly switching between English (`ENG`) and Russian (`RU`).

---

### 🛠️ Tech Stack

- **UI Framework:** React 19 + TypeScript
- **Design System:** Figma UI3 Community Tokens & Primitives
- **Bundler:** Vite + `vite-plugin-singlefile` + `esbuild`
- **Testing:** Vitest + Testing Library

---

### 🚀 Getting Started

1. **Clone & install dependencies:**
   ```bash
   git clone https://github.com/tenebrius-dev/Print-Canvas.git
   cd Print-Canvas
   npm install
   ```

2. **Build the plugin:**
   ```bash
   npm run build
   ```

3. **Development mode (live reload):**
   ```bash
   npm run dev
   ```

4. **Load into Figma:**
   - Open Figma Desktop.
   - Go to **Plugins** → **Development** → **Import plugin from manifest...**
   - Choose `manifest.json` from the project root.

---

<p align="right">
  <a href="#languages">🌐 Switch Language / Выбрать язык</a> &nbsp;•&nbsp; <a href="#top">⬆ Back to Top</a>
</p>

---

<a id="russian" name="russian"></a>
## 🇷🇺 Русский

**Print Canvas** — профессиональный плагин для Figma, созданный на базе нативной дизайн-системы **Figma UI3**. Он избавляет от ручных расчетов и за секунды создает полиграфические фреймы с вылетами под обрез (Bleeds), полями безопасности (Safe Margins), линиями фальцовки буклетов и разворотами страниц.

### ✨ Основные возможности

- 📏 **Большая библиотека пресетов:**
  - **Стандарты ISO:** Серии ISO A (A1–A6), ISO B (B1–B6) и ISO C (конверты C3–C6).
  - **Визитки:** Стандарт (90×50 мм), Евро (85×55 мм) и США (88.9×50.8 мм).
  - **Листовки и открытки:** А6, А5, Евро (DL), Квадрат (148×148 мм) и Открытка (105×148 мм).
  - **Буклеты и брошюры:** Многостраничные издания, книжки, евробуклеты (гармошка, окно, улитка) с автоматическими направляющими фальца.
  - **Кастомные размеры:** Свободный ввод размеров с блокировкой пропорций (Aspect Ratio Lock).

- ✂️ **Гибкое управление вылетами и полями со всех 4 сторон:**
  - Раздельный или связанный ввод: Верх, Низ, Внутри/Левое, Снаружи/Правое.
  - Специальные **поля у фальца** для многостраничных брошюр и буклетов.
  - Автоматическое отключение внутреннего вылета на корешке для разворотов.
  - Абсолютно симметричное позиционирование Safe Area с точностью до 0.5 пикселя.

- 🎯 **Динамический пересчет DPI:**
  - Пресеты **72, 96, 150 и 300 DPI** с мгновенным переводом миллиметров в точные пиксели холста Figma.

- 📖 **Многостраничные макеты и развороты:**
  - Создание нескольких страниц сразу с горизонтальным или вертикальным расположением и настраиваемым отступом.
  - Поддержка разворотов (Facing Pages) с одиночной первой страницей (Обложкой).

- 🖼️ **Два режима генерации:**
  - **С вылетами (Bleedbox):** Внешний фрейм с вылетами, внутренний фрейм Safe Area и закрепленные направляющие.
  - **Без вылетов (Cropbox):** Чистый фрейм по обрезному формату с полями безопасности.

- 🎨 **100% нативный дизайн Figma UI3:**
  - Полная интеграция с токенами Figma UI3 и адаптивная поддержка Светлой и Темной тем.

- 📦 **Оффлайн-шрифты:**
  - Шрифты Inter и JetBrains Mono поставляются локально в бандле — плагин работает без интернета (`networkAccess: "none"`).

- 🌐 **Двуязычный интерфейс:**
  - Быстрое переключение между английским (`ENG`) и русским (`RU`) языками.

---

### 🛠️ Стек технологий

- **UI:** React 19 + TypeScript
- **Дизайн-система:** Figma UI3 Community Tokens & Primitives
- **Сборка:** Vite + `vite-plugin-singlefile` + `esbuild`
- **Тестирование:** Vitest + Testing Library

---

### 🚀 Запуск и разработка

1. **Клонирование и установка зависимостей:**
   ```bash
   git clone https://github.com/tenebrius-dev/Print-Canvas.git
   cd Print-Canvas
   npm install
   ```

2. **Сборка плагина:**
   ```bash
   npm run build
   ```

3. **Режим разработки (watch mode):**
   ```bash
   npm run dev
   ```

4. **Установка в Figma:**
   - Откройте десктопное приложение Figma.
   - Перейдите в **Plugins** → **Development** → **Import plugin from manifest...**
   - Выберите файл `manifest.json` в корне проекта.

---

<p align="right">
  <a href="#languages">🌐 Выбрать язык / Switch Language</a> &nbsp;•&nbsp; <a href="#top">⬆ Наверх</a>
</p>

---

## 📄 License / Лицензия

MIT License. Free for personal and commercial use.
