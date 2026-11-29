/* ==========================================================================
   CSS Grid & Card Layout Studio — script.js (Phase 2 + i18n + Responsive)
   Core Engine + Advanced Grid (Split / Bento / Page Layout) + Presets
   - State management (all modes)
   - Class name sanitizer + Standard/BEM converter
   - Grid state (columns, gaps, tracks, areas, spans, order)
   - Real-time preview & dual code exporter (HTML/CSS)
   - i18n: English (default) <-> Thai switcher in header
   - Responsive: per-breakpoint grid settings (Desktop / Tablet / Mobile)
   ========================================================================== */

/* ------------------------------------------------------------------ */
 /* i18n Translations                                                */
/* ------------------------------------------------------------------ */
const I18N = {
  en: {
    brand: 'CSS Grid & Card Layout Studio',
    themeToggle: 'Toggle theme',
    language: 'Language',
    presets: 'Presets',
    designControls: 'Design Controls',
    presetsSection: 'Presets',
    selectPreset: 'Select Preset',
    applyPreset: 'Apply Preset',
    preset_uniform: 'Featured Grid',
    preset_bento: 'Bento Dashboard',
    preset_split: 'Split Layout',
    preset_page: 'Full Page Layout',
    preset_masonry: 'Masonry Gallery',
    preset_kpi: 'KPI Dashboard',
    gridAutoFlow: 'Grid Auto Flow',
    gridAutoFlowRow: 'Row',
    gridAutoFlowDense: 'Dense',
    contentType: 'Card Content Type',
    content_empty: 'Empty number boxes',
    content_product: 'Product cards',
    content_article: 'Article cards',
    content_stats: 'Dashboard stats',
    content_realestate: 'Real estate',
    content_job: 'Job listings',
    content_pricing: 'Pricing plans',
    namingSystem: 'Class Naming System',
    classPrefix: 'Class Prefix',
    prefixPlaceholder: 'e.g. ts-',
    prefixHint: 'Prefix to prevent class name conflicts with existing CSS',
    containerClass: 'Grid Container Class',
    cardClass: 'Card Item Class',
    featuredClass: 'Featured Card Class',
    namingConvention: 'Naming Convention',
    namingStandard: 'Standard',
    namingBEM: 'BEM',
    namingHint: 'Standard: .grid-card &nbsp;|&nbsp; BEM: .grid-layout__card',
    gridMode: 'Grid Structure Mode',
    modeUniform: 'Uniform Cards',
    modeSplit: 'Split Layout',
    modeBento: 'Bento Grid',
    modePage: 'Page Layout',
    gridDetails: 'Grid Details',
    colCount: 'Column Count',
    colCountLabel: '{0} columns',
    autoFit: 'Use Auto-fit mode (Responsive)',
    splitTracks: 'Column proportions (fr / px)',
    splitPlaceholder: 'e.g. 1fr 2fr',
    splitHint: 'Example: 1fr 2fr, 250px 1fr, 1fr 1fr 1fr',
    pageColTracks: 'Columns (grid-template-columns)',
    pageRowTracks: 'Rows (grid-template-rows)',
    colGap: 'Horizontal gap (column-gap)',
    rowGap: 'Vertical gap (row-gap)',
    bentoSelectedCard: 'Set for selected card',
    bentoColSpan: 'Column Span',
    bentoRowSpan: 'Row Span',
    bentoOrder: 'Order',
    bentoApply: 'Apply to this card',
    bentoCardLabel: 'Card {0}',
    cardManagement: 'Card Management',
    addCard: '+ Add Card',
    removeCard: '- Remove Card',
    cardCount: 'Card Count',
    cardCountLabel: '{0} cards',
    cardStyle: 'Card Design',
    borderStyle: 'Border Style',
    borderSolid: 'Solid',
    borderDashed: 'Dashed',
    borderDotted: 'Dotted',
    borderDouble: 'Double',
    borderNone: 'None',
    borderWidth: 'Border width (px)',
    borderColor: 'Border color',
    borderRadius: 'Border radius (px)',
    shadowLevel: 'Shadow Level',
    shadowNone: 'None',
    shadowXs: 'Extra small (xs)',
    shadowSm: 'Small (sm)',
    shadowMd: 'Medium (md)',
    shadowLg: 'Large (lg)',
    shadowXl: 'Extra large (xl)',
    shadowInner: 'Inner shadow (inner)',
    shadowGlow: 'Glow (glow)',
    shadowColor: 'Shadow color',
    cardBgColor: 'Card background color',
    cardTextColor: 'Text color',
    cardPadding: 'Padding (px)',
    fontFamily: 'Font family',
    fontInherit: 'System (Inherit)',
    fontInter: 'Inter',
    fontPrompt: 'Prompt (Thai)',
    fontKanit: 'Kanit (Thai)',
    fontSarabun: 'Sarabun (Thai)',
    fontRoboto: 'Roboto',
    fontSegoe: 'Segoe UI',
    fontMono: 'Monospace',
    fontSize: 'Font size (px)',
    fontWeight: 'Font weight',
    fw400: 'Regular (400)',
    fw500: 'Medium (500)',
    fw600: 'Semi-bold (600)',
    fw700: 'Bold (700)',
    fw800: 'Extra bold (800)',
    textAlign: 'Text align',
    alignLeft: 'Left',
    alignCenter: 'Center',
    alignRight: 'Right',
    hoverEffect: 'Hover Effect',
    hoverLift: 'Lift',
    hoverScale: 'Scale',
    hoverGlow: 'Glow',
    hoverBorder: 'Border color change',
    hoverNone: 'None',
    transitionSpeed: 'Animation speed (ms)',
    responsive: 'Responsive Settings',
    responsiveSubtitle: 'Configure grid per device',
    bpDesktop: 'Desktop',
    bpTablet: 'Tablet',
    bpMobile: 'Mobile',
    livePreview: 'Live Preview',
    exportCode: 'Export Code',
    tabHtml: 'HTML',
    tabCss: 'CSS',
    copyAll: 'Copy All',
    copied: 'Copied ✓',
    cssVars: 'Use CSS Variables',
    footer: 'Created by <strong>TSignature</strong> &middot; Open-Source Web Tool &middot; Hosted on GitHub Pages',
    // Card content mockups (English)
    c_badgeSale: 'Save 20%',
    c_productTitle: 'Sample Product',
    c_oldPriceSuffix: '/each',
    c_rating: '★ 4.5 (128 reviews)',
    c_articleCategory: 'Article',
    c_articleTitle: 'Featured Article',
    c_articleExcerpt: 'A concise summary that helps readers understand the content at a glance.',
    c_articleMetaBy: 'By',
    c_articleMetaRead: 'min read',
    c_statsLabel: 'Active Users',
    c_statsTrend: 'vs last month',
    c_realestateBadge: 'For Sale',
    c_realestateTitle: 'Luxury Condo',
    c_realestateMeta: '2 beds ・2 baths ・65 sq.m.',
    c_jobCategory: 'Job Listing',
    c_jobTitle: 'Frontend Developer',
    c_jobExcerpt: 'Building websites with HTML, CSS, JavaScript and React. Collaborating with design and backend teams.',
    c_jobMeta: '$40,000–60,000 ・Full-time',
    c_pricingCategory: 'Service Plan',
    c_pricingTitle: 'Plan',
    c_pricingOldPriceSuffix: '/month',
    c_pricingMeta: 'Free domain ・Free SSL ・24/7 support',
  },
  th: {
    brand: 'CSS Grid & Card Layout Studio',
    themeToggle: 'สลับธีม',
    language: 'ภาษา',
    presets: 'พรีเซ็ต',
    designControls: 'ควบคุมการออกแบบ',
    presetsSection: 'เทมเพลตสำเร็จรูป',
    selectPreset: 'เลือก Preset',
    applyPreset: 'ใช้ Preset นี้',
    preset_uniform: 'กริดการ์ดเด่น',
    preset_bento: 'Bento แดชบอร์ด',
    preset_split: 'เลย์เอาต์แยกส่วน',
    preset_page: 'โครงสร้างหน้าเว็บทั้งหน้า',
    preset_masonry: 'แกลเลอรีสลับความสูง',
    preset_kpi: 'แดชบอร์ดสรุปผล KPI',
    gridAutoFlow: 'การไหลของกริด',
    gridAutoFlowRow: 'แถว',
    gridAutoFlowDense: 'ชนกัน (dense)',
    contentType: 'รูปแบบเนื้อหาในการ์ด',
    content_empty: 'กล่องตัวเลขเปล่า',
    content_product: 'การ์ดสินค้า',
    content_article: 'การ์ดบทความ',
    content_stats: 'สถิติ Dashboard',
    content_realestate: 'อสังหาริมทรัพย์',
    content_job: 'ตำแหน่งงาน',
    content_pricing: 'แผนราคา',
    namingSystem: 'ระบบตั้งชื่อคลาส',
    classPrefix: 'Class Prefix',
    prefixPlaceholder: 'เช่น ts-',
    prefixHint: 'คำนำหน้าเพื่อป้องกันชื่อคลาสชนกับ CSS เดิม',
    containerClass: 'Grid Container Class',
    cardClass: 'Card Item Class',
    featuredClass: 'Featured Card Class',
    namingConvention: 'รูปแบบการตั้งชื่อ',
    namingStandard: 'Standard',
    namingBEM: 'BEM',
    namingHint: 'Standard: .grid-card &nbsp;|&nbsp; BEM: .grid-layout__card',
    gridMode: 'โหมดโครงสร้าง Grid',
    modeUniform: 'การ์ดเท่ากัน (Uniform Cards)',
    modeSplit: 'Split Layout (สัดส่วนไม่เท่ากัน)',
    modeBento: 'Bento Grid',
    modePage: 'Page Layout',
    gridDetails: 'รายละเอียด Grid',
    colCount: 'จำนวนคอลัมน์',
    colCountLabel: '{0} คอลัมน์',
    autoFit: 'ใช้โหมด Auto-fit (Responsive)',
    splitTracks: 'สัดส่วนคอลัมน์ (fr / px)',
    splitPlaceholder: 'เช่น 1fr 2fr',
    splitHint: 'ตัวอย่าง: 1fr 2fr, 250px 1fr, 1fr 1fr 1fr',
    pageColTracks: 'คอลัมน์ (grid-template-columns)',
    pageRowTracks: 'แถว (grid-template-rows)',
    colGap: 'ระยะห่างแนวนอน (column-gap)',
    rowGap: 'ระยะห่างแนวตั้ง (row-gap)',
    bentoSelectedCard: 'กำหนดให้การ์ดที่เลือก',
    bentoColSpan: 'ขยายกว้าง (Column Span)',
    bentoRowSpan: 'ขยายสูง (Row Span)',
    bentoOrder: 'ลำดับ (Order)',
    bentoApply: 'ใช้ค่ากับการ์ดนี้',
    bentoCardLabel: 'การ์ดที่ {0}',
    cardManagement: 'จัดการการ์ด',
    addCard: '+ เพิ่มการ์ด',
    removeCard: '- ลบการ์ด',
    cardCount: 'จำนวนการ์ด',
    cardCountLabel: '{0} ใบ',
    cardStyle: 'ออกแบบการ์ด (Card Style)',
    borderStyle: 'รูปแบบเส้นขอบ',
    borderSolid: 'ทึบ (Solid)',
    borderDashed: 'ขีดขั้น (Dashed)',
    borderDotted: 'จุด (Dotted)',
    borderDouble: 'สองชั้น (Double)',
    borderNone: 'ไม่มีขอบ (None)',
    borderWidth: 'ความหนาขอบ (px)',
    borderColor: 'สีขอบ',
    borderRadius: 'ความโค้งมุม (px)',
    shadowLevel: 'ระดับเงา (Shadow)',
    shadowNone: 'ไม่มีเงา',
    shadowXs: 'พิเศษเล็ก (xs)',
    shadowSm: 'เล็ก (sm)',
    shadowMd: 'กลาง (md)',
    shadowLg: 'ใหญ่ (lg)',
    shadowXl: 'พิเศษใหญ่ (xl)',
    shadowInner: 'เงาด้านใน (inner)',
    shadowGlow: 'เรืองแสง (glow)',
    shadowColor: 'สีเงา',
    cardBgColor: 'สีพื้นหลังการ์ด',
    cardTextColor: 'สีตัวอักษร',
    cardPadding: 'ระยะห่างภายใน Padding (px)',
    fontFamily: 'ฟอนต์ตัวอักษร',
    fontInherit: 'ตามระบบ (Inherit)',
    fontInter: 'Inter',
    fontPrompt: 'Prompt (ไทย)',
    fontKanit: 'Kanit (ไทย)',
    fontSarabun: 'Sarabun (ไทย)',
    fontRoboto: 'Roboto',
    fontSegoe: 'Segoe UI',
    fontMono: 'Monospace',
    fontSize: 'ขนาดตัวอักษร (px)',
    fontWeight: 'น้ำหนักตัวอักษร',
    fw400: 'ปกติ (400)',
    fw500: 'กลาง (500)',
    fw600: 'หนา (600)',
    fw700: 'หนามาก (700)',
    fw800: 'หนาพิเศษ (800)',
    textAlign: 'จัดข้อความ',
    alignLeft: 'ชิดซ้าย',
    alignCenter: 'กึ่งกลาง',
    alignRight: 'ชิดขวา',
    hoverEffect: 'เอฟเฟกต์เมื่อชี้เมาส์ (Hover)',
    hoverLift: 'ยกขึ้น (Lift)',
    hoverScale: 'ขยาย (Scale)',
    hoverGlow: 'เรืองแสง (Glow)',
    hoverBorder: 'ขอบเปลี่ยนสี (Border)',
    hoverNone: 'ไม่มีเอฟเฟกต์ (None)',
    transitionSpeed: 'ความเร็วอนิเมชัน (ms)',
    responsive: 'ตั้งค่ารองรับอุปกรณ์',
    responsiveSubtitle: 'กำหนดกริดแยกตามอุปกรณ์',
    bpDesktop: 'Desktop',
    bpTablet: 'Tablet',
    bpMobile: 'Mobile',
    livePreview: 'ตัวอย่างผลลัพธ์ (Live Preview)',
    exportCode: 'ส่งออกโค้ด',
    tabHtml: 'HTML',
    tabCss: 'CSS',
    copyAll: 'คัดลอกทั้งหมด',
    copied: 'คัดลอกแล้ว ✓',
    cssVars: 'ใช้ CSS Variables',
    footer: 'สร้างโดย <strong>TSignature</strong> &middot; Open-Source Web Tool &middot; โฮสต์บน GitHub Pages',
    // Card content mockups (Thai)
    c_badgeSale: 'ลด 20%',
    c_productTitle: 'สินค้าตัวอย่าง',
    c_oldPriceSuffix: '/ชิ้น',
    c_rating: '★ 4.5 (128 รีวิว)',
    c_articleCategory: 'บทความ',
    c_articleTitle: 'บทความแนะนำ',
    c_articleExcerpt: 'สรุปเนื้อหาโดยย่อสำหรับแสดงบนการ์ดบทความนี้ เนื้อหาสั้นกระชับ อ่านแล้วเข้าใจทันที',
    c_articleMetaBy: 'โดย',
    c_articleMetaRead: 'นาทีในการอ่าน',
    c_statsLabel: 'ผู้ใช้งาน',
    c_statsTrend: 'เมื่อเทียบกับเดือนที่แล้ว',
    c_realestateBadge: 'ขาย',
    c_realestateTitle: 'คอนโดหรู',
    c_realestateMeta: '2 นอน ・2 น้ำ ・65 ตร.ม.',
    c_jobCategory: 'ตำแหน่งงาน',
    c_jobTitle: 'นักพัฒนาฟรอนเอนด์',
    c_jobExcerpt: 'พัฒนาเว็บไซต์ด้วย HTML, CSS, JavaScript และ React ทำงานร่วมกับทีมดีไซน์และแบ็กเอนด์',
    c_jobMeta: 'เงินเดือน 40,000–60,000 ・ทำงานประจำ',
    c_pricingCategory: 'แผนบริการ',
    c_pricingTitle: 'แผน',
    c_pricingOldPriceSuffix: '/เดือน',
    c_pricingMeta: 'รวมโดเมนฟรี ・SSL ฟรี ・สนับสนุน 24 ชม.',
  },
};

