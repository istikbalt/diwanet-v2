// seed-demo-stores.js
// Seeds 20 realistic demo businesses across all 12 categories via live API endpoints,
// testing uploads, profiles, contact details, services, follows, posts, @mentions,
// shares, likes, comments, comment likes, and direct messages end-to-end.
//
// Usage: node backend/seed-demo-stores.js [BASE_URL]

const BASE_URL = (process.argv[2] || "https://www.diwanet.com").replace(/\/$/, "");
const DEMO_PASSWORD = "DemoPass2026!";

const STORES = [
  {
    owner_first_name: "Kerem", owner_last_name: "Aydin",
    owner_email: "owner@bosphoruskitchen.demo", owner_phone: "+1-416-555-0101",
    business_name: "Bosphorus Artisan Kitchen", slug: "bosphorus-kitchen",
    category_id: 1, subcategory_id: 2,
    short_description: "Contemporary Anatolian fine dining, wood-fired mezzes, and private chef tasting tables in downtown Toronto.",
    country: "Canada", city: "Toronto",
    business_email: "reservations@bosphoruskitchen.demo", business_phone: "+1 (416) 555-0142",
    website: "https://bosphoruskitchen.example.com",
    instagram_url: "https://instagram.com/bosphoruskitchen",
    facebook_url: "https://facebook.com/bosphoruskitchen",
    linkedin_url: "https://linkedin.com/company/bosphoruskitchen",
    cta_btn_text: "Reserve a Table", cta_btn_url: "https://bosphoruskitchen.example.com/reserve",
    colors: ["#c2410c", "#ea580c", "#fed7aa"], abbr: "BK",
    services: [
      { title: "Chef's 6-Course Tasting Menu", description: "Seasonal Anatolian tasting menu with handmade flatbreads and wood-fired specialties.", price: "$95 / guest" },
      { title: "Corporate Lunch Catering", description: "Freshly prepared mezze platters and hot entrees delivered for teams of 10 to 100.", price: "$28 / person" }
    ]
  },
  {
    owner_first_name: "Claire", owner_last_name: "Bennett",
    owner_email: "owner@mapleroast.demo", owner_phone: "+1-604-555-0102",
    business_name: "Maple & Roast Coffee Co.", slug: "maple-roast-coffee",
    category_id: 1, subcategory_id: 3,
    short_description: "Small-batch specialty coffee roastery and artisan sourdough bakery supplying offices, cafes, and local regulars.",
    country: "Canada", city: "Vancouver",
    business_email: "hello@mapleroast.demo", business_phone: "+1 (604) 555-0188",
    website: "https://mapleroast.example.com",
    instagram_url: "https://instagram.com/mapleroastcoffee",
    twitter_url: "https://x.com/mapleroastcoffee",
    cta_btn_text: "Order Beans", cta_btn_url: "https://mapleroast.example.com/shop",
    colors: ["#78350f", "#b45309", "#fde68a"], abbr: "MR",
    services: [
      { title: "Office Coffee Subscription", description: "Weekly freshly roasted single-origin beans and barista equipment support.", price: "$149 / month" },
      { title: "Artisan Pastry Box", description: "Assorted morning croissants, cardamom buns, and sourdough loaves.", price: "$42" }
    ]
  },
  {
    owner_first_name: "Selin", owner_last_name: "Kaya",
    owner_email: "owner@tulipfurniture.demo", owner_phone: "+1-416-555-0103",
    business_name: "Tulip Modern Furniture", slug: "tulip-furniture",
    category_id: 2, subcategory_id: 6,
    short_description: "Handcrafted solid-oak furniture showroom featuring minimalist living rooms, custom dining tables, and commercial lounge pieces.",
    country: "Canada", city: "Toronto",
    business_email: "showroom@tulipfurniture.demo", business_phone: "+1 (416) 555-0194",
    website: "https://tulipfurniture.example.com",
    instagram_url: "https://instagram.com/tulipfurniture",
    linkedin_url: "https://linkedin.com/company/tulipfurniture",
    cta_btn_text: "Book Showroom Visit", cta_btn_url: "https://tulipfurniture.example.com/visit",
    colors: ["#1d4ed8", "#2563eb", "#bfdbfe"], abbr: "TF",
    services: [
      { title: "Custom Solid Oak Dining Table", description: "Made-to-measure walnut or white oak dining tables with 10-year craftsmanship warranty.", price: "$1,850" },
      { title: "Commercial Hospitality Staging", description: "End-to-end furniture sourcing and installation for restaurants, studios, and offices.", price: "Custom Quote" }
    ]
  },
  {
    owner_first_name: "Marc", owner_last_name: "Laurent",
    owner_email: "owner@nordicloom.demo", owner_phone: "+1-514-555-0104",
    business_name: "Nordic Loom Boutique", slug: "nordic-loom-boutique",
    category_id: 2, subcategory_id: 4,
    short_description: "Sustainable linen and merino wool menswear and womenswear crafted with timeless Scandinavian silhouettes.",
    country: "Canada", city: "Montreal",
    business_email: "care@nordicloom.demo", business_phone: "+1 (514) 555-0133",
    website: "https://nordicloom.example.com",
    instagram_url: "https://instagram.com/nordicloomboutique",
    tiktok_url: "https://tiktok.com/@nordicloom",
    cta_btn_text: "Shop Collection", cta_btn_url: "https://nordicloom.example.com",
    colors: ["#334155", "#475569", "#cbd5e1"], abbr: "NL",
    services: [
      { title: "Personal Styling Session", description: "One-on-one capsule wardrobe curation in our Montreal atelier or online.", price: "$75" },
      { title: "Custom Tailoring & Alterations", description: "Precision tailoring included for all coats, blazers, and linen trousers.", price: "Included" }
    ]
  },
  {
    owner_first_name: "David", owner_last_name: "Chen",
    owner_email: "owner@voltedge.demo", owner_phone: "+1-312-555-0105",
    business_name: "VoltEdge Electronics", slug: "voltedge-electronics",
    category_id: 2, subcategory_id: 5,
    short_description: "Pro-grade creator workstations, smart home audio, and business hardware bundles with same-day local setup.",
    country: "United States", city: "Chicago",
    business_email: "sales@voltedge.demo", business_phone: "+1 (312) 555-0167",
    website: "https://voltedge.example.com",
    instagram_url: "https://instagram.com/voltedgeelectronics",
    youtube_url: "https://youtube.com/@voltedge",
    cta_btn_text: "Browse Gear", cta_btn_url: "https://voltedge.example.com",
    colors: ["#0f172a", "#0284c7", "#bae6fd"], abbr: "VE",
    services: [
      { title: "Business Workstation Bundle", description: "Pre-configured dual-monitor desks, docks, and laptops for growing teams.", price: "$1,490" },
      { title: "Smart Studio Audio Setup", description: "Acoustic calibration and microphone/lighting setup for podcast and video rooms.", price: "$420" }
    ]
  },
  {
    owner_first_name: "Amina", owner_last_name: "Patel",
    owner_email: "owner@globalstudy.demo", owner_phone: "+1-416-555-0106",
    business_name: "Global Study Centre", slug: "global-study-centre",
    category_id: 3, subcategory_id: 7,
    short_description: "University admissions counseling, IELTS/SAT prep, and career readiness workshops for international and local students.",
    country: "Canada", city: "Scarborough",
    business_email: "admissions@globalstudy.demo", business_phone: "+1 (416) 555-0176",
    website: "https://globalstudy.example.com",
    linkedin_url: "https://linkedin.com/company/globalstudycentre",
    facebook_url: "https://facebook.com/globalstudycentre",
    cta_btn_text: "Free Consultation", cta_btn_url: "https://globalstudy.example.com/book",
    colors: ["#6d28d9", "#7c3aed", "#ddd6fe"], abbr: "GS",
    services: [
      { title: "University Admissions Mentorship", description: "Complete application strategy, essay editing, and scholarship guidance.", price: "$650 / term" },
      { title: "Intensive IELTS Mastery", description: "8-week small-group classes with weekly mock speaking and writing evaluations.", price: "$390" }
    ]
  },
  {
    owner_first_name: "Oliver", owner_last_name: "Wright",
    owner_email: "owner@brightpath.demo", owner_phone: "+44-20-7946-0107",
    business_name: "BrightPath Coding Academy", slug: "brightpath-academy",
    category_id: 3, subcategory_id: 8,
    short_description: "Hands-on full-stack software engineering, AI automation, and data analytics bootcamps with live mentor reviews.",
    country: "United Kingdom", city: "London",
    business_email: "learn@brightpath.demo", business_phone: "+44 20 7946 0821",
    website: "https://brightpath.example.com",
    linkedin_url: "https://linkedin.com/company/brightpathacademy",
    twitter_url: "https://x.com/brightpathcode",
    cta_btn_text: "Apply Now", cta_btn_url: "https://brightpath.example.com/apply",
    colors: ["#0369a1", "#0ea5e9", "#e0f2fe"], abbr: "BP",
    services: [
      { title: "Full-Stack Web Cohort", description: "12-week project-based JavaScript, Node.js, and SQL career accelerator.", price: "£1,950" },
      { title: "Corporate AI Upskilling", description: "Custom 2-day hands-on workshops tailored for operations and product teams.", price: "£2,400 / team" }
    ]
  },
  {
    owner_first_name: "Dr. Hannah", owner_last_name: "Kim",
    owner_email: "owner@harbourdental.demo", owner_phone: "+1-416-555-0108",
    business_name: "Harbour Dental Studio", slug: "harbour-dental",
    category_id: 4, subcategory_id: 9,
    short_description: "Modern preventive, cosmetic, and digital-scan dentistry with gentle evening and weekend appointments.",
    country: "Canada", city: "Toronto",
    business_email: "smile@harbourdental.demo", business_phone: "+1 (416) 555-0155",
    website: "https://harbourdental.example.com",
    instagram_url: "https://instagram.com/harbourdentalstudio",
    facebook_url: "https://facebook.com/harbourdentalstudio",
    cta_btn_text: "Book Checkup", cta_btn_url: "https://harbourdental.example.com/book",
    colors: ["#0f766e", "#14b8a6", "#ccfbf1"], abbr: "HD",
    services: [
      { title: "New Patient 3D Scan & Cleaning", description: "Comprehensive oral exam, digital X-rays, and gentle ultrasonic hygiene.", price: "$189" },
      { title: "Clear Aligner Consultation", description: "Digital smile preview and custom orthodontic roadmap.", price: "Complimentary" }
    ]
  },
  {
    owner_first_name: "Tariq", owner_last_name: "Mansour",
    owner_email: "owner@vitalcare.demo", owner_phone: "+1-905-555-0109",
    business_name: "VitalCare Family Pharmacy", slug: "vitalcare-pharmacy",
    category_id: 4, subcategory_id: 10,
    short_description: "Community compounding pharmacy offering free same-day prescription delivery, travel vaccines, and wellness screenings.",
    country: "Canada", city: "Mississauga",
    business_email: "care@vitalcare.demo", business_phone: "+1 (905) 555-0129",
    website: "https://vitalcare.example.com",
    facebook_url: "https://facebook.com/vitalcarepharmacy",
    cta_btn_text: "Refill Prescription", cta_btn_url: "https://vitalcare.example.com/refill",
    colors: ["#15803d", "#22c55e", "#dcfce7"], abbr: "VC",
    services: [
      { title: "Same-Day Prescription Delivery", description: "Free temperature-controlled home delivery across Mississauga and Oakville.", price: "Free" },
      { title: "Travel Health & Vaccination Clinic", description: "One-stop destination vaccine consultation with certified pharmacists.", price: "$45" }
    ]
  },
  {
    owner_first_name: "Maya", owner_last_name: "Rivers",
    owner_email: "owner@northstaragency.demo", owner_phone: "+1-212-555-0110",
    business_name: "NorthStar Creative Agency", slug: "northstar-agency",
    category_id: 5, subcategory_id: 11,
    short_description: "Brand strategy, visual identity, and social launch campaigns helping local businesses stand out organically.",
    country: "United States", city: "New York",
    business_email: "hello@northstaragency.demo", business_phone: "+1 (212) 555-0174",
    website: "https://northstaragency.example.com",
    instagram_url: "https://instagram.com/northstarcreative",
    linkedin_url: "https://linkedin.com/company/northstarcreative",
    cta_btn_text: "Start a Project", cta_btn_url: "https://northstaragency.example.com/contact",
    colors: ["#be123c", "#f43f5e", "#ffe4e6"], abbr: "NS",
    services: [
      { title: "Brand Identity Sprint", description: "Logo system, typography, color palette, and social launch kit in 2 weeks.", price: "$2,800" },
      { title: "Monthly Growth Content Retainer", description: "Short-form reels, photography direction, and organic community calendars.", price: "$1,600 / mo" }
    ]
  },
  {
    owner_first_name: "Liam", owner_last_name: "O'Connor",
    owner_email: "owner@craftsmanreno.demo", owner_phone: "+1-613-555-0111",
    business_name: "Craftsman Home Renovations", slug: "craftsman-renovations",
    category_id: 5, subcategory_id: 12,
    short_description: "Licensed kitchen, bath, and commercial retail build-outs known for transparent timelines and zero-surprise estimates.",
    country: "Canada", city: "Ottawa",
    business_email: "quotes@craftsmanreno.demo", business_phone: "+1 (613) 555-0161",
    website: "https://craftsmanreno.example.com",
    instagram_url: "https://instagram.com/craftsmanrenovations",
    facebook_url: "https://facebook.com/craftsmanrenovations",
    cta_btn_text: "Request Estimate", cta_btn_url: "https://craftsmanreno.example.com/quote",
    colors: ["#92400e", "#d97706", "#fef3c7"], abbr: "CR",
    services: [
      { title: "Boutique Retail Build-Out", description: "Custom millwork, lighting, flooring, and permit management for stores and cafes.", price: "From $18,000" },
      { title: "Kitchen Remodel Package", description: "3D layout design, custom cabinetry, quartz countertops, and full installation.", price: "From $22,000" }
    ]
  },
  {
    owner_first_name: "Elif", owner_last_name: "Yilmaz",
    owner_email: "owner@luminaspa.demo", owner_phone: "+90-212-555-0112",
    business_name: "Lumina Botanical Spa", slug: "lumina-botanical-spa",
    category_id: 6, subcategory_id: 14,
    short_description: "Organic Turkish hammam rituals, holistic botanical facials, and restorative aromatherapy massages in Nisantasi.",
    country: "Turkey", city: "Istanbul",
    business_email: "concierge@luminaspa.demo", business_phone: "+90 (212) 555-0182",
    website: "https://luminaspa.example.com",
    instagram_url: "https://instagram.com/luminabotanicalspa",
    cta_btn_text: "Book Ritual", cta_btn_url: "https://luminaspa.example.com/book",
    colors: ["#9d174d", "#ec4899", "#fce7f3"], abbr: "LB",
    services: [
      { title: "Signature Botanical Glow Facial", description: "75-minute organic rosehip, lymphatic sculpting, and hydration therapy.", price: "$110" },
      { title: "Traditional Hammam & Aromatherapy", description: "Full marble hammam exfoliation followed by 60-minute essential oil massage.", price: "$145" }
    ]
  },
  {
    owner_first_name: "Sofia", owner_last_name: "Rossi",
    owner_email: "owner@velvetcrown.demo", owner_phone: "+44-20-7946-0113",
    business_name: "Velvet Crown Hair Studio", slug: "velvet-crown-studio",
    category_id: 6, subcategory_id: 13,
    short_description: "Award-winning balayage, precision cuts, and ammonia-free scalp care treatments in Shoreditch.",
    country: "United Kingdom", city: "London",
    business_email: "bookings@velvetcrown.demo", business_phone: "+44 20 7946 0419",
    website: "https://velvetcrown.example.com",
    instagram_url: "https://instagram.com/velvetcrownstudio",
    tiktok_url: "https://tiktok.com/@velvetcrownhair",
    cta_btn_text: "Book Stylist", cta_btn_url: "https://velvetcrown.example.com/appointments",
    colors: ["#7e22ce", "#a855f7", "#f3e8ff"], abbr: "VC",
    services: [
      { title: "Bespoke Balayage & Gloss", description: "Hand-painted dimensional color with bond-repair mask and blowout.", price: "£185" },
      { title: "Precision Cut & Scalp Spa", description: "Tailored haircut with detoxifying botanical scalp steam ritual.", price: "£85" }
    ]
  },
  {
    owner_first_name: "Daniel", owner_last_name: "Brooks",
    owner_email: "owner@skylinerealty.demo", owner_phone: "+1-416-555-0114",
    business_name: "Skyline Urban Realty", slug: "skyline-urban-realty",
    category_id: 7, subcategory_id: 15,
    short_description: "Commercial retail leasing, boutique office spaces, and residential advisory across the Greater Toronto Area.",
    country: "Canada", city: "Toronto",
    business_email: "brokers@skylinerealty.demo", business_phone: "+1 (416) 555-0118",
    website: "https://skylinerealty.example.com",
    linkedin_url: "https://linkedin.com/company/skylineurbanrealty",
    instagram_url: "https://instagram.com/skylineurbanrealty",
    cta_btn_text: "View Listings", cta_btn_url: "https://skylinerealty.example.com/listings",
    colors: ["#1e3a8a", "#3b82f6", "#dbeafe"], abbr: "SU",
    services: [
      { title: "Retail Storefront Leasing", description: "Foot-traffic analytics, lease negotiation, and prime street-level placements.", price: "Commission-Based" },
      { title: "Commercial Property Valuation", description: "Data-backed market valuation reports for landlords and investors.", price: "$490" }
    ]
  },
  {
    owner_first_name: "Lukas", owner_last_name: "Weber",
    owner_email: "owner@aethercloud.demo", owner_phone: "+49-30-555-0115",
    business_name: "Aether Cloud Labs", slug: "aether-cloud-labs",
    category_id: 8, subcategory_id: 17,
    short_description: "Custom SaaS engineering, cloud infrastructure migrations, and zero-downtime API architecture for scaling businesses.",
    country: "Germany", city: "Berlin",
    business_email: "engineering@aethercloud.demo", business_phone: "+49 30 555 0194",
    website: "https://aethercloud.example.com",
    linkedin_url: "https://linkedin.com/company/aethercloudlabs",
    twitter_url: "https://x.com/aethercloudlabs",
    cta_btn_text: "Schedule Audit", cta_btn_url: "https://aethercloud.example.com/audit",
    colors: ["#312e81", "#4f46e5", "#e0e7ff"], abbr: "AC",
    services: [
      { title: "Cloud Cost & Migration Audit", description: "Cut hosting bills by 50%+ with containerized Railway/R2 modern architecture.", price: "€1,200" },
      { title: "MVP Product Engineering", description: "Production web and mobile backends built in 6 weeks with automated CI/CD.", price: "From €8,500" }
    ]
  },
  {
    owner_first_name: "Chloe", owner_last_name: "Vargas",
    owner_email: "owner@pixelforge.demo", owner_phone: "+1-512-555-0116",
    business_name: "PixelForge Web Studio", slug: "pixelforge-studio",
    category_id: 8, subcategory_id: 18,
    short_description: "High-converting e-commerce storefronts, technical SEO revamps, and interactive product demos for modern brands.",
    country: "United States", city: "Austin",
    business_email: "studio@pixelforge.demo", business_phone: "+1 (512) 555-0148",
    website: "https://pixelforge.example.com",
    instagram_url: "https://instagram.com/pixelforgestudio",
    linkedin_url: "https://linkedin.com/company/pixelforgestudio",
    cta_btn_text: "See Portfolio", cta_btn_url: "https://pixelforge.example.com/work",
    colors: ["#0e7490", "#06b6d4", "#cffafe"], abbr: "PF",
    services: [
      { title: "Conversion Storefront Redesign", description: "Fast mobile-first UX, Core Web Vitals optimization, and clean SEO markup.", price: "$3,200" },
      { title: "Technical SEO & Schema Setup", description: "Structured data, sitemap automation, and Search Console health cleanup.", price: "$850" }
    ]
  },
  {
    owner_first_name: "Marcus", owner_last_name: "Grant",
    owner_email: "owner@ironpulse.demo", owner_phone: "+1-312-555-0117",
    business_name: "IronPulse Athletic Club", slug: "ironpulse-club",
    category_id: 9, subcategory_id: 19,
    short_description: "Strength training studio, small-group HIIT conditioning, and cold-plunge recovery lounge with certified performance coaches.",
    country: "United States", city: "Chicago",
    business_email: "join@ironpulse.demo", business_phone: "+1 (312) 555-0192",
    website: "https://ironpulse.example.com",
    instagram_url: "https://instagram.com/ironpulseclub",
    youtube_url: "https://youtube.com/@ironpulseclub",
    cta_btn_text: "7-Day Free Pass", cta_btn_url: "https://ironpulse.example.com/trial",
    colors: ["#991b1b", "#ef4444", "#fee2e2"], abbr: "IP",
    services: [
      { title: "All-Access Club Membership", description: "Unlimited strength floor, HIIT classes, sauna, and cold-plunge recovery.", price: "$129 / mo" },
      { title: "Corporate Wellness Pack", description: "Discounted memberships and private lunch mobility sessions for local teams.", price: "$89 / member" }
    ]
  },
  {
    owner_first_name: "Emre", owner_last_name: "Demir",
    owner_email: "owner@apexauto.demo", owner_phone: "+1-905-555-0118",
    business_name: "Apex Auto Detailing", slug: "apex-auto-detailing",
    category_id: 10, subcategory_id: 20,
    short_description: "Ceramic paint protection, PPF wraps, interior steam restoration, and commercial fleet care with mobile pickup.",
    country: "Canada", city: "Mississauga",
    business_email: "service@apexauto.demo", business_phone: "+1 (905) 555-0177",
    website: "https://apexauto.example.com",
    instagram_url: "https://instagram.com/apexautodetailing",
    youtube_url: "https://youtube.com/@apexautodetailing",
    cta_btn_text: "Book Detailing", cta_btn_url: "https://apexauto.example.com/book",
    colors: ["#1e293b", "#f59e0b", "#fef3c7"], abbr: "AA",
    services: [
      { title: "5-Year Ceramic Coating", description: "Multi-stage paint correction and hydrophobic ceramic shield.", price: "$899" },
      { title: "Full Interior Steam & Leather Care", description: "Deep sanitization, stain extraction, and matte UV leather conditioning.", price: "$220" }
    ]
  },
  {
    owner_first_name: "Rachel", owner_last_name: "Sterling",
    owner_email: "owner@summittax.demo", owner_phone: "+1-416-555-0119",
    business_name: "Summit Tax & Advisory", slug: "summit-tax-advisory",
    category_id: 11, subcategory_id: 21,
    short_description: "Small business bookkeeping, cross-border corporate tax planning, and startup incorporation advisory.",
    country: "Canada", city: "Toronto",
    business_email: "advisors@summittax.demo", business_phone: "+1 (416) 555-0163",
    website: "https://summittax.example.com",
    linkedin_url: "https://linkedin.com/company/summittaxadvisory",
    cta_btn_text: "Book Tax Review", cta_btn_url: "https://summittax.example.com/book",
    colors: ["#064e3b", "#059669", "#d1fae5"], abbr: "ST",
    services: [
      { title: "Monthly Cloud Bookkeeping", description: "Automated bank reconciliation, HST/GST filings, and monthly P&L dashboards.", price: "$350 / mo" },
      { title: "Cross-Border Tax Structuring", description: "Canada-US corporate structure, payroll, and year-end tax optimization.", price: "$1,400" }
    ]
  },
  {
    owner_first_name: "Deniz", owner_last_name: "Arslan",
    owner_email: "owner@meridianhotel.demo", owner_phone: "+90-212-555-0120",
    business_name: "Meridian Boutique Hotel", slug: "meridian-hotel",
    category_id: 12, subcategory_id: 22,
    short_description: "Design-forward 32-room Bosphorus boutique hotel with rooftop terrace dining, executive meeting suites, and curated city tours.",
    country: "Turkey", city: "Istanbul",
    business_email: "stay@meridianhotel.demo", business_phone: "+90 (212) 555-0199",
    website: "https://meridianhotel.example.com",
    instagram_url: "https://instagram.com/meridianboutiquehotel",
    facebook_url: "https://facebook.com/meridianboutiquehotel",
    cta_btn_text: "Check Availability", cta_btn_url: "https://meridianhotel.example.com/rooms",
    colors: ["#1e40af", "#6366f1", "#e0e7ff"], abbr: "MH",
    services: [
      { title: "Bosphorus Terrace Suite", description: "Panoramic sea-view suite with artisan Turkish breakfast and airport transfer.", price: "$260 / night" },
      { title: "Executive Retreat Package", description: "Private rooftop boardroom, coffee breaks, and group stays for visiting teams.", price: "Custom Quote" }
    ]
  }
];

