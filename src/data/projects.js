/**
 * @file projects.js
 * @description Centralized, scalable Projects & Live Interactive Demos data source.
 *
 * ============================================================================
 * HOW TO ADD A NEW LIVE SYSTEM DEMO (STEP-BY-STEP GUIDE)
 * ============================================================================
 * 1. Place your project screenshot / preview image inside:
 *    `frontend/public/images/projects/<your-project-id>.jpg` (16:10 aspect ratio, e.g. 1280x800).
 *    (If the image is not placed yet, the UI automatically falls back to `fallbackThumbnail`.)
 *
 * 2. Copy the template object below and place live demos at the top of `PROJECTS`
 *    with `featured: true`, `status: 'live'`, and `hasLiveDemo: true`:
 *
 *    {
 *      id: 'new-client-demo',                           // Unique kebab-case identifier
 *      title: 'Client System Name',                     // Display title on card & modal top bar
 *      category: 'POS Systems',                         // Primary category
 *      categories: ['POS Systems', 'Web & E-Commerce'], // Multi-category filter tabs
 *      badge: 'POS • Food E-Commerce',                  // Concise multi-domain badge label
 *      status: 'live',                                  // 'live' | 'coming-soon'
 *      featured: true,                                  // Highlights on HomePage & top of Portfolio
 *      hasLiveDemo: true,                               // Enables 80%-width ProjectPreviewModal
 *      demoUrl: 'https://your-demo.vercel.app/demo/id', // HTTPS URL loaded inside preview iframe
 *      thumbnail: '/images/projects/new-client-demo.jpg',
 *      fallbackThumbnail: '/images/gallery/img-01.png',
 *      tags: ['#POS', '#E-Commerce'],
 *      shortDescription: 'One-line summary shown on project cards.',
 *      description: 'Full architectural overview shown in detail views.',
 *      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Prisma', 'MySQL'],
 *      highlights: ['Key capability 1', 'Key capability 2'],
 *    }
 *
 * 3. Add subpath proxy rewrites in `frontend/vercel.json` before the SPA fallback
 *    if the demo is also served under `/demo/<slug>`.
 * ============================================================================
 */

/**
 * @typedef {Object} ProjectItem
 * @property {string} id - Unique kebab-case identifier for the project
 * @property {string} title - Display title shown on cards and the preview modal
 * @property {string} category - Primary category label
 * @property {string[]} categories - All filter categories this project belongs to
 * @property {string} [badge] - Short multi-domain badge label displayed on cards
 * @property {'live' | 'coming-soon'} status - Deployment status of the interactive demo
 * @property {boolean} featured - Whether to feature this project in the Home page showcase
 * @property {boolean} hasLiveDemo - Enables the 80%-width interactive iframe preview modal
 * @property {string | null} demoUrl - Live deployed demo URL for iframe & "Open in New Tab"
 * @property {string} thumbnail - Primary project preview image path under /public
 * @property {string} fallbackThumbnail - Guaranteed fallback image if thumbnail is not yet placed
 * @property {string[]} [tags] - Hashtag keywords for domain capabilities
 * @property {string} shortDescription - Concise card summary
 * @property {string} description - Detailed project description
 * @property {string[]} techStack - Technologies powering the solution
 * @property {string[]} highlights - Key functional modules and capabilities
 */

/**
 * Multi-category filter tabs for the Projects & Live Demos page.
 * @type {Array<{ key: string, label: string }>}
 */
export const PROJECT_CATEGORIES = [
  { key: 'All Projects', label: 'All Projects' },
  { key: 'POS Systems', label: 'POS Systems' },
  { key: 'ERP Solutions', label: 'ERP Solutions' },
  { key: 'Web & E-Commerce', label: 'Web & E-Commerce' },
  { key: 'Mobile Apps', label: 'Mobile Apps' },
];

/**
 * Master list of Nebula Infinite featured systems, live interactive demos,
 * and upcoming client demo deployments. Live interactive demos are placed first.
 *
 * @type {ProjectItem[]}
 */