let currentLang = 'en';

function t(key) {
  const dict = I18N[currentLang] || I18N.en;
  return dict[key] !== undefined ? dict[key] : key;
}

/* ------------------------------------------------------------------ */
 /* State                                                              */
/* ------------------------------------------------------------------ */
const state = {
  // Class naming
  prefix: 'ts-',
  containerClass: 'grid-layout',
  cardClass: 'grid-card',
  featuredClass: 'grid-card--wide',
  namingMode: 'standard', // 'standard' | 'bem'

  // Grid mode: 'uniform' | 'split' | 'bento' | 'page'
  mode: 'uniform',

  // Uniform / Split / Bento (desktop base values)
  colCount: 3,
  autoFit: false,
  colGap: 16,
  rowGap: 16,

  // Split
  splitTracks: '1fr 2fr',

  // Page Layout
  pageColTracks: '240px 1fr',
  pageRowTracks: '80px 1fr 1fr 60px',
  pageAreas: [
    ['header', 'header'],
    ['sidebar', 'main'],
    ['sidebar', 'main'],
    ['footer', 'footer'],
  ],

  // Cards
  cardCount: 6,
  contentType: 'empty', // empty | product | article | stats

  // KPI stat numbers — locked per card index so they never change when Grid/Card is adjusted
  kpiStats: {},

  // Card style customization (สี ฟอนต์ เงา เอฟเฟกต์)
  cardStyle: {
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    shadow: 'md',
    shadowColor: '#000000',
    backgroundColor: '#ffffff',
    textColor: '#1f2937',
    fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 400,
    textAlign: 'left',
    padding: 20,
    hoverEffect: 'lift',
    transitionSpeed: 150,
  },

  // Bento spans: { cardIndex: { colSpan, rowSpan, order } }
  bentoSpans: {},
  selectedCardIndex: null,

  // UI
  viewportWidth: '100%', // '100%' | '768px' | '375px'
  theme: 'light', // 'light' | 'dark'
  cssVarsMode: false,
  lang: 'en', // 'en' | 'th'
  gridAutoFlow: 'row', // 'row' | 'dense'

  // Responsive per-breakpoint overrides (tablet / mobile)
  responsive: {
    tablet: { colCount: 2, colGap: 12, rowGap: 12 },
    mobile: { colCount: 1, colGap: 12, rowGap: 12 },
  },
  responsiveConfigBp: 'desktop', // breakpoint currently being configured in UI
};

const defaults = {
  prefix: 'ts-',
  containerClass: 'grid-layout',
  cardClass: 'grid-card',
  featuredClass: 'grid-card--wide',
  cardStyle: {
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    shadow: 'md',
    shadowColor: '#000000',
    backgroundColor: '#ffffff',
    textColor: '#1f2937',
    fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 400,
    textAlign: 'left',
    padding: 20,
    hoverEffect: 'lift',
    transitionSpeed: 150,
  },
};

/* ------------------------------------------------------------------ */
 /* Viewport <-> Breakpoint helpers                                  */
/* ------------------------------------------------------------------ */
const VP_TO_BP = { '100%': 'desktop', '768px': 'tablet', '375px': 'mobile' };
const BP_TO_VP = { desktop: '100%', tablet: '768px', mobile: '375px' };
function activeBp() {
  return VP_TO_BP[state.viewportWidth] || 'desktop';
}