function makeLogoSvg(abbr, [c1, c2]) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="240" height="240" rx="48" fill="url(#g)"/>
  <circle cx="200" cy="40" r="64" fill="rgba(255,255,255,0.12)"/>
  <circle cx="30" cy="210" r="50" fill="rgba(255,255,255,0.08)"/>
  <text x="120" y="138" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="88" font-weight="800" fill="#ffffff" letter-spacing="-2">${abbr}</text>
</svg>`;
}

function makeCoverSvg(name, city, [c1, c2, c3]) {
  const safeName = name.replace(/&/g, "&amp;");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="420" viewBox="0 0 1200 420">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="60%" stop-color="${c2}"/>
      <stop offset="100%" stop-color="${c3}"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="420" fill="url(#bg)"/>
  <circle cx="1020" cy="70" r="240" fill="rgba(255,255,255,0.12)"/>
  <circle cx="160" cy="370" r="190" fill="rgba(255,255,255,0.09)"/>
  <rect x="64" y="64" width="160" height="36" rx="18" fill="rgba(255,255,255,0.2)"/>
  <text x="144" y="88" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="16" font-weight="700" fill="#ffffff">${city.toUpperCase()}</text>
  <text x="64" y="210" font-family="Georgia,serif" font-size="56" font-weight="700" fill="#ffffff">${safeName}</text>
  <text x="64" y="255" font-family="Arial,Helvetica,sans-serif" font-size="22" fill="rgba(255,255,255,0.88)">Verified Business Page · Diwanet Network</text>
</svg>`;
}

