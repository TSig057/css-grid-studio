# CSS Grid & Card Layout Studio

**ภาษาไทย:** เครื่องมือออกแบบโครงสร้าง CSS Grid และการ์ดแบบ Real-time ตั้งชื่อคลาสเองได้ ส่งออก HTML/CSS พร้อมใช้งาน  
**English:** A zero-dependency, real-time CSS Grid & card layout designer with custom class naming and ready-to-paste HTML/CSS export.

**[Live Demo / ทดลองใช้งาน](https://tsig057.github.io/css-grid-studio/)** · [GitHub](https://github.com/TSig057/css-grid-studio) · By [TSignature](https://github.com/TSig057)

![ตัวอย่างการใช้งาน / Demo — เปลี่ยน Preset, ทดสอบหน้าจอ และส่งออกโค้ดแบบ Real-time](demo.gif)

---

## 🇹🇭 ภาษาไทย

### ภาพรวม
ออกแบบเลย์เอาต์การ์ดและ Grid ได้ทันทีโดยไม่ต้อง build หรือติดตั้งอะไร เพียงเปิด `index.html` ในเบราว์เซอร์ เปลี่ยนค่าแล้วดูผลได้ทั้งในหน้าพรีวิวและโค้ดที่ส่งออก

### ฟีเจอร์
- **ตั้งชื่อ Class อิสระ** — ปรับ prefix, ชื่อคลาส Container / Card / Featured พร้อมสลับ Standard ↔ BEM และกรองอักขระอัตโนมัติ
- **6 Preset สำเร็จรูป** — Featured Grid, Bento Dashboard, Split Layout, Full Page Layout, Masonry Gallery, KPI Dashboard
- **หลายโหมด Grid** — Uniform, Split (`fr`/`px`), Bento (span/order), `grid-template-areas`, Masonry และ KPI
- **จัดการการ์ดโต้ตอบได้** — เพิ่ม/ลบการ์ด คลิกเลือกการ์ดเพื่อปรับ `grid-column`, `grid-row` และ `order`
- **ออกแบบการ์ด** — สีพื้นหลัง/ตัวอักษร/เส้นขอบ/เงา, border-radius, padding, ฟอนต์, จัดชิดข้อความ และเอฟเฟกต์ Hover
- **เนื้อหาจำลอง 7 แบบ** — กล่องตัวเลข, สินค้า, บทความ, สถิติ, อสังหาริมทรัพย์, งาน และแผนราคา
- **ทดสอบหน้าจอ** — จำลอง Desktop (100%) / Tablet (768px) / Mobile (375px) ตั้งค่าตาม Breakpoint ได้แยกกัน
- **ส่งออกโค้ดคู่ HTML + CSS** — เลือกแบบ Vanilla หรือ CSS Variables พร้อมปุ่ม Copy
- **Theme & ภาษา** — สลับ Light/Dark และ EN/TH

### วิธีใช้งาน
เปิด `index.html` ในเบราว์เซอร์ได้เลย หรือเสิร์ฟไฟล์สแตติก เช่น:

```bash
python -m http.server 8000
# เปิด http://localhost:8000
```

### โครงสร้างไฟล์
```text
.
├── index.html   # แผ่นควบคุม, พรีวิว, ช่องส่งออกโค้ด
├── style.css    # UI ของแอป + Theme + สไตล์พรีวิว
├── script.js    # State, ตัวสร้างชื่อคลาส, Grid Engine, Renderer
├── presets.js   # ข้อมูล Preset (แยกจาก Logic)
├── demo.gif     # ภาพสาธิตด้านบน
└── README.md    # เอกสารนี้
```

### หมายเหตุ
- โค้ดที่ส่งออกจะอัปเดตตาม viewport ที่กำลังพรีวิวอยู่ (Desktop / Tablet / Mobile)
- การ์ดที่ใช้ `grid-column: span N` จะถูกจำกัดไม่ให้เกินจำนวนคอลัมน์ของ viewport นั้น เพื่อไม่ให้เกิดคอลัมน์ผี
- คลาสทั้งหมดมี prefix เพื่อไม่ให้ชนกับ CSS ของโปรเจกต์เดิม

### โปรเจกต์ที่เกี่ยวข้อง
อยู่ในชุดเครื่องมือ **TSignature CSS Studio** — ดูผลงานอื่นได้ที่ [GitHub](https://github.com/TSig057)

---

## 🇬🇧 English

### Overview
Design card layouts and CSS grids instantly — no build step, no dependencies. Just open `index.html`, adjust the controls and see the result in both the live preview and the exported code.

### Features
- **Custom Class Naming** — prefix, container/card/featured class names, Standard ↔ BEM switcher and automatic sanitizer
- **6 Ready-made Presets** — Featured Grid, Bento Dashboard, Split Layout, Full Page Layout, Masonry Gallery, KPI Dashboard
- **Multiple Grid Modes** — Uniform, Split (`fr`/`px`), Bento (span/order), `grid-template-areas`, Masonry and KPI
- **Interactive Cards** — add/remove cards; click a card to set `grid-column`, `grid-row` and `order`
- **Card Styling** — background/text/border/shadow colours, border-radius, padding, fonts, alignment and hover effects
- **7 Content Mockups** — numbers, products, articles, stats, real estate, jobs and pricing plans
- **Responsive Tester** — simulate Desktop (100%), Tablet (768px) and Mobile (375px) with per-breakpoint settings
- **Dual Code Exporter** — HTML + CSS in Vanilla or CSS Variables format, with one-click copy
- **Theme & Language** — light/dark mode and EN/TH switcher

### Getting started
Open `index.html` directly in a browser, or serve the folder statically:

```bash
python -m http.server 8000
# then open http://localhost:8000
```

### Files
```text
.
├── index.html   # Control panel, live preview, code exporter
├── style.css    # App UI + theme variables + preview styles
├── script.js    # State, class-name generator, grid engine, renderers
├── presets.js   # Preset data (separated from logic)
├── demo.gif     # Demo animation shown above
└── README.md    # This file
```

### Notes
- Exported code reflects the viewport currently being previewed (Desktop / Tablet / Mobile).
- Cards using `grid-column: span N` are clamped to that viewport's column count so no implicit columns are created.
- All class names include a prefix to avoid collisions with an existing stylesheet.

### Related projects
Part of the **TSignature CSS Studio** series — browse more tools on [GitHub](https://github.com/TSig057).

---

Made with vanilla HTML, CSS and JavaScript by **TSignature** · [GitHub](https://github.com/TSig057)