/* Track strings must never be empty — an empty value produces invalid CSS
   that the browser silently ignores. Fall back to a safe default instead. */
const FALLBACK_TRACKS = {
  splitTracks: '1fr 2fr',
  pageColTracks: '240px 1fr',
  pageRowTracks: '80px 1fr 1fr 60px',
};

/* Lightweight guard: reject obvious gibberish (e.g. "1fx 2fr") before it
   reaches inline styles / exported CSS, where browsers silently ignore it.
   Valid CSS-ish values (fr/px/%/auto/minmax()/repeat()/calc()) pass through. */
function isValidTracks(v) {
  const s = String(v === undefined || v === null ? '' : v).trim();
  if (!s) return false;

  // Split on whitespace but keep parenthesised functions (minmax/repeat/calc)
  // intact, e.g. "minmax(100px, 1fr) 2fr" -> two tokens.
  const tokens = [];
  let depth = 0;
  let cur = '';
  for (const ch of s) {
    if (ch === '(') depth += 1;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    if (/\s/.test(ch) && depth === 0) {
      if (cur) tokens.push(cur);
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur) tokens.push(cur);

  const unit = /^\d+(?:\.\d+)?(?:fr|px|%|em|rem|vw|vh|ch)$/i;
  const keyword = /^(?:auto|min-content|max-content)$/i;
  const func = /^(?:minmax|repeat|calc|fit-content|min|max)\(.+\)$/i;
  return tokens.length > 0 && tokens.every(t => unit.test(t) || keyword.test(t) || func.test(t));
}

/* ค่ากริดที่ใช้จริงตามขนาดหน้าจอที่กำลังพรีวิว (base + override ต่อเบรคพอยท์) */
function eff(key) {
  const bp = activeBp();
  // Desktop edits the base state fields directly (see syncInputsFromState).
  // Do not let responsive.desktop overrides shadow desktop base edits,
  // otherwise Grid Details slider changes won't reflect in preview/export.
  let val;
  if (bp === 'desktop') {
    val = state[key];
  } else {
    const ov = state.responsive && state.responsive[bp] && state.responsive[bp][key];
    val = ov !== undefined ? ov : state[key];
  }
  const fb = FALLBACK_TRACKS[key];
  if (fb && !isValidTracks(val)) return fb;
  return val;
}

/* ------------------------------------------------------------------ */
 /* DOM Refs                                                           */
/* ------------------------------------------------------------------ */
const els = {
  // Class naming inputs
  prefix: document.getElementById('classPrefix'),
  containerClass: document.getElementById('classContainer'),
  cardClass: document.getElementById('classCard'),
  featuredClass: document.getElementById('classFeatured'),
  toggleBtns: document.querySelectorAll('.toggle-btn'),

  // Mode
  modeBtns: document.querySelectorAll('.mode-btn'),

  // Grid inputs (desktop base)
  colCount: document.getElementById('colCount'),
  colCountVal: document.getElementById('colCountVal'),
  autoFit: document.getElementById('autoFit'),
  colGap: document.getElementById('colGap'),
  colGapVal: document.getElementById('colGapVal'),
  rowGap: document.getElementById('rowGap'),
  rowGapVal: document.getElementById('rowGapVal'),

  // Split
  splitTracks: document.getElementById('splitTracks'),

  // Page
  pageColTracks: document.getElementById('pageColTracks'),
  pageRowTracks: document.getElementById('pageRowTracks'),

  // Card controls
  addCard: document.getElementById('addCard'),
  removeCard: document.getElementById('removeCard'),
  cardCountDisplay: document.getElementById('cardCountDisplay'),
  contentTypeGroup: document.getElementById('contentTypeGroup'),
  contentType: document.getElementById('contentType'),
  cardSection: document.getElementById('cardSection'),

  // Card style controls
  cardBorderStyle: document.getElementById('cardBorderStyle'),
  cardBorderWidth: document.getElementById('cardBorderWidth'),
  cardBorderWidthVal: document.getElementById('cardBorderWidthVal'),
  cardBorderColor: document.getElementById('cardBorderColor'),
  cardBorderRadius: document.getElementById('cardBorderRadius'),
  cardBorderRadiusVal: document.getElementById('cardBorderRadiusVal'),
  shadowBtns: document.querySelectorAll('.shadow-btn'),
  cardShadowColor: document.getElementById('cardShadowColor'),
  cardBgColor: document.getElementById('cardBgColor'),
  cardTextColor: document.getElementById('cardTextColor'),
  cardPadding: document.getElementById('cardPadding'),
  cardPaddingVal: document.getElementById('cardPaddingVal'),
  cardFontFamily: document.getElementById('cardFontFamily'),
  cardFontSize: document.getElementById('cardFontSize'),
  cardFontSizeVal: document.getElementById('cardFontSizeVal'),
  cardFontWeight: document.getElementById('cardFontWeight'),
  alignBtns: document.querySelectorAll('.align-btn'),
  hoverBtns: document.querySelectorAll('.hover-btn'),
  cardTransition: document.getElementById('cardTransition'),
  cardTransitionVal: document.getElementById('cardTransitionVal'),

  // Presets
  presetSelect: document.getElementById('presetSelect'),
  applyPreset: document.getElementById('applyPreset'),
  presetsBtn: document.getElementById('presetsBtn'),

  // Bento card span controls
  selectedCard: document.getElementById('selectedCard'),
  cardColSpan: document.getElementById('cardColSpan'),
  cardRowSpan: document.getElementById('cardRowSpan'),
  cardOrder: document.getElementById('cardOrder'),
  applyCardSpan: document.getElementById('applyCardSpan'),
  bentoCardControls: document.getElementById('bentoCardControls'),

  // Responsive settings
  bpBtns: document.querySelectorAll('.bp-btn'),
  respColGroup: document.getElementById('respColGroup'),
  respColCount: document.getElementById('respColCount'),
  respColCountVal: document.getElementById('respColCountVal'),
  respAutoFitGroup: document.getElementById('respAutoFitGroup'),
  respAutoFit: document.getElementById('respAutoFit'),
  respColGap: document.getElementById('respColGap'),
  respColGapVal: document.getElementById('respColGapVal'),
  respRowGap: document.getElementById('respRowGap'),
  respRowGapVal: document.getElementById('respRowGapVal'),
  respSplitTracks: document.getElementById('respSplitTracks'),
  respPageColTracks: document.getElementById('respPageColTracks'),
  respPageRowTracks: document.getElementById('respPageRowTracks'),

  // Preview
  previewFrame: document.getElementById('previewFrame'),
  viewportBtns: document.querySelectorAll('.viewport-btn'),

  // Code exporter
  tabBtns: document.querySelectorAll('.tab-btn'),
  codeOutput: document.getElementById('codeOutput'),
  codeLangLabel: document.getElementById('codeLangLabel'),
  copyBtn: document.getElementById('copyBtn'),
  cssVarsMode: document.getElementById('cssVarsMode'),

  // Theme
  themeToggle: document.getElementById('themeToggle'),

  // Lang
  langBtns: document.querySelectorAll('.lang-btn'),

  // Grid auto-flow
  gridAutoFlow: document.getElementById('gridAutoFlow'),

  // Control groups (show/hide by mode)
  controlGroups: document.querySelectorAll('.control-group'),
};

/* ------------------------------------------------------------------ */
 /* Sanitizer                                                          */
/* ------------------------------------------------------------------ */
function sanitize(value, fallback) {
  if (typeof value !== 'string') value = value === undefined || value === null ? '' : String(value);
  // Empty prefix is valid (no prefix); empty class blocks fall back to defaults.
  return value.replace(/[^a-zA-Z0-9_-]/g, '').toLowerCase() || fallback || '';
}

/* ------------------------------------------------------------------ */
 /* Class Name Generator (Standard / BEM)                              */
/* ------------------------------------------------------------------ */
function getContainerClass() {
  const prefix = sanitize(state.prefix);
  const block = sanitize(state.containerClass, defaults.containerClass);
  return prefix + block;
}

function getCardClass() {
  const prefix = sanitize(state.prefix);
  const block = sanitize(state.containerClass, defaults.containerClass);
  const element = sanitize(state.cardClass, defaults.cardClass);
  if (state.namingMode === 'bem') {
    return prefix + block + '__' + element;
  }
  return prefix + element;
}

function getFeaturedClass() {
  const prefix = sanitize(state.prefix);
  const block = sanitize(state.containerClass, defaults.containerClass);
  const element = sanitize(state.cardClass, defaults.cardClass);
  const modifier = sanitize(state.featuredClass, defaults.featuredClass);
  if (state.namingMode === 'bem') {
    return prefix + block + '__' + element + '--' + modifier;
  }
  return prefix + modifier;
}

function getPageAreaClass(area) {
  const prefix = sanitize(state.prefix);
  const block = sanitize(state.containerClass, defaults.containerClass);
  if (state.namingMode === 'bem') {
    return prefix + block + '__' + area;
  }
  return prefix + block + '-' + area;
}

/* ------------------------------------------------------------------ */
 /* Card Content Mockups (i18n)                                        */
/* ------------------------------------------------------------------ */
function cardContentHtml(index, type) {
  switch (type) {
    case 'product':
      return `
        <div class="card-image">📦</div>
        <div class="card-badge">${t('c_badgeSale')}</div>
        <div class="card-title">${t('c_productTitle')} ${index}</div>
        <div class="card-price">฿1,250 <span class="card-old-price">฿1,550${t('c_oldPriceSuffix')}</span></div>
        <div class="card-rating">${t('c_rating')}</div>
      `;
    case 'article':
      return `
        <div class="card-category">${t('c_articleCategory')}</div>
        <div class="card-title">${t('c_articleTitle')} ${index}</div>
        <div class="card-excerpt">${t('c_articleExcerpt')}</div>
        <div class="card-meta">${t('c_articleMetaBy')} ・${index}${t('c_articleMetaRead')}</div>
      `;
    case 'stats': {
      // Locked stat number — never regenerated when Grid/Card is adjusted
      let num = state.kpiStats?.[index];
      if (num === undefined) {
        num = Math.floor(Math.random() * 9000 + 1000);
        state.kpiStats[index] = num;
      }
      return `
        <div class="card-stat-icon">📊</div>
        <div class="card-stat-number">${num}</div>
        <div class="card-stat-label">${t('c_statsLabel')}</div>
        <div class="card-trend up">▲ 12.4% ${t('c_statsTrend')}</div>
      `;
    }
    case 'realestate':
      return `
        <div class="card-image">🏠</div>
        <div class="card-badge">${t('c_realestateBadge')}</div>
        <div class="card-title">${t('c_realestateTitle')} ${index} City View</div>
        <div class="card-price">฿4,500,000</div>
        <div class="card-meta">${t('c_realestateMeta')}</div>
      `;
    case 'job':
      return `
        <div class="card-category">${t('c_jobCategory')}</div>
        <div class="card-title">${t('c_jobTitle')} ${index}</div>
        <div class="card-excerpt">${t('c_jobExcerpt')}</div>
        <div class="card-meta">${t('c_jobMeta')}</div>
      `;
    case 'pricing':
      return `
        <div class="card-category">${t('c_pricingCategory')}</div>
        <div class="card-title">${t('c_pricingTitle')} ${index}</div>
        <div class="card-price">฿299 <span class="card-old-price">${t('c_pricingOldPriceSuffix')}</span></div>
        <div class="card-meta">${t('c_pricingMeta')}</div>
      `;
    case 'empty':
    default:
      return `<div class="card-number">${index}</div>`;
  }
}

/* ------------------------------------------------------------------ */
 /* Card Style Helpers                                                 */
/* ------------------------------------------------------------------ */

function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  if (!result) return null;
  return {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  };
}