function makePostCardSvg(title, subtitle, [c1, c2]) {
  const t = title.replace(/&/g, "&amp;");
  const s = subtitle.replace(/&/g, "&amp;");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="960" height="540" viewBox="0 0 960 540">
  <defs>
    <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${c1}"/>
      <stop offset="100%" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <rect width="960" height="540" fill="url(#pg)"/>
  <circle cx="840" cy="100" r="190" fill="rgba(255,255,255,0.12)"/>
  <circle cx="120" cy="460" r="150" fill="rgba(255,255,255,0.09)"/>
  <rect x="64" y="130" width="832" height="280" rx="28" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.28)" stroke-width="2"/>
  <text x="480" y="255" text-anchor="middle" font-family="Georgia,serif" font-size="44" font-weight="700" fill="#ffffff">${t}</text>
  <text x="480" y="315" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="24" fill="rgba(255,255,255,0.92)">${s}</text>
</svg>`;
}

async function apiJson(endpoint, opts = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, opts);
  const text = await res.text();
  try {
    return { status: res.status, data: JSON.parse(text) };
  } catch {
    return { status: res.status, data: { success: false, raw: text.slice(0, 200) } };
  }
}

async function uploadSvg(svgString, filename) {
  const form = new FormData();
  const blob = new Blob([svgString], { type: "image/svg+xml" });
  form.append("file", blob, filename);
  const res = await fetch(`${BASE_URL}/api/upload`, { method: "POST", body: form });
  const data = await res.json();
  if (!data.success) throw new Error(`Upload failed for ${filename}: ${data.error}`);
  return data.url;
}

const POST_SCRIPTS = [
  {
    slug: "bosphorus-kitchen",
    content: "Our new Winter Tasting Menu just launched in downtown Toronto! Huge thank you to @tulip-furniture for crafting our stunning new walnut dining tables and @maple-roast-coffee for pairing our dessert course with single-origin espresso.",
    card: ["Winter Tasting Menu", "Now Serving in Downtown Toronto"]
  },
  {
    slug: "tulip-furniture",
    content: "So proud to see our custom solid-oak tables live inside @bosphorus-kitchen! Big shoutout to @craftsman-renovations for the seamless build-out coordination. Book a showroom visit this week to preview our 2027 collection.",
    card: ["Custom Oak Collection", "Handcrafted for Homes & Hospitality"]
  },
  {
    slug: "maple-roast-coffee",
    content: "Fresh Monday roast is out of the drum! Delivering specialty espresso beans across Vancouver and shipping nationwide. Thanks @bosphorus-kitchen and @aether-cloud-labs for fueling your teams with Maple & Roast!",
    card: ["Fresh Small-Batch Roast", "Office & Cafe Subscriptions Open"]
  },
  {
    slug: "northstar-agency",
    content: "We just wrapped a full brand refresh + launch film with @pixelforge-studio for two fast-growing Diwanet businesses! If your company wants organic discovery instead of burning ad budgets, send us a message right here.",
    card: ["Organic Brand Launch", "Strategy + Design + Web"]
  },
  {
    slug: "pixelforge-studio",
    content: "Speed + clean technical SEO wins every time. Just shipped a lightning-fast new storefront alongside @northstar-agency and @voltedge-electronics with 99/100 Core Web Vitals. Drop a comment if you want a free audit!",
    card: ["99/100 Performance", "Modern Storefronts & SEO"]
  },
  {
    slug: "aether-cloud-labs",
    content: "Helped three more startups migrate off pricey legacy clouds onto lean containerized stacks this week—cutting monthly hosting bills by 62%! Great collaborating with @pixelforge-studio and @brightpath-academy.",
    card: ["Zero-Downtime Cloud", "Lean Modern Infrastructure"]
  },
  {
    slug: "harbour-dental",
    content: "Friendly reminder: our evening and Saturday appointments are now open! Thank you @vitalcare-pharmacy for partnering on seamless same-day prescription coordination for our patients in Toronto.",
    card: ["Gentle Digital Dentistry", "Evening & Weekend Hours Open"]
  },
  {
    slug: "vitalcare-pharmacy",
    content: "Same-day temperature-controlled prescription delivery is now completely free across Mississauga & Oakville! Proud to support patients referred by @harbour-dental and local clinics.",
    card: ["Free Same-Day Delivery", "Your Neighborhood Pharmacy"]
  },
  {
    slug: "global-study-centre",
    content: "Spring university admissions workshops start next Tuesday! Excited to co-host our Tech Career Q&A panel with @brightpath-academy and @aether-cloud-labs. Message us to reserve a student seat.",
    card: ["Spring Admissions 2027", "Free Student Strategy Workshop"]
  },
  {
    slug: "brightpath-academy",
    content: "Applications are open for our London & remote Full-Stack Engineering cohort! Loved partnering with @global-study-centre on career mentorship and setting up our student lab monitors with @voltedge-electronics.",
    card: ["Full-Stack & AI Cohort", "Mentor-Led Live Projects"]
  },
  {
    slug: "lumina-botanical-spa",
    content: "New organic rosehip & Turkish hammam winter wellness packages are live in Nisantasi! Guests staying at @meridian-hotel enjoy priority booking and complimentary botanical tea service.",
    card: ["Botanical Hammam Ritual", "Winter Wellness in Istanbul"]
  },
  {
    slug: "meridian-hotel",
    content: "Morning views over the Bosphorus never get old. Planning an executive team retreat or Istanbul getaway? Ask about our joint spa & dining experience with @lumina-botanical-spa!",
    card: ["Bosphorus Terrace Suites", "Executive Retreats & Stays"]
  },
  {
    slug: "velvet-crown-studio",
    content: "Fresh dimensional balayage transformations all week in Shoreditch! Huge thanks to @nordic-loom-boutique for styling our seasonal lookbook shoot and @northstar-agency for the creative direction.",
    card: ["Seasonal Color Lookbook", "Ammonia-Free Scalp Care"]
  },
  {
    slug: "nordic-loom-boutique",
    content: "Our breathable merino & stonewashed linen winter-spring capsule just landed in Montreal. Loved collaborating with @velvet-crown-studio and @tulip-furniture on our pop-up showroom aesthetic!",
    card: ["Merino & Linen Capsule", "Timeless Sustainable Style"]
  },
  {
    slug: "skyline-urban-realty",
    content: "Two turnkey street-level retail storefronts just hit the market in downtown Toronto—ideal for a specialty cafe or boutique clinic. Tagging @maple-roast-coffee and @harbour-dental in case expansion is on the 2027 roadmap!",
    card: ["Prime Toronto Retail", "Turnkey Street-Level Spaces"]
  },
  {
    slug: "craftsman-renovations",
    content: "Just handed over the keys to a 2,400 sq ft boutique retail build-out ahead of schedule! Always a pleasure working alongside @skyline-urban-realty and installing custom millwork with @tulip-furniture.",
    card: ["Commercial Build-Outs", "On Time, Zero Surprises"]
  },
  {
    slug: "voltedge-electronics",
    content: "Unboxing our new quiet creator workstations and studio audio kits in Chicago! Supplied a full 12-desk setup for @ironpulse-club media team and @brightpath-academy labs this month.",
    card: ["Creator & Office Tech", "Same-Day Business Setup"]
  },
  {
    slug: "ironpulse-club",
    content: "Cold plunge + sauna recovery lounge is officially open! Chicago businesses can now book discounted team wellness packs—shoutout to @voltedge-electronics for powering our studio media wall.",
    card: ["Strength + Recovery", "Corporate Wellness Packs"]
  },
  {
    slug: "apex-auto-detailing",
    content: "Just completed a 5-year ceramic coat and full interior steam restoration on a 6-vehicle delivery fleet! Special commercial fleet rates for fellow Diwanet members like @vitalcare-pharmacy and @craftsman-renovations.",
    card: ["5-Year Ceramic Shield", "Personal & Fleet Detailing"]
  },
  {
    slug: "summit-tax-advisory",
    content: "Year-end tax planning tip for growing founders: separate your R&D, equipment, and cross-border SaaS receipts early! Happy to run a free 20-minute review for fellow Diwanet businesses like @aether-cloud-labs and @skyline-urban-realty.",
    card: ["2027 Tax Readiness", "Smart Cross-Border Advisory"]
  }
];

const SHARES = [
  { sharer: "tulip-furniture", targetPostSlug: "bosphorus-kitchen", comment: "Seeing our oak tables filled with happy guests makes all the craftsmanship worth it! Highly recommend @bosphorus-kitchen." },
  { sharer: "maple-roast-coffee", targetPostSlug: "skyline-urban-realty", comment: "Toronto pop-up cafe in 2027? @skyline-urban-realty let's chat this week!" },
  { sharer: "pixelforge-studio", targetPostSlug: "northstar-agency", comment: "Best brand strategy team we've ever partnered with. Excited for our next launch together @northstar-agency!" },
  { sharer: "meridian-hotel", targetPostSlug: "lumina-botanical-spa", comment: "Our hotel guests rave about @lumina-botanical-spa every single week!" },
  { sharer: "brightpath-academy", targetPostSlug: "global-study-centre", comment: "Can't wait to join the Q&A panel next Tuesday with @global-study-centre!" },
  { sharer: "vitalcare-pharmacy", targetPostSlug: "apex-auto-detailing", comment: "Our delivery vans look brand new thanks to @apex-auto-detailing!" },
  { sharer: "aether-cloud-labs", targetPostSlug: "summit-tax-advisory", comment: "Solid advice from @summit-tax-advisory—clean books save so much time during audits." },
  { sharer: "nordic-loom-boutique", targetPostSlug: "velvet-crown-studio", comment: "Obsessed with how the lookbook turned out with @velvet-crown-studio!" }
];

const COMMENTS_BY_POST_SLUG = {
  "bosphorus-kitchen": [
    { author: "tulip-furniture", text: "The warm lighting over the walnut tables looks incredible! Congrats on the winter menu launch @bosphorus-kitchen!" },
    { author: "maple-roast-coffee", text: "So honored to be part of your dessert pairing! Saving a seat for our team next Friday." },
    { author: "summit-tax-advisory", text: "We hosted our client dinner here last week—10/10 hospitality and food!" }
  ],
  "tulip-furniture": [
    { author: "bosphorus-kitchen", text: "Every single guest asks where our dining tables came from. Thank you @tulip-furniture!" },
    { author: "craftsman-renovations", text: "Smoothest commercial install of the year. Ready for the next project together!" },
    { author: "skyline-urban-realty", text: "Recommending your showroom to all our new retail tenants." }
  ],
  "maple-roast-coffee": [
    { author: "aether-cloud-labs", text: "Our engineering team literally runs on your Ethiopia single-origin roast!" },
    { author: "bosphorus-kitchen", text: "Just placed our weekly wholesale restock order—best aroma in the city." }
  ],
  "northstar-agency": [
    { author: "pixelforge-studio", text: "Loved building the web experience on top of your brand system @northstar-agency!" },
    { author: "velvet-crown-studio", text: "Our bookings jumped right after our rebrand with your team!" },
    { author: "nordic-loom-boutique", text: "Sending you a DM about our Spring campaign!" }
  ],
  "pixelforge-studio": [
    { author: "voltedge-electronics", text: "Page load speed doubled overnight—massive difference in checkout conversions!" },
    { author: "aether-cloud-labs", text: "Clean code and rock-solid SEO as always @pixelforge-studio." }
  ],
  "aether-cloud-labs": [
    { author: "summit-tax-advisory", text: "Cutting cloud spend by 62% is a CFO's dream! Great work @aether-cloud-labs." },
    { author: "brightpath-academy", text: "Our students loved your guest architecture talk last month!" }
  ],
  "harbour-dental": [
    { author: "vitalcare-pharmacy", text: "Always happy to coordinate fast delivery for your patients @harbour-dental!" },
    { author: "skyline-urban-realty", text: "Best dental studio downtown—the 3D scanner is so comfortable." }
  ],
  "vitalcare-pharmacy": [
    { author: "harbour-dental", text: "Patients love not having to wait in line after appointments. Thank you!" },
    { author: "apex-auto-detailing", text: "Happy to keep your delivery fleet spotless all winter!" }
  ],
  "global-study-centre": [
    { author: "brightpath-academy", text: "Count us in! Bringing two senior mentors for the student Q&A." },
    { author: "aether-cloud-labs", text: "Excited to share real-world software engineering career paths with your students!" }
  ],
  "brightpath-academy": [
    { author: "voltedge-electronics", text: "Glad the dual-monitor lab stations are running smoothly!" },
    { author: "global-study-centre", text: "Several of our graduates are applying for this cohort!" }
  ],
  "lumina-botanical-spa": [
    { author: "meridian-hotel", text: "Our concierge desk has already booked 4 guest rituals for this weekend!" },
    { author: "velvet-crown-studio", text: "Dreaming of a visit to Istanbul just for that botanical hammam!" }
  ],
  "meridian-hotel": [
    { author: "lumina-botanical-spa", text: "Proud to be your wellness partner in Istanbul @meridian-hotel!" },
    { author: "northstar-agency", text: "Bookmarking this for our Europe leadership offsite!" }
  ],
  "velvet-crown-studio": [
    { author: "nordic-loom-boutique", text: "The color tones matched our winter linen palette like magic!" },
    { author: "northstar-agency", text: "Such a talented crew—loved directing this shoot!" }
  ],
  "nordic-loom-boutique": [
    { author: "tulip-furniture", text: "Your Montreal pop-up space looks like a magazine cover!" },
    { author: "velvet-crown-studio", text: "Already ordered two merino knit pieces for our London studio team." }
  ],
  "skyline-urban-realty": [
    { author: "maple-roast-coffee", text: "Just sent you a private message about the Queen West corner unit!" },
    { author: "craftsman-renovations", text: "Happy to walk the space with any tenant for a fast build-out estimate." }
  ],
  "craftsman-renovations": [
    { author: "tulip-furniture", text: "Always seamless coordinating deliveries with your crew!" },
    { author: "skyline-urban-realty", text: "Our go-to build-out partner in Ontario." }
  ],
  "voltedge-electronics": [
    { author: "ironpulse-club", text: "Our studio sound & display wall has never looked sharper—thanks @voltedge-electronics!" },
    { author: "pixelforge-studio", text: "Those creator desks are unreal." }
  ],
  "ironpulse-club": [
    { author: "voltedge-electronics", text: "Signing up half our Chicago office for the corporate wellness pack!" },
    { author: "harbour-dental", text: "Love seeing strength + recovery combined in one space." }
  ],
  "apex-auto-detailing": [
    { author: "vitalcare-pharmacy", text: "The ceramic coat held up brilliantly through the winter salt!" },
    { author: "craftsman-renovations", text: "Booking our two work vans in for next week!" }
  ],
  "summit-tax-advisory": [
    { author: "aether-cloud-labs", text: "Your cross-border checklist saved us hours with our Berlin/Toronto entities." },
    { author: "bosphorus-kitchen", text: "Best accounting partner a restaurant owner could ask for!" }
  ]
};

async function main() {
  console.log(`\n🚀 Seeding 20 demo businesses & social graph to ${BASE_URL}...\n`);

  // Check health first
  const health = await apiJson("/api/health");
  if (!health.data.success || !health.data.db) {
    throw new Error(`Target server unhealthy: ${JSON.stringify(health)}`);
  }
  console.log("✅ Server & MySQL healthy");

  const accounts = {}; // slug -> { token, business_id, user_id, store }

  // 1. Register or login all 20 businesses, upload logos/covers, update full contact profiles, add services
  for (const store of STORES) {
    let token, business_id, user_id;

    // Try registering first
    const reg = await apiJson("/api/business/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        owner_first_name: store.owner_first_name,
        owner_last_name: store.owner_last_name,
        owner_email: store.owner_email,
        owner_password: DEMO_PASSWORD,
        owner_phone: store.owner_phone,
        business_name: store.business_name,
        slug: store.slug,
        category_id: store.category_id,
        subcategory_id: store.subcategory_id,
        short_description: store.short_description,
        country: store.country,
        city: store.city,
        business_email: store.business_email,
        business_phone: store.business_phone
      })
    });

    if (reg.data.success) {
      token = reg.data.token;
      business_id = reg.data.business_id;
      user_id = reg.data.user_id;
      console.log(`  [+] Registered: ${store.business_name} (@${store.slug})`);
    } else {
      // Already exists -> login
      const login = await apiJson("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: store.owner_email, password: DEMO_PASSWORD })
      });
      if (!login.data.success || !login.data.business) {
        throw new Error(`Failed register & login for ${store.slug}: ${reg.data.error} / ${login.data.error}`);
      }
      token = login.data.token;
      business_id = login.data.business.id;
      user_id = login.data.user.id;
      console.log(`  [=] Logged in existing: ${store.business_name} (@${store.slug})`);
    }

    // Upload crisp custom SVG logo & cover to Railway Volume via /api/upload
    const logoUrl = await uploadSvg(makeLogoSvg(store.abbr, store.colors), `${store.slug}-logo.svg`);
    const coverUrl = await uploadSvg(makeCoverSvg(store.business_name, store.city, store.colors), `${store.slug}-cover.svg`);

    // Update business profile with full contact info, website, social links, CTA, logo & cover
    const upd = await apiJson(`/api/business/${store.slug}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: JSON.stringify({
        business_name: store.business_name,
        short_description: store.short_description,
        business_email: store.business_email,
        business_phone: store.business_phone,
        city: store.city,
        country: store.country,
        logo_url: logoUrl,
        cover_url: coverUrl,
        website: store.website,
        instagram_url: store.instagram_url || null,
        facebook_url: store.facebook_url || null,
        linkedin_url: store.linkedin_url || null,
        twitter_url: store.twitter_url || null,
        youtube_url: store.youtube_url || null,
        tiktok_url: store.tiktok_url || null,
        cta_btn_text: store.cta_btn_text || null,
        cta_btn_url: store.cta_btn_url || null
      })
    });
    if (!upd.data.success) {
      console.warn(`  [!] Profile update warning for ${store.slug}:`, upd.data.error);
    }

    // Add Services & Products if none exist yet
    const existingSvc = await apiJson(`/api/business/${store.slug}/services`);
    if (existingSvc.data.success && existingSvc.data.services.length === 0) {
      for (let i = 0; i < store.services.length; i++) {
        const svc = store.services[i];
        const svcImg = await uploadSvg(
          makePostCardSvg(svc.title, `${store.business_name} · ${svc.price}`, store.colors),
          `${store.slug}-svc-${i + 1}.svg`
        );
        await apiJson(`/api/business/${store.slug}/services`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            title: svc.title,
            description: svc.description,
            price: svc.price,
            image_url: svcImg
          })
        });
      }
    }

    accounts[store.slug] = { token, business_id, user_id, store };
  }

  console.log(`\n✅ All ${STORES.length} stores ready with contacts, logos, covers & services!\n`);

  // 2. Cross-business Follows (each store follows 6 other stores -> lively follower counts)
  let followCount = 0;
  const slugs = STORES.map(s => s.slug);
  for (let i = 0; i < slugs.length; i++) {
    const followerSlug = slugs[i];
    const follower = accounts[followerSlug];
    for (let offset of [1, 2, 3, 5, 8, 11]) {
      const targetSlug = slugs[(i + offset) % slugs.length];
      if (targetSlug === followerSlug) continue;
      // Check if already following
      const check = await apiJson(`/api/business/${targetSlug}`, {
        headers: { Authorization: `Bearer ${follower.token}` }
      });
      if (check.data.success && !check.data.business.is_following) {
        const res = await apiJson(`/api/business/${targetSlug}/follow`, {
          method: "POST",
          headers: { Authorization: `Bearer ${follower.token}` }
        });
        if (res.data.success && res.data.following) followCount++;
      }
    }
  }
  console.log(`✅ Created ${followCount} cross-business follows`);

  // 3. Publish 20 rich posts with @mentions & visual cards
  const postBySlug = {}; // slug -> postId
  let newPosts = 0;
  for (const ps of POST_SCRIPTS) {
    const acc = accounts[ps.slug];
    const existing = await apiJson(`/api/business/${ps.slug}/posts`);
    if (existing.data.success && existing.data.posts.length > 0) {
      postBySlug[ps.slug] = existing.data.posts[0].id;
      continue;
    }
    const imgUrl = await uploadSvg(
      makePostCardSvg(ps.card[0], ps.card[1], acc.store.colors),
      `${ps.slug}-post.svg`
    );
    const created = await apiJson("/api/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${acc.token}` },
      body: JSON.stringify({ content: ps.content, image_url: imgUrl })
    });
    if (created.data.success && created.data.post) {
      postBySlug[ps.slug] = created.data.post.id;
      newPosts++;
    } else {
      console.warn(`  [!] Post failed for ${ps.slug}:`, created.data.error);
    }
  }
  console.log(`✅ Published ${newPosts} new posts with @mentions & uploaded graphics`);

  // 4. Cross-business Shares (reshares)
  let shareCount = 0;
  for (const sh of SHARES) {
    const postId = postBySlug[sh.targetPostSlug];
    if (!postId) continue;
    const acc = accounts[sh.sharer];
    const res = await apiJson(`/api/posts/${postId}/share`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${acc.token}` },
      body: JSON.stringify({ content: sh.comment })
    });
    if (res.data.success) shareCount++;
  }
  console.log(`✅ Created ${shareCount} cross-business post shares`);

  // 5. Cross-business Likes on posts (5–8 likes per post)
  let likeCount = 0;
  for (let i = 0; i < slugs.length; i++) {
    const postSlug = slugs[i];
    const postId = postBySlug[postSlug];
    if (!postId) continue;
    const likerOffsets = [1, 2, 4, 6, 9, 13, 16];
    for (const off of likerOffsets) {
      const likerSlug = slugs[(i + off) % slugs.length];
      if (likerSlug === postSlug) continue;
      const res = await apiJson(`/api/posts/${postId}/like`, {
        method: "POST",
        headers: { Authorization: `Bearer ${accounts[likerSlug].token}` }
      });
      if (res.data.success && res.data.liked) likeCount++;
    }
  }
  console.log(`✅ Added ${likeCount} cross-business post likes`);

  // 6. Comments & Comment Likes across all 20 posts
  let commentCount = 0;
  let commentLikeCount = 0;
  for (const [postSlug, comments] of Object.entries(COMMENTS_BY_POST_SLUG)) {
    const postId = postBySlug[postSlug];
    if (!postId) continue;
    for (const c of comments) {
      const commenter = accounts[c.author];
      const res = await apiJson(`/api/posts/${postId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${commenter.token}` },
        body: JSON.stringify({ content: c.text })
      });
      if (res.data.success && res.data.comment) {
        commentCount++;
        const commentId = res.data.comment.id;
        // Post owner + one neighbor business like the comment
        const ownerAcc = accounts[postSlug];
        const l1 = await apiJson(`/api/posts/${postId}/comments/${commentId}/like`, {
          method: "POST",
          headers: { Authorization: `Bearer ${ownerAcc.token}` }
        });
        if (l1.data.success && l1.data.liked) commentLikeCount++;

        const neighborIdx = (slugs.indexOf(postSlug) + 3) % slugs.length;
        const neighborAcc = accounts[slugs[neighborIdx]];
        if (neighborAcc && neighborAcc.store.slug !== c.author) {
          const l2 = await apiJson(`/api/posts/${postId}/comments/${commentId}/like`, {
            method: "POST",
            headers: { Authorization: `Bearer ${neighborAcc.token}` }
          });
          if (l2.data.success && l2.data.liked) commentLikeCount++;
        }
      }
    }
  }
  console.log(`✅ Added ${commentCount} cross-business comments and ${commentLikeCount} comment likes`);

  // 7. Private Messages between businesses (especially involving bosphorus-kitchen so demo login shows active inbox)
  const DM_PAIRS = [
    ["tulip-furniture", "bosphorus-kitchen", "Hi Kerem! Just checking in—how are the new walnut dining tables holding up during weekend dinner service?"],
    ["bosphorus-kitchen", "tulip-furniture", "They look amazing, Selin! Guests ask about them every night. We might order 4 more two-tops for our patio expansion."],
    ["maple-roast-coffee", "bosphorus-kitchen", "Your next 25kg espresso roast ships tomorrow morning! Let us know if you'd like to sample our new decaf blend too."],
    ["northstar-agency", "bosphorus-kitchen", "Loved your winter menu post! Would love to shoot a 30-second chef feature reel for your page next month."],
    ["maple-roast-coffee", "skyline-urban-realty", "Hi Daniel! Saw your post about the turnkey downtown Toronto storefronts—can we schedule a walkthrough this Thursday?"],
    ["skyline-urban-realty", "maple-roast-coffee", "Thursday at 2 PM works great, Claire! Sending over the floor plan and foot-traffic report shortly."],
    ["voltedge-electronics", "ironpulse-club", "Hey Marcus, glad the studio display wall is live! Let us know how many corporate wellness passes we can reserve for our Chicago team."]
  ];

  let msgCount = 0;
  for (const [fromSlug, toSlug, text] of DM_PAIRS) {
    const fromAcc = accounts[fromSlug];
    const toAcc = accounts[toSlug];
    const res = await apiJson(`/api/messages/chat/business/${toAcc.business_id}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${fromAcc.token}` },
      body: JSON.stringify({ message: text })
    });
    if (res.data.success) msgCount++;
  }
  console.log(`✅ Sent ${msgCount} private business-to-business messages (with notifications)`);

  console.log("\n🎉 LIVE SEEDING COMPLETE!");
  console.log(`   Demo login to test Inbox/Notifications/Editing:`);
  console.log(`   Email:    owner@bosphoruskitchen.demo`);
  console.log(`   Password: ${DEMO_PASSWORD}\n`);
}

main().catch(err => {
  console.error("❌ Seeding failed:", err);
  process.exit(1);
});
