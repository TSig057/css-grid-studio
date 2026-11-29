# CSS Grid & Card Layout Studio

เครื่องมือออกแบบโครงสร้าง CSS Grid และการ์ดแบบ Real-time / A zero-dependency online tool for designing CSS Grid layouts and card UI, with custom class naming and ready-to-paste HTML + CSS export.

**[Live Demo](https://tsig057.github.io/css-grid-studio/)** · By [TSignature](https://github.com/TSig057)

![Demo of preset switching, viewport testing and live code export](demo.gif)

---

## Features

- **Custom Class Naming** — ปรับ prefix, ชื่อคลาส container / card / featured พร้อมสลับ Standard ↔ BEM และกรองอักขระอัตโนมัติ
- **6 Layout Presets** — Featured Grid, Bento Dashboard, Split Layout, Full Page Layout, Masonry Gallery, KPI Dashboard
- **4 Grid Modes + more** — Uniform, Split tracks (`fr`/`px`), Bento (span/order), `grid-template-areas` page layout, masonry and KPI dashboards
- **Interactive Card Builder** — เพิ่ม/ลบการ์ด, คลิกเลือกการ์ดเพื่อปรับ `grid-column`, `grid-row` และ `order`
- **Card Styling** — สีพื้นหลัง/ตัวอักษร/เส้นขอบ/เงา, border-radius, padding, font, text-align และ hover effect
- **Content Mockups** — กล่องตัวเลข, สินค้า, บทความ, สถิติ, อสังหาริมทรัพย์, งาน และแผนราคา
- **Responsive Tester** — จำลอง Desktop (100%) / Tablet (768px) / Mobile (375px) พร้อมตั้งค่াকেเบรคพอยต์แยกกัน
- **Dual Code Exporter** — ส่งออก HTML และ CSS แบบ Vanilla หรือ CSS Variables พร้อมปุ่ม Copy
- **Theme & Language** — Light/Dark mode และสลับภาษา EN/TH

## Getting started

เปิด `index.html` ในเบราว์เซอร์ได้เลย (ไม่ต้อง build, ไม่มี dependency) หรือเสิร์ฟไฟล์สแตติกด้วยคำสั่งใดก็ได้ เช่น:

```bash
python -m http.server 8000
# เปิด http://localhost:8000
```

## Files

```text
.
├── index.html   # Control panel, live preview, code exporter
├── style.css    # App UI + theme variables + preview styles
├── script.js    # State, class-name generator, grid engine, renderers
├── presets.js   # Preset data (separated from logic)
├── demo.gif     # Demo animation used above
└── README.md    # This file
```

## Notes

- โค้ดที่ส่งออกมาจะอัปเดตตาม viewport ที่กำลังพรีวิวอยู่ (Desktop / Tablet / Mobile)
- การ์ดที่ใช้ `grid-column: span N` จะถูกจำกัดไม่ให้เกินจำนวนคอลัมน์ของ viewport นั้น ๆ เพื่อไม่ให้เกิด implicit column
- คลาสทั้งหมดมี prefix เพื่อไม่ให้ชนกับ CSS ของโปรเจกต์ที่มีอยู่

## Related projects

Part of the **TSignature CSS Studio** series — browse more tools on [GitHub](https://github.com/TSig057).

---

Made with vanilla HTML, CSS and JavaScript by **TSignature** · [GitHub](https://github.com/TSig057)