function getShadowCss(shadow, color) {
  const rgb = hexToRgb(color) || { r: 0, g: 0, b: 0 };
  const { r, g, b } = rgb;
  switch (shadow) {
    case 'none': return 'none';
    case 'xs': return `0 1px 2px 0 rgba(${r},${g},${b},0.03)`;
    case 'sm': return `0 1px 3px 0 rgba(${r},${g},${b},0.05), 0 1px 2px 0 rgba(${r},${g},${b},0.03)`;
    case 'md': return `0 4px 6px -1px rgba(${r},${g},${b},0.05), 0 2px 4px -1px rgba(${r},${g},${b},0.03)`;
    case 'lg': return `0 10px 15px -3px rgba(${r},${g},${b},0.05), 0 4px 6px -2px rgba(${r},${g},${b},0.03)`;
    case 'xl': return `0 20px 25px -5px rgba(${r},${g},${b},0.05), 0 8px 10px -6px rgba(${r},${g},${b},0.03)`;
    case 'inner': return `inset 0 2px 4px 0 rgba(${r},${g},${b},0.06)`;
    case 'glow': return `0 0 20px 0 rgba(${r},${g},${b},0.15)`;
    default: return `0 1px 3px 0 rgba(${r},${g},${b},0.05)`;
  }
}

function getHoverClass(hoverEffect) {
  const map = {
    none: 'hover-none',
    lift: 'hover-lift',
    scale: 'hover-scale',
    glow: 'hover-glow',
    border: 'hover-border',
  };
  return map[hoverEffect] || 'hover-lift';
}

function getHoverCss(hoverEffect, speed) {
  const t = `transition: all ${speed}ms ease;`;
  switch (hoverEffect) {
    case 'none':
      return `  transform: none !important;\n  box-shadow: none !important;`;
    case 'lift':
      return `${t}\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.08), 0 4px 6px -2px rgba(0, 0, 0, 0.05);`;
    case 'scale':
      return `${t}\n  transform: scale(1.02);`;
    case 'glow':
      return `${t}\n  box-shadow: 0 0 25px 0 rgba(37, 99, 235, 0.35);`;
    case 'border':
      return `${t}\n  border-color: var(--accent);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.15);`;
    default:
      return `${t}\n  transform: translateY(-4px);`;
  }
}