export const PROJECTS = [
  /**
   * 1. Apex Apparel ERP & Retail POS Suite — Live Interactive Demo
   */
  {
    id: 'apex-apparel-erp',
    title: 'Apex Apparel ERP & Retail POS Suite',
    category: 'ERP Solutions',
    categories: ['ERP Solutions', 'POS Systems', 'Web & E-Commerce'],
    badge: 'ERP • POS • E-Commerce',
    status: 'live',
    featured: true,
    hasLiveDemo: true,
    demoUrl: 'https://apex-apparel-demo.vercel.app/demo/apparel-erp',
    thumbnail: '/images/projects/apex-apparel-erp.jpg',
    fallbackThumbnail: '/images/projects/apex-apparel-erp.jpg',
    tags: ['#ERP', '#GarmentManufacturing', '#POS', '#E-Commerce'],
    shortDescription:
      'Full-stack garment manufacturing ERP (Cutting, Line, Wash, Finishing), wholesale & retail POS, cheque/credit ledger, and luxury apparel e-commerce storefront.',
    description:
      'Full-stack garment manufacturing ERP (Cutting, Line, Wash, Finishing), wholesale & retail POS, cheque/credit ledger, and luxury apparel e-commerce storefront.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Prisma', 'MySQL'],
    highlights: [
      'Multi-stage garment production (Cutting, Line, Wash, Finishing)',
      'Retail & Wholesale POS with barcode & thermal receipt support',
      'Cheque & Credit Ledger with automated aging alerts',
      'Integrated Luxury Storefront & inventory sync',
      'Granular Role-Based Access Control (RBAC)',
    ],
  },

  /**
   * 2. Golden Dragon Bistro — Restaurant E-Commerce & Live POS Suite — Live Interactive Demo
   */
  {
    id: 'restaurant-ecommerce-pos',
    title: 'Restaurant E-Commerce & Live POS Suite',
    category: 'POS Systems',
    categories: ['POS Systems', 'Web & E-Commerce'],
    badge: 'POS • Food E-Commerce',
    status: 'live',
    featured: true,
    hasLiveDemo: true,
    demoUrl: 'https://nebula-restaurant-demo.vercel.app/demo/restaurant-pos',
    thumbnail: '/images/projects/restaurant-pos.jpg',
    fallbackThumbnail: '/images/gallery/img-07.png',
    tags: ['#POS', '#FoodE-Commerce', '#LiveKitchenSync', '#PWA'],
    shortDescription:
      'Complete restaurant platform pairing a mobile-first order-ahead web e-commerce storefront with real-time kitchen sync, quick counter POS, 80mm thermal receipts, table management, inventory, and BI reports.',
    description:
      'Complete restaurant platform pairing a mobile-first order-ahead web e-commerce storefront with real-time kitchen sync, quick counter POS, 80mm thermal receipts, table management, inventory, and BI reports.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Zustand', 'Node.js', 'Prisma', 'MySQL'],
    highlights: [
      'Mobile-first order-ahead web e-commerce storefront',
      'Real-time Kitchen & Live Order Sync',
      'Quick Counter POS with 80mm thermal receipts',
      'Table management, inventory & supplier payables, and BI reports',
    ],
  },

  /**
   * 3. Nova Tech & Mobile — Retail & Wholesale Smart POS Suite — Live Interactive Demo
   */
  {
    id: 'retail-wholesale-smart-pos',
    title: 'Retail & Wholesale Smart POS Suite',
    category: 'POS Systems',
    categories: ['POS Systems', 'ERP Solutions'],
    badge: 'Retail & Wholesale POS',
    status: 'live',
    featured: true,
    hasLiveDemo: true,
    demoUrl: 'https://nebula-smart-pos-demo.vercel.app/demo/smart-pos',
    thumbnail: '/images/projects/smart-pos.jpg',
    fallbackThumbnail: '/images/projects/smart-pos.jpg',
    tags: ['#POS', '#BarcodeEAN13', '#Wholesale', '#Inventory'],
    shortDescription:
      'High-speed retail & wholesale POS built for electronics, mobile, and hardware shops featuring EAN-13 barcode generation & label printing, product variants, cash drawer shift reconciliation, Sinhala/English 80mm thermal receipts, granular cashier RBAC, and PDF/Excel profit reports.',
    description:
      'High-speed retail & wholesale POS built for electronics, mobile, and hardware shops featuring EAN-13 barcode generation & label printing, product variants, cash drawer shift reconciliation, Sinhala/English 80mm thermal receipts, granular cashier RBAC, and PDF/Excel profit reports.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Prisma', 'MySQL'],
    highlights: [
      'Quick Retail & Wholesale Billing with Barcode Scanning & Keyboard Shortcuts',
      'Product Variants, Auto EAN-13 Barcode Generator & Bulk Label Printing',
      'Cash Drawer Shift Reconciliation & Invoice Voiding with Auto Stock Restore',
      'Granular Cashier Permissions, Profit Analytics & PDF/Excel Exports',
    ],
  },

  /**
   * 4. Aurelia Gold — Jewellery POS & Pawning Suite — Live Interactive Demo
   */
  {
    id: 'jewellery-pos-pawning-suite',
    title: 'Jewellery POS & Pawning Suite',
    category: 'POS Systems',
    categories: ['POS Systems', 'ERP Solutions'],
    badge: 'Jewellery POS • Pawning',
    status: 'live',
    featured: true,
    hasLiveDemo: true,
    demoUrl: 'https://nebula-jewellery-demo.vercel.app/demo/jewellery-pos/invoices/create',
    thumbnail: '/images/projects/jewellery-pos.jpg',
    fallbackThumbnail: '/images/gallery/img-11.png',
    tags: ['#JewelleryPOS', '#GoldRates', '#Pawning', '#POS'],
    shortDescription:
      'Specialized gold & gemstone jewellery POS combining daily 24K–9K karat rate management, gemstone-linked inventory, fast sales invoicing, statutory pawning & interest redemptions with tri-lingual terms, and edge-to-edge A4 & 80mm thermal printing.',
    description:
      'Specialized gold & gemstone jewellery POS combining daily 24K–9K karat rate management, gemstone-linked inventory, fast sales invoicing, statutory pawning & interest redemptions with tri-lingual terms, and edge-to-edge A4 & 80mm thermal printing.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Prisma', 'MySQL'],
    highlights: [
      'Daily 24K–9K Gold Rate Engine, Karat Valuation & Gemstone Inventory',
      'Full Pawning & Clearance Lifecycle (Monthly Interest, Partial Pay & Redemptions)',
      'Tri-Lingual (EN/SI/TA) Statutory Pawn Tickets & 5mm A4 / 80mm Thermal Prints',
      'Multi-Branch Sequential Counters, Sales Invoicing & Financial Reports',
    ],
  },

  /**
   * 5. QuotePro — Quotation, Invoicing & Storefront Suite — Live Interactive Demo
   */
  {
    id: 'quotepro-quotation-ecommerce-suite',
    title: 'QuotePro — Quotation, Invoicing & Storefront Suite',
    category: 'Web & E-Commerce',
    categories: ['Web & E-Commerce', 'POS Systems', 'ERP Solutions'],
    badge: 'Quotation • Invoicing • E-Commerce',
    status: 'live',
    featured: true,
    hasLiveDemo: true,
    demoUrl: 'https://nebula-quotepro-demo.vercel.app/demo/quote-pro/system/invoices/new',
    thumbnail: '/images/projects/quotepro-system.jpg',
    fallbackThumbnail: '/images/projects/quotepro-system.jpg',
    tags: ['#QuotationSystem', '#Invoicing', '#E-Commerce', '#WhatsAppCommerce'],
    shortDescription:
      'Dual-surface business platform pairing a public CCTV & security e-commerce storefront (with WhatsApp commerce cart) with a full Quotation, Invoice, SSCL/VAT tax calculation, A4 PDF export, and client management suite.',
    description:
      'Dual-surface business platform pairing a public CCTV & security e-commerce storefront (with WhatsApp commerce cart) with a full Quotation, Invoice, SSCL/VAT tax calculation, A4 PDF export, and client management suite.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Prisma', 'MySQL'],
    highlights: [
      'Dual-Surface Public E-Commerce Storefront + Isolated Admin & Billing Suite',
      'Automated SSCL (2.5%) & VAT (18%) Calculations with Sequential QT/INV Numbering',
      'One-Click Quotation-to-Invoice Conversion, Overdue Tracking & A4 PDF Export',
      'WhatsApp Commerce Cart, Direct Email/WhatsApp Sharing & Role-Based Settings',
    ],
  },

  {
    id: 'nebula-dine-pos',
    title: 'Nebula DinePOS & Kitchen Display',
    category: 'POS Systems',
    categories: ['POS Systems'],
    badge: 'Smart POS & Hospitality',
    status: 'coming-soon',
    featured: false,
    hasLiveDemo: false,
    demoUrl: null,
    thumbnail: '/images/projects/nebula-dine-pos.jpg',
    fallbackThumbnail: '/images/gallery/img-07.png',
    tags: ['#POS', '#KDS', '#OfflineSync'],
    shortDescription:
      'High-speed restaurant & café POS featuring table floor plans, KOT routing, split billing, and offline-resilient order sync.',
    description:
      'Built for busy dining establishments and multi-outlet cafés. Combines touch-optimized cashier billing with real-time Kitchen Order Ticket (KOT) screens, recipe-level ingredient deduction, and split-check settlements.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Prisma', 'MySQL'],
    highlights: [
      'Interactive table & floor-plan management',
      'Real-time Kitchen Display System (KDS) & KOT printing',
      'Offline-first cashier mode with automatic cloud sync',
      'Recipe-level raw material stock deduction',
    ],
  },
  {
    id: 'hardware-distribution-pos',
    title: 'ApexBuild Hardware & Distribution POS',
    category: 'POS Systems',
    categories: ['POS Systems', 'ERP Solutions'],
    badge: 'Wholesale & Hardware POS',
    status: 'coming-soon',
    featured: false,
    hasLiveDemo: false,
    demoUrl: null,
    thumbnail: '/images/projects/hardware-distribution-pos.jpg',
    fallbackThumbnail: '/images/gallery/img-09.png',
    tags: ['#WholesalePOS', '#Inventory', '#Distribution'],
    shortDescription:
      'Bulk hardware, timber, and building-material POS with unit conversions, lorry dispatch tracking, and dealer credit limits.',
    description:
      'Tailored for hardware wholesalers and construction supply depots. Handles multi-unit pricing (length, weight, bundle), contractor credit accounts, and multi-warehouse stock transfers.',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'Node.js', 'MySQL'],
    highlights: [
      'Dynamic unit-of-measure & bulk tier pricing',
      'Contractor credit limit enforcement & statement generation',
      'Multi-warehouse transfer & GRN verification',
      'Fast barcode & SKU quick-lookup terminal',
    ],
  },
];
