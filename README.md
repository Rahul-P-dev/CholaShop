# CholaShop 🛍️ | Premium E-Commerce Platform

CholaShop is a complete, lightweight, and high-performance front-end e-commerce web application modeled after modern enterprise marketplaces like Amazon and Flipkart. Built entirely from scratch using a native **Vanilla Web Stack**, this project implements complex front-end features, fluid responsive layouts, and state persistence without a single framework dependency.

---

## ✨ Features Engine

### 🛒 State Management & Checkout Pipeline
* **Persistent Cart & Wishlist:** Fully operational shopping cart and wishlist system powered by the browser's `LocalStorage` API.
* **Interactive Cart Drawer:** Update item quantities, calculate exact multi-item subtotals, or remove items dynamically with instant UI updates.
* **Smart Toast Engine:** Non-blocking, modern micro-toast notifications alert users of workflow updates (e.g., "Item added to cart").

### 🔍 Discovery & Data Pipeline
* **Dynamic Product Injection:** Renders catalog profiles seamlessly on-the-fly from a 20-product object array dataset.
* **Real-Time Search Engine:** Live keystroke filtering with an integrated **Glassmorphism Search Suggestion** drop-down overlay.
* **Multi-Layer Sorting & Filters:** Narrow down products simultaneously by specific categories, high-tier ratings, or dynamic price-point ranges.
* **Algorithmic Pagination:** Gracefully portions out dense catalogs into sleek, lightweight pagination feeds ($N = 8$ items per page).

### 🎨 Premium UI/UX Configurations
* **Adaptive Light/Dark Theme:** Low-latency system theme switching managed entirely through localized CSS custom variable contexts.
* **Advanced Lens Zoom:** Immersive product viewing within modals that tracks precision mouse pointer maps via `$getBoundingClientRect()` to simulate an image magnifying effect.
* **Fluid Mechanics:** Includes automated promotional hero banners, an operational flash sale countdown timer, smooth scroll metrics, and a floating "Back to Top" navigation utility.
* **100% Fully Responsive:** Tailored explicitly using a **Mobile-First Workflow**, adapting cleanly from phone displays ($320px+$) up to ultra-wide desktop monitors ($1440px+$).

---

## 🛠️ Technology Stack Specifications

* **HTML5:** Semantic skeleton structures mapping optimal accessibility metrics (ARIA roles) and clean SEO indexing footprints.
* **CSS3:** Advanced layout mapping using Flexbox grids, multi-variable color engines, custom animations, and glassmorphism styling (`backdrop-filter`).
* **Vanilla JavaScript (ES6+):** Raw structural component logic, event tracking, calculations, and active storage memory management.
* **Iconography:** Scalable vector iconography powered smoothly via the FontAwesome CDN pipeline.

---

## 📁 Repository Directory Structure

The project maintains a modular separation of concerns architecture across three root environment files:

```bash
CholaShop/
│
├── index.html       # Structural DOM Tree & Accessibility Infrastructure
├── style.css        # Core Visual Layout Engine, Media Breakpoints & Dark Mode Variables
└── script.js        # Global Application State Machine, Core Logic & Catalog Dataset