function withAlpha(hex, alpha) {
  const m = /^#([0-9a-f]{6})$/i.exec(String(hex).trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

function getCardInlineStyles() {
  const s = state.cardStyle;
  const shadowCss = getShadowCss(s.shadow, s.shadowColor);
  const borderDecl = s.borderWidth > 0
    ? `${s.borderWidth}px ${s.borderStyle} ${s.borderColor}`
    : 'none';
  return [
    `background-color: ${s.backgroundColor};`,
    `color: ${s.textColor};`,
    // Card content uses --text-main / --text-muted. Scope them to the card so
    // light cards stay readable when the app theme is switched to dark.
    `--text-main: ${s.textColor};`,
    `--text-muted: ${withAlpha(s.textColor, 0.7)};`,
    `border: ${borderDecl};`,
    `border-radius: ${s.borderRadius}px;`,
    `padding: ${s.padding}px;`,
    `box-shadow: ${shadowCss};`,
    `font-family: ${s.fontFamily};`,
    `font-size: ${s.fontSize}px;`,
    `font-weight: ${s.fontWeight};`,
    `text-align: ${s.textAlign};`,
    `transition: all ${s.transitionSpeed}ms ease;`,
  ].join(' ');
}

const googleFontMap = {
  Inter: 'Inter:wght@400;500;600;700;800&display=swap',
  Prompt: 'Prompt:wght@400;500;600;700;800&display=swap',
  Kanit: 'Kanit:wght@400;500;600;700;800&display=swap',
  Sarabun: 'Sarabun:wght@400;500;600;700&display=swap',
  Roboto: 'Roboto:wght@400;500;600;700;800&display=swap',
};
function loadGoogleFont(fontFamily) {
  const key = fontFamily.replace(/'/g, '').split(',')[0].trim();
  const href = googleFontMap[key]
    ? `https://fonts.googleapis.com/css2?family=${googleFontMap[key]}`
    : null;
  const existing = document.getElementById('google-fonts-link');

  // Keep the same <link> when the font hasn't changed — re-appending it on
  // every keystroke/slider drag re-triggers the network request and flashes.
  if (!href) {
    if (existing) existing.remove();
    return;
  }
  if (existing && existing.getAttribute('href') === href) return;
  if (existing) existing.remove();
  const link = document.createElement('link');
  link.id = 'google-fonts-link';
  link.rel = 'stylesheet';
  link.href = href;
  document.head.appendChild(link);
}

/* ------------------------------------------------------------------ */
 /* Bento span helpers                                                 */
/* ------------------------------------------------------------------ */
function getBentoSpan(index) {
  const saved = state.bentoSpans[index];
  if (saved) return saved;
  return { colSpan: 1, rowSpan: 1, order: index };
}

/* คลัมป์ span ให้ไม่เกินจำนวนคอลัมน์ที่ใช้จริงใน viewport ปัจจุบัน
   ถ้าไม่คลัมป์ การ์ดที่ span 4 จะสร้างคอลัมน์ผี (implicit) ทำให้ Tablet/Mobile
   ยังแสดงหลายคอลัมน์ทั้งที่ตั้งค่าไว้ 1-2 คอลัมน์ */
function clampedBentoSpan(index) {
  const span = getBentoSpan(index);
  const af = eff('autoFit');
  const cc = Math.max(1, parseInt(eff('colCount'), 10) || 1);
  const maxCols = af ? 1 : cc;
  return {
    colSpan: Math.min(Math.max(1, parseInt(span.colSpan, 10) || 1), maxCols),
    rowSpan: Math.max(1, parseInt(span.rowSpan, 10) || 1),
    order: span.order,
  };
}

/* พื้นที่เลย์เอาต์หน้าเว็บตาม breakpoint — จอเล็กเรียงเป็นคอลัมน์เดียว
   เพื่อไม่ให้ grid-template-areas มีหลายคอลัมน์ทั้งที่ tracks เหลือ 1 */
function pageAreasFor(bp) {
  const tracks = String(eff('pageColTracks') || '').trim().split(/\s+/).filter(Boolean);
  const cols = Math.max(1, tracks.length);

  // One track: stack every area vertically
  if (cols === 1) {
    const seen = new Set();
    const stacked = [];
    for (const row of state.pageAreas) {
      for (const area of row) {
        if (!seen.has(area)) {
          seen.add(area);
          stacked.push([area]);
        }
      }
    }
    return stacked;
  }

  // Three or more tracks: use a three-column template (sidebar + wide main)
  if (cols >= 3) {
    return [
      ['header', 'header', 'header'],
      ['sidebar', 'main', 'main'],
      ['sidebar', 'main', 'main'],
      ['footer', 'footer', 'footer'],
    ];
  }

  // Two tracks: standard sidebar + main layout
  return state.pageAreas;
}

/* ------------------------------------------------------------------ */
 /* HTML Generator                                                     */
/* ------------------------------------------------------------------ */
function generateGridHTML() {
  switch (state.mode) {
    case 'uniform':
      return generateUniformHTML();
    case 'split':
      return generateUniformHTML(); // cards are uniform; only tracks differ in CSS
    case 'bento':
    case 'kpi':
    case 'masonry':
      return generateBentoHTML();
    case 'page':
      return generatePageHTML();
    default:
      return generateUniformHTML();
  }
}

/* Featured card applies to the first card in Uniform / Split layouts.
   Skip when there is only one track, otherwise span 2 would create an
   implicit extra column. */
function featuredApplies() {
  if (state.mode !== 'uniform' && state.mode !== 'split') return false;
  if (state.cardCount < 2) return false;
  if (state.mode === 'split') {
    return String(eff('splitTracks')).trim().split(/\s+/).filter(Boolean).length >= 2;
  }
  if (eff('autoFit')) return false;
  return (parseInt(eff('colCount'), 10) || 1) >= 2;
}

function generateUniformHTML() {
  const container = getContainerClass();
  const card = getCardClass();
  const featured = getFeaturedClass();
  const useFeatured = featuredApplies();

  const lines = [];
  lines.push(`<div class="${container}">`);
  for (let i = 1; i <= state.cardCount; i++) {
    const cls = i === 1 && useFeatured ? `${card} ${featured}` : card;
    lines.push(`  <div class="${cls}">${cardContentHtml(i, state.contentType)}</div>`);
  }
  lines.push(`</div>`);
  return lines.join('\n');
}

function generateBentoHTML() {
  const container = getContainerClass();
  const card = getCardClass();

  const lines = [];
  lines.push(`<div class="${container}">`);
  for (let i = 1; i <= state.cardCount; i++) {
    const span = clampedBentoSpan(i);
    const style = `style="grid-column: span ${span.colSpan}; grid-row: span ${span.rowSpan}; order: ${span.order};"`;
    lines.push(`  <div class="${card}" ${style}>${cardContentHtml(i, state.contentType)}</div>`);
  }
  lines.push(`</div>`);
  return lines.join('\n');
}

function generatePageHTML() {
  const container = getContainerClass();

  const seen = new Set();
  const uniqueAreas = [];
  for (const row of state.pageAreas) {
    for (const area of row) {
      if (!seen.has(area)) {
        seen.add(area);
        uniqueAreas.push(area);
      }
    }
  }

  const areaLabels = {
    header: 'Header',
    sidebar: 'Sidebar',
    main: 'Main Content',
    footer: 'Footer',
  };

  const lines = [];
  lines.push(`<div class="${container}">`);
  for (const area of uniqueAreas) {
    const areaClass = getPageAreaClass(area);
    const label = areaLabels[area] || area;
    lines.push(`  <div class="${areaClass}">${label}</div>`);
  }
  lines.push(`</div>`);
  return lines.join('\n');
}

/* ------------------------------------------------------------------ */
 /* CSS Generator                                                      */
/* ------------------------------------------------------------------ */
function generateGridCSS() {
  const container = getContainerClass();
  const card = getCardClass();
  const featured = getFeaturedClass();
  const useVars = state.cssVarsMode;

  const lines = [];
  lines.push(`/* ${container} container */`);
  lines.push(`.${container} {`);
  lines.push(`  display: grid;`);

  if (state.mode === 'page') {
    if (useVars) {
      lines.push(`  --page-cols: ${eff('pageColTracks')};`);
      lines.push(`  --page-rows: ${eff('pageRowTracks')};`);
      lines.push(`  grid-template-columns: var(--page-cols);`);
      lines.push(`  grid-template-rows: var(--page-rows);`);
    } else {
      lines.push(`  grid-template-columns: ${eff('pageColTracks')};`);
      lines.push(`  grid-template-rows: ${eff('pageRowTracks')};`);
    }
    const areas = pageAreasFor(activeBp()).map(row => `"${row.join(' ')}"`).join(' ');
    lines.push(`  grid-template-areas: ${areas};`);
    lines.push(`  grid-auto-flow: ${eff('gridAutoFlow')};`);
    lines.push(`  column-gap: ${eff('colGap')}px;`);
    lines.push(`  row-gap: ${eff('rowGap')}px;`);
  } else {
    let track;
    if (state.mode === 'split') {
      track = eff('splitTracks') || '1fr 2fr';
    } else if (eff('autoFit')) {
      track = 'repeat(auto-fit, minmax(200px, 1fr))';
    } else {
      track = `repeat(${eff('colCount')}, 1fr)`;
    }

    if (useVars) {
      lines.push(`  --grid-cols: ${track};`);
      lines.push(`  --grid-col-gap: ${eff('colGap')}px;`);
      lines.push(`  --grid-row-gap: ${eff('rowGap')}px;`);
      lines.push(`  grid-template-columns: var(--grid-cols);`);
      lines.push(`  column-gap: var(--grid-col-gap);`);
      lines.push(`  row-gap: var(--grid-row-gap);`);
    } else {
      lines.push(`  grid-template-columns: ${track};`);
      lines.push(`  column-gap: ${eff('colGap')}px;`);
      lines.push(`  row-gap: ${eff('rowGap')}px;`);
    }
    lines.push(`  grid-auto-flow: ${eff('gridAutoFlow')};`);
    lines.push(`  justify-items: stretch;`);
    lines.push(`  align-items: stretch;`);
  }
  lines.push(`}`);
  lines.push(``);

  const s = state.cardStyle;
  const shadowCss = getShadowCss(s.shadow, s.shadowColor);
  const borderDecl = s.borderWidth > 0
    ? `${s.borderWidth}px ${s.borderStyle} ${s.borderColor}`
    : 'none';
  lines.push(`/* ${card} card item */`);
  lines.push(`.${card} {`);
  lines.push(`  background-color: ${s.backgroundColor};`);
  lines.push(`  color: ${s.textColor};`);
  lines.push(`  border: ${borderDecl};`);
  lines.push(`  border-radius: ${s.borderRadius}px;`);
  lines.push(`  padding: ${s.padding}px;`);
  lines.push(`  box-shadow: ${shadowCss};`);
  lines.push(`  font-family: ${s.fontFamily};`);
  lines.push(`  font-size: ${s.fontSize}px;`);
  lines.push(`  font-weight: ${s.fontWeight};`);
  lines.push(`  text-align: ${s.textAlign};`);
  lines.push(`  transition: all ${s.transitionSpeed}ms ease;`);
  lines.push(`}`);
  lines.push(``);

  lines.push(`/* ${card}:hover */`);
  lines.push(`.${card}:hover {`);
  lines.push(getHoverCss(s.hoverEffect, s.transitionSpeed));
  lines.push(`}`);
  lines.push(``);

  // Card inner content classes used by generateGridHTML() — emitted so the
  // exported CSS/HTML pair renders correctly on its own, outside this app.
  [
    '.card-number { font-size: 28px; font-weight: 700; opacity: 0.85; }',
    '.card-image { font-size: 40px; margin-bottom: 8px; }',
    '.card-badge { display: inline-block; font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 9999px; background: rgba(0,0,0,0.06); margin-bottom: 8px; }',
    '.card-category { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; opacity: 0.65; margin-bottom: 6px; }',
    '.card-title { font-size: 16px; font-weight: 700; margin-bottom: 6px; }',
    '.card-excerpt { font-size: 13px; line-height: 1.5; opacity: 0.75; margin-bottom: 8px; }',
    '.card-meta { font-size: 12px; opacity: 0.7; margin-top: auto; }',
    '.card-price { font-size: 18px; font-weight: 700; margin: 6px 0; }',
    '.card-old-price { font-size: 12px; font-weight: 400; text-decoration: line-through; opacity: 0.6; }',
    '.card-rating { font-size: 12px; opacity: 0.8; }',
    '.card-stat-icon { font-size: 32px; margin-bottom: 10px; }',
    '.card-stat-number { font-size: 32px; font-weight: 800; }',
    '.card-stat-label { font-size: 13px; opacity: 0.7; }',
    '.card-trend { font-size: 12px; font-weight: 600; margin-top: 6px; }',
    '.card-trend.up { color: #16a34a; }',
    '.card-trend.down { color: #dc2626; }',
  ].forEach(line => lines.push(line));
  lines.push(``);

  if (state.mode === 'uniform' || state.mode === 'split') {
    lines.push(`/* ${featured} featured card */`);
    lines.push(`.${featured} {`);
    lines.push(`  grid-column: span 2;`);
    lines.push(`}`);
    lines.push(``);
  }

  if (state.mode === 'page') {
    const areaStyles = {
      header: { bg: '#f8fafc', label: 'Header' },
      sidebar: { bg: '#f1f5f9', label: 'Sidebar' },
      main: { bg: '#ffffff', label: 'Main Content' },
      footer: { bg: '#f8fafc', label: 'Footer' },
    };
    for (const [area, style] of Object.entries(areaStyles)) {
      const areaClass = getPageAreaClass(area);
      lines.push(`/* ${areaClass} */`);
      lines.push(`.${areaClass} {`);
      lines.push(`  grid-area: ${area};`);
      lines.push(`  background: ${style.bg};`);
      lines.push(`  color: ${s.textColor};`);
      lines.push(`  border: 1px solid ${s.borderColor};`);
      lines.push(`  border-radius: ${s.borderRadius}px;`);
      lines.push(`  padding: ${s.padding}px;`);
      lines.push(`  font-family: ${s.fontFamily};`);
      lines.push(`  display: flex;`);
      lines.push(`  flex-direction: column;`);
      lines.push(`  gap: 8px;`);
      lines.push(`}`);
      lines.push(``);
    }
  }

  return lines.join('\n');
}

/* ------------------------------------------------------------------ */
 /* Renderers                                                          */
/* ------------------------------------------------------------------ */
function renderPreview() {
  if (!els.previewFrame) return;

  loadGoogleFont(state.cardStyle.fontFamily);

  const container = getContainerClass();
  const card = getCardClass();
  const featuredCls = getFeaturedClass();
  const selected = state.selectedCardIndex;

  // Effective grid values for the currently previewed viewport
  const cc = eff('colCount');
  const af = eff('autoFit');
  const cg = eff('colGap');
  const rg = eff('rowGap');
  const st = eff('splitTracks');
  const pct = eff('pageColTracks');
  const prt = eff('pageRowTracks');

  // Build inline styles for grid container
  let containerStyle = 'display: grid; width: 100%;';

  try {
    if (state.mode === 'page') {
      containerStyle += ` grid-template-columns: ${pct};`;
      containerStyle += ` grid-template-rows: ${prt};`;
      containerStyle += ` grid-template-areas: "${pageAreasFor(activeBp()).map(r => r.join(' ')).join('" "')}";`;
      containerStyle += ` column-gap: ${cg}px;`;
      containerStyle += ` row-gap: ${rg}px;`;
    } else if (state.mode === 'split') {
      containerStyle += ` grid-template-columns: ${st};`;
      containerStyle += ` column-gap: ${cg}px;`;
      containerStyle += ` row-gap: ${rg}px;`;
    } else if (af) {
      containerStyle += ` grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));`;
      containerStyle += ` column-gap: ${cg}px;`;
      containerStyle += ` row-gap: ${rg}px;`;
    } else {
      containerStyle += ` grid-template-columns: repeat(${cc}, 1fr);`;
      containerStyle += ` column-gap: ${cg}px;`;
      containerStyle += ` row-gap: ${rg}px;`;
    }
    containerStyle += ` grid-auto-flow: ${eff('gridAutoFlow')};`;
    containerStyle += ` justify-items: stretch; align-items: stretch;`;
  } catch (e) {
    console.error('Grid style error:', e);
  }

  // Build cards HTML
  let cardsHtml = '';
  if (state.mode === 'page') {
    const seen = new Set();
    const areaLabels = {
      header: 'Header',
      sidebar: 'Sidebar',
      main: 'Main Content',
      footer: 'Footer',
    };
    const areaBgs = {
      header: '#f8fafc',
      sidebar: '#f1f5f9',
      main: '#ffffff',
      footer: '#f8fafc',
    };
    try {
      for (const row of state.pageAreas) {
        for (const area of row) {
          if (seen.has(area)) continue;
          seen.add(area);
          const bg = areaBgs[area] || '#ffffff';
          const label = areaLabels[area] || area;
          const areaClass = getPageAreaClass(area);
          // Reuse the card style so Card Design controls also work in Page mode;
          // each area keeps its own background colour for clarity.
          const areaStyle = getCardInlineStyles() + ` grid-area: ${area}; background: ${bg}; display: flex; flex-direction: column; gap: 8px;`;
          cardsHtml += `
            <div class="${areaClass}" style="${areaStyle}">
              <div style="font-size:12px;font-weight:600;opacity:0.7;text-transform:uppercase;letter-spacing:0.05em;">${label}</div>
            </div>
          `;
        }
      }
    } catch (e) {
      console.error('Page areas render error:', e);
    }
  } else {
    try {
      for (let i = 1; i <= state.cardCount; i++) {
        const isSelected = (state.mode === 'bento' || state.mode === 'kpi' || state.mode === 'masonry') && selected === i;
        let cls = card;
        if (isSelected) cls += ' selected';

        let style = '';
        if (state.mode === 'bento' || state.mode === 'kpi' || state.mode === 'masonry') {
          const span = clampedBentoSpan(i);
          style = ` grid-column: span ${span.colSpan}; grid-row: span ${span.rowSpan}; order: ${span.order};`;
        } else if (i === 1 && featuredApplies()) {
          cls += ` ${featuredCls}`;
          style = ' grid-column: span 2;';
        }
        const inlineStyles = getCardInlineStyles();
        const hoverCls = getHoverClass(state.cardStyle.hoverEffect);
        cardsHtml += `
          <div class="${cls} ${hoverCls}" data-index="${i}" style="${inlineStyles}${style}">
            ${cardContentHtml(i, state.contentType)}
          </div>
        `;
      }
    } catch (e) {
      console.error('Cards render error:', e);
    }
  }

  // Escape double quotes so CSS grid-template-areas doesn't break the HTML style attribute
  const safeStyle = containerStyle.replace(/"/g, '&quot;');
  const html = `
    <div class="${container}" style="${safeStyle}">
      ${cardsHtml}
    </div>
  `;

  let wrapperClass = 'preview-wrapper';
  if (state.viewportWidth === '768px') wrapperClass += ' vp-tablet';
  if (state.viewportWidth === '375px') wrapperClass += ' vp-mobile';

  els.previewFrame.innerHTML = `<div class="${wrapperClass}">${html}</div>`;

  const frame = els.previewFrame;
  const isSpanMode = state.mode === 'bento' || state.mode === 'kpi' || state.mode === 'masonry';
  if (isSpanMode) {
    const handler = (e) => {
      const cardEl = e.target.closest('[data-index]');
      if (!cardEl) return;
      const index = parseInt(cardEl.dataset.index, 10);
      if (index && index !== state.selectedCardIndex) {
        state.selectedCardIndex = index;
        syncInputsFromState();
        renderPreview();
      }
    };
    if (frame._bentoHandler) frame.removeEventListener('click', frame._bentoHandler);
    frame._bentoHandler = handler;
    frame.addEventListener('click', handler);
  } else if (frame._bentoHandler) {
    // Remove the stale listener when leaving span modes, otherwise clicking a
    // card in Uniform/Split still selects it and highlights it.
    frame.removeEventListener('click', frame._bentoHandler);
    frame._bentoHandler = null;
  }
}

function renderCode() {
  if (!els.codeOutput || !els.codeLangLabel) return;
  try {
    if (document.querySelector('.tab-btn.active').dataset.tab === 'html') {
      els.codeOutput.textContent = generateGridHTML();
      els.codeLangLabel.textContent = 'HTML';
    } else {
      els.codeOutput.textContent = generateGridCSS();
      els.codeLangLabel.textContent = 'CSS';
    }
  } catch (e) {
    console.error('Code render error:', e);
    els.codeOutput.textContent = '// เกิดข้อผิดพลาดในการสร้างโค้ด';
  }
}

function applyLanguage() {
  currentLang = state.lang;
  document.documentElement.lang = currentLang;

  // Highlight active language button
  els.langBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.lang === currentLang);
  });

  // Translate all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.innerHTML = t(key);
  });

  // Translate select options by [data-i18n]
  document.querySelectorAll('option[data-i18n]').forEach(opt => {
    const key = opt.getAttribute('data-i18n');
    opt.textContent = t(key);
  });

  // Translate aria-labels (language switcher + theme button)
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    if (I18N[currentLang] && I18N[currentLang][key] !== undefined) {
      el.setAttribute('aria-label', t(key));
    }
  });
  if (els.themeToggle) els.themeToggle.setAttribute('aria-label', t('themeToggle'));

  // Re-render everything so value labels reflect the language
  syncInputsFromState();
  renderPreview();
  renderCode();
}

