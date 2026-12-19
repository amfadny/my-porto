// Single source of truth untuk seluruh konten website.
// Semua teks telah disunting agar lebih profesional, konsisten, dan "hireable".
// Tidak ada angka prestasi yang ditambahkan tanpa sumber dari CV asli.
export const profile = {
  name: 'Atika Maulida Fandy',
  initials: 'AMF',
  role: 'Procurement & Operations Professional',
  location: 'Jakarta, Indonesia',
  email: 'atikamf65@gmail.com',
  phone: '+62 838-7842-2031',
  phoneHref: 'tel:+6283878422031',
  linkedin: 'https://www.linkedin.com/in/atikamaulida/',
  linkedinLabel: 'linkedin.com/in/atikamaulida',
  cvPdf: '/CV_Atika_Maulida_Fandy_en.pdf',
  // Isi setelah deploy agar tag canonical aktif. Kosong = tidak ditambahkan.
  siteUrl: '',
  availability: 'Open to procurement & supply-chain roles',
  availabilityShort: 'Open to roles',
  summary:
    'Procurement and operations professional with 7+ years of experience spanning end-to-end procurement, export documentation, production planning, and vessel-leasing operations. Skilled in ERP systems, advanced Microsoft Excel, supplier negotiation, and cross-functional coordination. Experienced in managing documentation from PR through goods receipt.',

  // Tulisan About sengaja berbeda dari summary di Hero (tidak duplikat).
  aboutParagraphs: [
    "My career has grown from production administration into export coordination and, most recently, end-to-end procurement. Across each role I've been the person who keeps records straight, handovers clean, and deadlines visible.",
    'I work across warehouse, finance and operations teams, with a focus on structured processes and clear documentation. I prefer solving problems early — before they turn into delays.',
  ],

  stats: [
    { value: '7+', label: 'Years of experience' },
    { value: '4', label: 'Roles across operations' },
    { value: '12', label: 'Document types handled' },
  ],

  facts: [
    { icon: 'briefcase', label: 'Latest role', value: 'Purchasing Staff, Primaco' },
    { icon: 'layers', label: 'Industry exposure', value: 'Manufacturing · Export · Maritime' },
    { icon: 'graduation', label: 'Education', value: 'B.Eng, Industrial Engineering' },
    { icon: 'calendar', label: 'Career span', value: 'Jul 2018 — Aug 2026' },
  ],

  experience: [
    {
      company: 'Primaco Group',
      role: 'Purchasing Staff (Procurement & Administration)',
      period: 'Jun 2025 — Aug 2026',
      location: 'Jakarta, Indonesia',
      tags: ['Procurement', 'ERP', 'Supplier Negotiation'],
      bullets: [
        'Manage end-to-end procurement for goods and services, from Purchase Request (PR) and Purchase Order (PO) issuance through goods receipt.',
        'Source, evaluate, and negotiate with suppliers to secure competitive pricing, quality, and delivery terms.',
        'Record and monitor purchasing activities in the ERP system to keep purchase records accurate and traceable.',
        'Prepare and organize purchasing documents, including PRs, POs, invoices, delivery notes, and purchase reports.',
        'Coordinate with warehouse, finance, and requesting departments on delivery schedules and vendor payment processes.',
      ],
    },
    {
      company: 'PT. Indowa Teknik Mandiri',
      role: 'Operational Administrator',
      period: 'Jun 2024 — Jun 2025',
      location: 'Jakarta, Indonesia',
      tags: ['Operations', 'Leasing', 'Documentation'],
      bullets: [
        'Managed documentation and records for tugboat and barge leasing operations.',
        'Prepared and processed lease contracts and supporting documents.',
        'Coordinated vessel scheduling and maintenance activities with operational teams.',
        'Prepared billing documents and tax invoices, and tracked vessel movements to keep records current.',
        'Managed inventory, procured office supplies, and sourced vendors for shipowners.',
        'Prepared reports and analyzed data related to leasing activities.',
      ],
    },
    {
      company: 'PT. Dhanush Export International',
      role: 'Export Administration',
      period: 'Jan 2024 — Jun 2024',
      location: 'Jakarta, Indonesia',
      tags: ['Export', 'Logistics', 'Vendor Coordination'],
      bullets: [
        'Sourced and developed new products by evaluating new and existing suppliers based on client requests.',
        'Issued purchase orders to vendors and maintained updated vendor quotations for accurate costing.',
        'Followed up with vendors on production progress to protect delivery timelines.',
        'Coordinated with the warehouse team on product arrivals and prepared inspection report documents.',
        'Prepared invoices and packing lists for goods selected for packing and export.',
        'Managed complete export documentation — commercial invoices, packing lists, certificates of origin, and export licenses — and coordinated shipping with logistics for timely delivery.',
      ],
    },
    {
      company: 'PT. Impian Kitacipta Karya',
      role: 'Production Administration Staff',
      period: 'Jul 2018 — Jan 2023',
      location: 'Jakarta, Indonesia',
      tags: ['Production Planning', 'Inventory', 'Reporting'],
      bullets: [
        'Planned production schedules based on customer demand, production capacity, and raw material availability, and analyzed data to identify trends affecting planning.',
        'Monitored and controlled inventory of raw materials, finished goods, and auxiliary materials to prevent shortages and overstock.',
        'Coordinated across production, purchasing, and distribution to maintain smooth material flow and data consistency.',
        'Generated periodic production and inventory reports for management, with recommendations for efficiency improvements.',
        'Estimated raw material requirements, executed material purchasing, and created sales orders (SO), delivery orders (DO), quotations, and cutting lists.',
        'Supported product quality monitoring, logistics coordination, and resolution of production issues through cross-department communication.',
      ],
    },
  ],

  competencies: [
    'End-to-End Procurement (PR → PO)',
    'Supplier Sourcing & Negotiation',
    'Inventory Control',
    'Export Documentation',
    'Production Planning',
    'Contract & Billing Administration',
    'ERP Systems',
    'Cross-functional Coordination',
  ],

  // Bukti konkret berupa dokumen yang memang disebutkan di CV — bukan proyek rekaan.
  deliverables: [
    'Purchase Requests (PR)',
    'Purchase Orders (PO)',
    'Vendor Quotations',
    'Commercial Invoices',
    'Packing Lists',
    'Certificates of Origin',
    'Export Licenses',
    'Lease Contracts',
    'Tax Invoices',
    'Delivery Orders (DO)',
    'Inventory Reports',
    'Production Schedules',
  ],

  tools: [
    {
      level: 'Advanced',
      note: 'Used daily',
      items: [
        'ERP Systems',
        'Opera PMS',
        'Accurate',
        'Microsoft Excel',
        'Microsoft Word',
        'Microsoft PowerPoint',
        'Microsoft Outlook',
        'Microsoft Visio',
      ],
    },
    {
      level: 'Intermediate',
      note: 'Confident user',
      items: ['SolidWorks', 'Canva'],
    },
    {
      level: 'Working knowledge',
      note: '',
      items: ['AutoCAD', 'Zahir Accounting', 'Microsoft Access'],
    },
  ],

  education: {
    school: 'Universitas Muhammadiyah Jakarta (UMJ)',
    degree: 'Bachelor of Engineering',
    major: 'Industrial Engineering',
    period: 'August 2024',
    location: 'Jakarta, Indonesia',
  },
}

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]
