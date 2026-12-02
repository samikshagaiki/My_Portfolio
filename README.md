# Creative Interactive Developer & Web Designer Portfolio

> **"DESIGN × CODE × CREATE"**  
> *I don't just write code. I design experiences and turn those designs into working products.*

A personal portfolio built using **Next.js with JSX**, **Tailwind CSS**, and **MongoDB**. Crafted from first principles to demonstrate senior-level visual design intuition alongside production-grade software engineering.

---

## 🎨 1. Absolute Color Rule: Zero Gradients

This project strictly adheres to the **NO GRADIENTS** design manifesto:
* **0% Linear, Radial, Mesh, or Glow Gradients**: No gradient backgrounds, text, borders, or buttons.
* **Solid Pastel Light Palette**: Warm cream (`#F8F3E9`), Dusty Blue (`#AFC4D8`), Soft Lavender (`#D7C9DF`), Soft Peach (`#E9BFAE`), Muted Sage (`#C5D3C0`), Soft Butter (`#E8D99A`), and Charcoal text (`#2D2926`).
* **Solid Dark Harmony Palette**: Deep Onyx (`#191817`), Dark Obsidian (`#252321`), Ice Blue (`#829DB6`), Dusk Purple (`#9B8BA8`), Terracotta (`#B98474`), Forest Sage (`#81927A`), and Cream text (`#F5EFE4`).
* **Visual Depth**: Created through typographic scale, solid borders, and tactile offset drop-shadows (`box-shadow: 4px 4px 0px #2D2926`).

---

## 👧 2. Interactive Character Guide System

The illustrated guide character accompanies visitors across sections with intentional, section-specific design:
* **Section-Specific Poses & Sizing**:
  * **Hero**: Large welcoming wave (`guide-wave-joyful.png`)
  * **About**: Cozy coffee break (`guide-coffee.png`)
  * **Skills**: Pointing to the toolkit (`guide-point-right.png`)
  * **Projects**: Laptop coding pose (`guide-laptop.png`)
  * **Playground**: Companion calico cat (`cat-companion.png`)
  * **Experience**: Thoughtful planning pose (`guide-thoughtful.png`)
  * **Achievements**: Reading books pose (`guide-reading.png`)
  * **Contact**: Cheerful farewell wave (`guide-wave-joyful.png`)
  * **Footer**: Girl sleeping peacefully beside companion cat (`guide-cat-sleeping.png`)
* **Dynamic Speech Bubble UI**: Real HTML/CSS/SVG component with directional tails and section-tailored dialogue.
* **Configurable Display Duration**: Centrally configured via `src/lib/guideConfig.js`:
  ```js
  export const GUIDE_DISPLAY_DURATION = 5000; // 5 seconds (easily adjust to 7000, 10000, etc.)
  ```
* **Floating Guide Companion Button**: Allows users to summon tips or wake the guide anytime.

---

## 📂 3. Dedicated Project Case Study Pages (`/projects/[slug]`)

Each project tells a complete narrative case study:
1. **Introduction & Metadata** (Role, timeline, tech stack, live links)
2. **Origin Story & Inspiration** (Why did I create it?)
3. **The Core Problem** (What friction was being solved?)
4. **The Engineered Solution** (Architectural approach)
5. **Interface & Visual Decisions** (Design philosophy, typography, spatial layout)
6. **Technical Architecture & Database Model** (MongoDB schemas and API routes)
7. **Key Features & Capabilities**
8. **Live Interactive Video Demonstration** (Custom solid VideoPlayer component)
9. **Engineering Obstacles & Solutions**
10. **Impact & Outcome**
11. **Key Takeaways & Learnings**
12. **Next Project Navigation**

---

## 🛝 4. Interactive Design Playground

* **Kinetic Typography Sandbox**: Sliders for real-time CSS letter-spacing and font-weight modulation.
* **Zero-Gradient Color Inspector**: Interactive swatch selector verifying WCAG AAA solid color contrast ratios.
* **Companion Cat Micro-Interaction**: Pet-able calico cat with random purr dialogues.

---

## 🗄️ 5. MongoDB Backend Architecture & APIs

* **`src/lib/mongodb.js`**: Connection pooling with automatic fallback to local seed data if `MONGODB_URI` is not set.
* **API Endpoints**:
  * `GET /api/projects`: List all projects from MongoDB or fallback.
  * `GET /api/projects/[slug]`: Single project case study.
  * `GET /api/skills`: Categorized skill sets.
  * `GET /api/experience`: Career timeline and education data.
  * `POST /api/contact`: Form submissions saved directly into MongoDB `contacts` collection.
  * `POST /api/seed`: One-click endpoint to seed MongoDB with rich case study data.

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure MongoDB (Optional)
Create a `.env.local` file:
```env
MONGODB_URI=mongodb://localhost:27017/portfolio_db
MONGODB_DB=portfolio_db
```
*(Note: If `MONGODB_URI` is left blank, the portfolio automatically operates in offline-resilient mode using seeded data!)*

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to explore the portfolio.

### 4. Build for Production
```bash
npm run build
npm run start
```