/* ตั้งค่าภาษาเริ่มต้นจาก localStorage ถ้ามี */
function loadLangPreference() {
  try {
    const saved = localStorage.getItem('cgs_lang');
    if (saved === 'en' || saved === 'th') {
      state.lang = saved;
      currentLang = saved;
    }
  } catch (e) {
    // ignore storage errors
  }
}

function saveLangPreference() {
  try {
    localStorage.setItem('cgs_lang', state.lang);
  } catch (e) {
    // ignore
  }
}

function syncInputsFromState() {
  // Naming
  els.prefix.value = state.prefix;
  els.containerClass.value = state.containerClass;
  els.cardClass.value = state.cardClass;
  els.featuredClass.value = state.featuredClass;
  els.toggleBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.mode === state.namingMode);
  });

  // Mode
  els.modeBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.mode === state.mode);
  });

  // Common grid (desktop base) — always reflect the desktop base values.
  // (The Responsive Settings section below has its own inputs for tablet/mobile.)
  els.colCount.value = state.colCount;
  els.colCountVal.textContent = t('colCountLabel').replace('{0}', state.colCount);
  els.autoFit.checked = state.autoFit;
  els.colGap.value = state.colGap;
  els.colGapVal.textContent = state.colGap + 'px';
  els.rowGap.value = state.rowGap;
  els.rowGapVal.textContent = state.rowGap + 'px';
  els.splitTracks.value = state.splitTracks;
  els.gridAutoFlow.value = state.gridAutoFlow;
  els.pageColTracks.value = state.pageColTracks;
  els.pageRowTracks.value = state.pageRowTracks;

  // Cards
  els.cardCountDisplay.textContent = t('cardCountLabel').replace('{0}', state.cardCount);
  els.removeCard.disabled = state.cardCount <= 1;
  els.contentType.value = state.contentType;

  const s = state.cardStyle;

  els.cardBorderStyle.value = s.borderStyle;
  els.cardBorderWidth.value = s.borderWidth;
  els.cardBorderWidthVal.textContent = s.borderWidth + 'px';
  els.cardBorderColor.value = s.borderColor;
  els.cardBorderRadius.value = s.borderRadius;
  els.cardBorderRadiusVal.textContent = s.borderRadius + 'px';

  els.shadowBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.shadow === s.shadow);
  });
  els.cardShadowColor.value = s.shadowColor;

  els.cardBgColor.value = s.backgroundColor;
  els.cardTextColor.value = s.textColor;
  els.cardPadding.value = s.padding;
  els.cardPaddingVal.textContent = s.padding + 'px';

  els.cardFontFamily.value = s.fontFamily;
  els.cardFontSize.value = s.fontSize;
  els.cardFontSizeVal.textContent = s.fontSize + 'px';
  els.cardFontWeight.value = s.fontWeight;
  els.alignBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.align === s.textAlign);
  });

  els.hoverBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.hover === s.hoverEffect);
  });
  els.cardTransition.value = s.transitionSpeed;
  els.cardTransitionVal.textContent = s.transitionSpeed + 'ms';

  // Show/hide control groups by mode. Groups without data-modes (e.g. Card
  // Design) apply to every mode and must never be hidden here.
  els.controlGroups.forEach(group => {
    const modes = (group.dataset.modes || '').trim().split(/\s+/).filter(Boolean);
    if (!modes.length) return;
    group.classList.toggle('hidden', !modes.includes(state.mode));
  });

  // Bento / KPI / Masonry card span controls
  const isSpanMode = state.mode === 'bento' || state.mode === 'kpi' || state.mode === 'masonry';
  els.bentoCardControls.classList.toggle('hidden', !isSpanMode || state.selectedCardIndex === null);

  if (isSpanMode && state.selectedCardIndex) {
    const current = els.selectedCard.value;
    els.selectedCard.innerHTML = '';
    for (let i = 1; i <= state.cardCount; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = t('bentoCardLabel').replace('{0}', i);
      if (i === state.selectedCardIndex) opt.selected = true;
      els.selectedCard.appendChild(opt);
    }
    const span = getBentoSpan(state.selectedCardIndex);
    els.cardColSpan.value = span.colSpan;
    els.cardRowSpan.value = span.rowSpan;
    els.cardOrder.value = span.order;
  }

  // ---- Responsive settings UI (configure state.responsiveConfigBp) ----
  const cfgBp = state.responsiveConfigBp;
  const cfg = state.responsive[cfgBp] || {};

  // Highlight active breakpoint config tab
  els.bpBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.bp === cfgBp);
  });

  // Show/hide mode-specific responsive fields
  document.querySelectorAll('.resp-split, .resp-page').forEach(el => {
    const modes = (el.dataset.modes || '').split(' ');
    el.classList.toggle('active', modes.includes(state.mode));
  });

  // Column Count / Auto-fit don't apply to Split (uses tracks) or Page Layout
  const usesColCount = state.mode !== 'split' && state.mode !== 'page';
  els.respColGroup.classList.toggle('hidden', !usesColCount);
  els.respAutoFitGroup.classList.toggle('hidden', !usesColCount);

  // Page Layout uses fixed named areas instead of a card list
  els.contentTypeGroup.classList.toggle('hidden', state.mode === 'page');
  els.cardSection.classList.toggle('hidden', state.mode === 'page');

  // Fill responsive input values for the configured breakpoint
  if (cfgBp === 'desktop') {
    // Desktop edits the base state fields directly
    els.respColCount.value = state.colCount;
    els.respColCountVal.textContent = t('colCountLabel').replace('{0}', state.colCount);
    els.respAutoFit.checked = state.autoFit;
    els.respColGap.value = state.colGap;
    els.respColGapVal.textContent = state.colGap + 'px';
    els.respRowGap.value = state.rowGap;
    els.respRowGapVal.textContent = state.rowGap + 'px';
    els.respSplitTracks.value = state.splitTracks;
    els.respPageColTracks.value = state.pageColTracks;
    els.respPageRowTracks.value = state.pageRowTracks;
  } else {
    els.respColCount.value = cfg.colCount !== undefined ? cfg.colCount : state.colCount;
    els.respColCountVal.textContent = t('colCountLabel').replace('{0}', cfg.colCount !== undefined ? cfg.colCount : state.colCount);
    els.respAutoFit.checked = cfg.autoFit !== undefined ? cfg.autoFit : state.autoFit;
    els.respColGap.value = cfg.colGap !== undefined ? cfg.colGap : state.colGap;
    els.respColGapVal.textContent = (cfg.colGap !== undefined ? cfg.colGap : state.colGap) + 'px';
    els.respRowGap.value = cfg.rowGap !== undefined ? cfg.rowGap : state.rowGap;
    els.respRowGapVal.textContent = (cfg.rowGap !== undefined ? cfg.rowGap : state.rowGap) + 'px';
    els.respSplitTracks.value = cfg.splitTracks !== undefined ? cfg.splitTracks : state.splitTracks;
    els.respPageColTracks.value = cfg.pageColTracks !== undefined ? cfg.pageColTracks : state.pageColTracks;
    els.respPageRowTracks.value = cfg.pageRowTracks !== undefined ? cfg.pageRowTracks : state.pageRowTracks;
  }

  // Viewport
  els.viewportBtns.forEach(b => {
    b.classList.toggle('active', b.dataset.width === state.viewportWidth);
  });

  els.cssVarsMode.checked = state.cssVarsMode;
}

/* ------------------------------------------------------------------ */
 /* Presets                                                            */
/* ------------------------------------------------------------------ */
function applyPreset(name) {
  const p = presets[name];
  if (!p) return;

  state.prefix = p.prefix;
  state.containerClass = p.containerClass;
  state.cardClass = p.cardClass;
  state.featuredClass = p.featuredClass;
  state.namingMode = p.namingMode;
  state.mode = p.mode;
  state.colCount = p.colCount;
  state.autoFit = p.autoFit;
  state.colGap = p.colGap;
  state.rowGap = p.rowGap;
  state.cardCount = p.cardCount;
  state.contentType = p.contentType;
  state.cardStyle = p.cardStyle ? { ...p.cardStyle } : { ...defaults.cardStyle };

  if (p.splitTracks) state.splitTracks = p.splitTracks;
  if (p.pageColTracks) state.pageColTracks = p.pageColTracks;
  if (p.pageRowTracks) state.pageRowTracks = p.pageRowTracks;
  if (p.pageAreas) state.pageAreas = p.pageAreas.map(row => [...row]);
  if (p.gridAutoFlow) state.gridAutoFlow = p.gridAutoFlow;
  else state.gridAutoFlow = 'row';

  // Responsive defaults per preset (tablet / mobile), falling back to sensible values
  const defaultResp = {
    tablet: { colCount: Math.min(p.colCount, 2), colGap: 12, rowGap: 12 },
    mobile: { colCount: 1, colGap: 12, rowGap: 12 },
  };
  state.responsive = {
    desktop: {
      colCount: p.colCount,
      autoFit: p.autoFit,
      colGap: p.colGap,
      rowGap: p.rowGap,
      gridAutoFlow: p.gridAutoFlow || 'row',
      splitTracks: p.splitTracks || '1fr 2fr',
      pageColTracks: p.pageColTracks || '240px 1fr',
      pageRowTracks: p.pageRowTracks || '80px 1fr 1fr 60px',
    },
    tablet: p.responsive && p.responsive.tablet ? { ...p.responsive.tablet } : { ...defaultResp.tablet },
    mobile: p.responsive && p.responsive.mobile ? { ...p.responsive.mobile } : { ...defaultResp.mobile },
  };

  // KPI Dashboard — ล็อกค่าตัวเลขในการ์ดสถิติไว้ ไม่ให้สุ่มใหม่เมื่อปรับ Grid/Card
  if (name === 'kpi') {
    if (!state.kpiStats) state.kpiStats = {};
    for (let i = 1; i <= state.cardCount; i++) {
      if (state.kpiStats[i] === undefined) {
        state.kpiStats[i] = Math.floor(Math.random() * 9000 + 1000);
      }
    }
  }

  if (p.spans) {
    state.bentoSpans = {};
    for (const [key, val] of Object.entries(p.spans)) {
      state.bentoSpans[parseInt(key, 10)] = { ...val };
    }
  } else {
    state.bentoSpans = {};
  }
  state.selectedCardIndex = null;

  updateAll();
}

/* ------------------------------------------------------------------ */
 /* Event Listeners                                                    */
/* ------------------------------------------------------------------ */
function initEvents() {
  // Naming inputs
  els.prefix.addEventListener('input', (e) => { state.prefix = e.target.value; updateAll(); });
  els.containerClass.addEventListener('input', (e) => { state.containerClass = e.target.value; updateAll(); });
  els.cardClass.addEventListener('input', (e) => { state.cardClass = e.target.value; updateAll(); });
  els.featuredClass.addEventListener('input', (e) => { state.featuredClass = e.target.value; updateAll(); });

  // Naming mode
  els.toggleBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.namingMode = b.dataset.mode;
      updateAll();
    });
  });

  // Grid mode
  els.modeBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.mode = b.dataset.mode;
      state.selectedCardIndex = null;
      updateAll();
    });
  });

  // Common grid (desktop base)
  els.colCount.addEventListener('input', (e) => {
    state.colCount = parseInt(e.target.value, 10) || 1;
    state.autoFit = false;
    if (state.responsive.desktop) {
      state.responsive.desktop.colCount = state.colCount;
      state.responsive.desktop.autoFit = state.autoFit;
    }
    updateAll();
  });
  els.autoFit.addEventListener('change', (e) => {
    state.autoFit = e.target.checked;
    if (state.responsive.desktop) {
      state.responsive.desktop.autoFit = state.autoFit;
    }
    updateAll();
  });
  els.colGap.addEventListener('input', (e) => {
    state.colGap = parseInt(e.target.value, 10) || 0;
    if (state.responsive.desktop) {
      state.responsive.desktop.colGap = state.colGap;
    }
    updateAll();
  });
  els.rowGap.addEventListener('input', (e) => {
    state.rowGap = parseInt(e.target.value, 10) || 0;
    if (state.responsive.desktop) {
      state.responsive.desktop.rowGap = state.rowGap;
    }
    updateAll();
  });

  // Split tracks
  els.splitTracks.addEventListener('input', (e) => {
    state.splitTracks = e.target.value;
    if (state.responsive.desktop) {
      state.responsive.desktop.splitTracks = state.splitTracks;
    }
    updateAll();
  });

  // Grid auto-flow
  els.gridAutoFlow.addEventListener('change', (e) => {
    state.gridAutoFlow = e.target.value;
    if (state.responsive.desktop) {
      state.responsive.desktop.gridAutoFlow = state.gridAutoFlow;
    }
    updateAll();
  });

  // Page tracks
  els.pageColTracks.addEventListener('input', (e) => {
    state.pageColTracks = e.target.value;
    updateAll();
  });
  els.pageRowTracks.addEventListener('input', (e) => {
    state.pageRowTracks = e.target.value;
    updateAll();
  });

  // Card controls
  els.addCard.addEventListener('click', () => {
    state.cardCount += 1;
    state.selectedCardIndex = null;
    updateAll();
  });
  els.removeCard.addEventListener('click', () => {
    if (state.cardCount > 1) {
      state.cardCount -= 1;
      delete state.bentoSpans[state.cardCount + 1];
      if (state.selectedCardIndex === state.cardCount + 1) state.selectedCardIndex = null;
    }
    updateAll();
  });
  els.contentType.addEventListener('change', (e) => {
    state.contentType = e.target.value;
    updateAll();
  });

  // Card style — Border
  els.cardBorderStyle.addEventListener('change', (e) => {
    state.cardStyle.borderStyle = e.target.value;
    updateAll();
  });
  els.cardBorderWidth.addEventListener('input', (e) => {
    state.cardStyle.borderWidth = parseInt(e.target.value, 10) || 0;
    updateAll();
  });
  els.cardBorderColor.addEventListener('input', (e) => {
    state.cardStyle.borderColor = e.target.value;
    updateAll();
  });
  els.cardBorderRadius.addEventListener('input', (e) => {
    state.cardStyle.borderRadius = parseInt(e.target.value, 10) || 0;
    updateAll();
  });

  // Card style — Shadow
  els.shadowBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.cardStyle.shadow = b.dataset.shadow;
      updateAll();
    });
  });
  els.cardShadowColor.addEventListener('input', (e) => {
    state.cardStyle.shadowColor = e.target.value;
    updateAll();
  });

  // Card style — Background & Text
  els.cardBgColor.addEventListener('input', (e) => {
    state.cardStyle.backgroundColor = e.target.value;
    updateAll();
  });
  els.cardTextColor.addEventListener('input', (e) => {
    state.cardStyle.textColor = e.target.value;
    updateAll();
  });
  els.cardPadding.addEventListener('input', (e) => {
    state.cardStyle.padding = parseInt(e.target.value, 10) || 0;
    updateAll();
  });

  // Card style — Typography
  els.cardFontFamily.addEventListener('change', (e) => {
    state.cardStyle.fontFamily = e.target.value;
    updateAll();
  });
  els.cardFontSize.addEventListener('input', (e) => {
    state.cardStyle.fontSize = parseInt(e.target.value, 10) || 14;
    updateAll();
  });
  els.cardFontWeight.addEventListener('change', (e) => {
    state.cardStyle.fontWeight = parseInt(e.target.value, 10) || 400;
    updateAll();
  });

  // Card style — Text Align
  els.alignBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.cardStyle.textAlign = b.dataset.align;
      updateAll();
    });
  });

  // Card style — Hover Effect
  els.hoverBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.cardStyle.hoverEffect = b.dataset.hover;
      updateAll();
    });
  });
  els.cardTransition.addEventListener('input', (e) => {
    state.cardStyle.transitionSpeed = parseInt(e.target.value, 10) || 150;
    updateAll();
  });

  // Presets
  els.applyPreset.addEventListener('click', () => {
    applyPreset(els.presetSelect.value);
  });

  // Header "Presets" link — jump to the preset picker
  if (els.presetsBtn) {
    els.presetsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const section = els.presetSelect.closest('.panel-section');
      if (section && section.scrollIntoView) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      els.presetSelect.focus();
    });
  }

  // Bento card selector
  els.selectedCard.addEventListener('change', (e) => {
    state.selectedCardIndex = parseInt(e.target.value, 10) || null;
    syncInputsFromState();
    renderPreview();
  });

  // Bento span inputs
  els.cardColSpan.addEventListener('input', (e) => {
    if (!state.selectedCardIndex) return;
    const v = Math.max(1, Math.min(6, parseInt(e.target.value, 10) || 1));
    els.cardColSpan.value = v;
    if (!state.bentoSpans[state.selectedCardIndex]) state.bentoSpans[state.selectedCardIndex] = { colSpan: 1, rowSpan: 1, order: state.selectedCardIndex };
    state.bentoSpans[state.selectedCardIndex].colSpan = v;
    renderPreview();
  });
  els.cardRowSpan.addEventListener('input', (e) => {
    if (!state.selectedCardIndex) return;
    const v = Math.max(1, Math.min(6, parseInt(e.target.value, 10) || 1));
    els.cardRowSpan.value = v;
    if (!state.bentoSpans[state.selectedCardIndex]) state.bentoSpans[state.selectedCardIndex] = { colSpan: 1, rowSpan: 1, order: state.selectedCardIndex };
    state.bentoSpans[state.selectedCardIndex].rowSpan = v;
    renderPreview();
  });
  els.cardOrder.addEventListener('input', (e) => {
    if (!state.selectedCardIndex) return;
    const v = Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1));
    els.cardOrder.value = v;
    if (!state.bentoSpans[state.selectedCardIndex]) state.bentoSpans[state.selectedCardIndex] = { colSpan: 1, rowSpan: 1, order: state.selectedCardIndex };
    state.bentoSpans[state.selectedCardIndex].order = v;
    renderPreview();
  });
  els.applyCardSpan.addEventListener('click', () => {
    renderPreview();
  });

  // Viewport — also focus the matching breakpoint in Responsive Settings
  els.viewportBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.viewportWidth = b.dataset.width;
      state.responsiveConfigBp = VP_TO_BP[b.dataset.width] || 'desktop';
      updateAll();
    });
  });

  // Code tabs
  els.tabBtns.forEach(b => {
    b.addEventListener('click', () => {
      els.tabBtns.forEach(t => t.classList.remove('active'));
      b.classList.add('active');
      renderCode();
    });
  });

  // Copy (with fallback for non-secure contexts such as file://)
  els.copyBtn.addEventListener('click', () => {
    const text = els.codeOutput.textContent;
    const done = () => {
      els.copyBtn.textContent = t('copied');
      setTimeout(() => { els.copyBtn.textContent = t('copyAll'); }, 1500);
    };
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        done();
      } catch (err) {
        console.error('Copy failed:', err);
      }
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(fallback);
    } else {
      fallback();
    }
  });

  // CSS Variables toggle
  els.cssVarsMode.addEventListener('change', (e) => {
    state.cssVarsMode = e.target.checked;
    renderCode();
  });

  // Theme toggle
  els.themeToggle.addEventListener('click', () => {
    state.theme = state.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', state.theme);
    els.themeToggle.textContent = state.theme === 'light' ? '🌙' : '☀️';
  });

  // Language switch
  els.langBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.lang = b.dataset.lang;
      saveLangPreference();
      applyLanguage();
    });
  });

  // Responsive breakpoint config tabs — also move the preview to that viewport
  els.bpBtns.forEach(b => {
    b.addEventListener('click', () => {
      state.responsiveConfigBp = b.dataset.bp;
      state.viewportWidth = BP_TO_VP[b.dataset.bp] || '100%';
      updateAll();
    });
  });

  // Responsive inputs (write into state.responsive[cfgBp])
  function writeResp(bp, key, val) {
    if (!state.responsive[bp]) state.responsive[bp] = {};
    state.responsive[bp][key] = val;
    // Callers run updateAll() once after branching on the breakpoint.
  }

  els.respColCount.addEventListener('input', (e) => {
    const v = parseInt(e.target.value, 10) || 1;
    const cfgBp = state.responsiveConfigBp;
    if (cfgBp === 'desktop') {
      state.colCount = v;
      state.autoFit = false;
    } else {
      writeResp(cfgBp, 'colCount', v);
    }
    updateAll();
  });
  els.respAutoFit.addEventListener('change', (e) => {
    const cfgBp = state.responsiveConfigBp;
    if (cfgBp === 'desktop') {
      state.autoFit = e.target.checked;
    } else {
      writeResp(cfgBp, 'autoFit', e.target.checked);
    }
    updateAll();
  });
  els.respColGap.addEventListener('input', (e) => {
    const v = parseInt(e.target.value, 10) || 0;
    const cfgBp = state.responsiveConfigBp;
    if (cfgBp === 'desktop') {
      state.colGap = v;
    } else {
      writeResp(cfgBp, 'colGap', v);
    }
    updateAll();
  });
  els.respRowGap.addEventListener('input', (e) => {
    const v = parseInt(e.target.value, 10) || 0;
    const cfgBp = state.responsiveConfigBp;
    if (cfgBp === 'desktop') {
      state.rowGap = v;
    } else {
      writeResp(cfgBp, 'rowGap', v);
    }
    updateAll();
  });
  els.respSplitTracks.addEventListener('input', (e) => {
    const cfgBp = state.responsiveConfigBp;
    if (cfgBp === 'desktop') {
      state.splitTracks = e.target.value;
    } else {
      writeResp(cfgBp, 'splitTracks', e.target.value);
    }
    updateAll();
  });
  els.respPageColTracks.addEventListener('input', (e) => {
    const cfgBp = state.responsiveConfigBp;
    if (cfgBp === 'desktop') {
      state.pageColTracks = e.target.value;
    } else {
      writeResp(cfgBp, 'pageColTracks', e.target.value);
    }
    updateAll();
  });
  els.respPageRowTracks.addEventListener('input', (e) => {
    const cfgBp = state.responsiveConfigBp;
    if (cfgBp === 'desktop') {
      state.pageRowTracks = e.target.value;
    } else {
      writeResp(cfgBp, 'pageRowTracks', e.target.value);
    }
    updateAll();
  });
}

/* ------------------------------------------------------------------ */
 /* Update All (render)                                                */
/* ------------------------------------------------------------------ */
function updateAll() {
  syncInputsFromState();
  renderPreview();
  renderCode();
}

/* ------------------------------------------------------------------ */
 /* Init                                                               */
/* ------------------------------------------------------------------ */
function init() {
  document.documentElement.setAttribute('data-theme', state.theme);
  els.themeToggle.textContent = state.theme === 'light' ? '🌙' : '☀️';

  loadLangPreference();
  applyLanguage();

  // ใช้ Preset แรก (uniform) ตั้งแต่แรกโหลด
  applyPreset('uniform');
  initEvents();
}

document.addEventListener('DOMContentLoaded', init);
