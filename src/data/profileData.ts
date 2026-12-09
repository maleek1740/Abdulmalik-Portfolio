export interface ProjectItem {
  id: string;
  title: string;
  category: 'shopify' | 'web';
  categoryLabel: string;
  timeframe: string;
  role: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  stack: string[];
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface DesignWorkItem {
  id: string;
  title: string;
  discipline: string;
  client: string;
  description: string;
  image: string;
  imageAlt: string;
  surfaceBg: string;
  fitMode: 'cover' | 'contain';
  wide?: boolean;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location?: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const PROFILE = {
  name: 'Abdulmalik Kolawole',
  phone: '+234 913 856 6665',
  email: 'maleek7030@gmail.com',
  location: 'Lekki, Lagos, Nigeria',
  availability: 'Available Immediately · Remote Worldwide (GMT+1)',
  targetRoles: [
    'Remote Shopify Developer',
    'E-Commerce Web Developer',
    'Shopify Technical Specialist',
  ],
  headline: 'I build and manage Shopify stores, websites, and smooth store operations.',
  summary:
    '5+ years of hands-on experience in sales, retail operations, and Shopify store management. I set up and run online stores, keep physical and digital inventory accurate, build websites and web tools, and use AI workflows to reduce mistakes—while building Shop Link, an e-commerce startup. Also available for graphic design and brand visuals. B.Sc. in Computer Science (2019).',
  education: {
    degree: 'B.Sc. Computer Science',
    institution: 'Adeleke University',
    year: '2019',
  },
  retailPhoto: '/assets/aistudio/WhatsApp_Image_2026-10-26_at_3.35.39_PM__1__a60b0378.jpeg',
  portraitPhoto: '/assets/aistudio/DSC09924_1_0f52ee2f.JPG',
  portfolioNote: 'Live portfolio & project walkthroughs available via this site and on request.',
};

export const KPI_HIGHLIGHTS = [
  {
    value: '5+ Years',
    label: 'Sales, Retail & Operations',
  },
  {
    value: 'B.Sc. 2019',
    label: 'Computer Science, Adeleke Univ.',
  },
  {
    value: 'Shopify + SKU',
    label: 'Storefronts, Sync & Visuals',
  },
  {
    value: 'Immediate',
    label: 'Remote Availability · Lagos (GMT+1)',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shop-link',
    title: 'Shop Link — E-Commerce Technology Startup',
    category: 'web',
    categoryLabel: 'Product & E-Commerce System',
    timeframe: 'Ongoing · Founder & Builder',
    role: 'Founder & Full-Stack Builder',
    summary:
      'Building an e-commerce technology startup designed to streamline online storefronts, product discovery, and merchant workflows.',
    challenge:
      'Independent merchants and growing retail brands often struggle with fragmented catalog links, manual stock tracking, and disconnected customer checkout paths.',
    solution:
      'Designing and engineering a unified web-based commerce system connecting structured product catalogs, storefront links, and operational workflows with AI-assisted tooling.',
    deliverables: [
      'Product architecture & frontend/backend web system development',
      'Merchant catalog & SKU workflow design',
      'AI-assisted operational automation & error reduction',
    ],
    stack: ['Web Development', 'E-Commerce Architecture', 'SKU Workflows', 'AI Automation'],
    image: '/src/assets/images/project_shoplink_platform_1796826212987.jpg',
    imageAlt: 'Shop Link e-commerce platform displayed on smartphone and tablet over cool travertine surface',
    featured: true,
  },
  {
    id: 'fog-originals-shopify',
    title: 'FOG Originals — Shopify & Inventory Reconciliation System',
    category: 'shopify',
    categoryLabel: 'Shopify & Operations',
    timeframe: '2025 – 2026',
    role: 'Inventory / Shopify Manager',
    summary:
      'Structured daily intake, SKU verification, and Shopify backend synchronization across warehouse, physical retail, and online storefront.',
    challenge:
      'Fashion retail stock moved simultaneously across warehouse intake, walk-in store sales, and online Shopify orders—creating risk of overselling and catalog mismatches.',
    solution:
      'Built structured inventory intake and reconciliation workflows keeping physical stock logs aligned with the Shopify admin before products go live.',
    deliverables: [
      'Daily inventory intake & physical-to-Shopify backend reconciliation',
      'Pre-launch sales availability verification protocol',
      'Structured SKU taxonomy & variant inventory control',
    ],
    stack: ['Shopify Admin', 'SKU Management', 'Inventory Reconciliation', 'Retail Operations'],
    image: '/src/assets/images/project_fog_inventory_1796826211093.jpg',
    imageAlt: 'Organized fashion retail stockroom with labeled SKU cartons and garment racks',
  },
  {
    id: 'practical-web-systems',
    title: 'Practical Website & Web-App Systems',
    category: 'web',
    categoryLabel: 'Web Development',
    timeframe: 'Practical Development Work',
    role: 'Web Developer',
    summary:
      'Hands-on websites and web-based operational systems engineered using modern frontend/backend fundamentals and AI-assisted workflows.',
    challenge:
      'Operational teams waste hours on repetitive manual entry and disconnected spreadsheets when tailored web interfaces can enforce structure from the start.',
    solution:
      'Built clean, responsive websites and web-based utilities focused on fast data entry, accurate validation, and clear user journeys.',
    deliverables: [
      'Responsive websites & custom web interfaces',
      'Frontend and backend web development fundamentals',
      'AI-assisted workflow prototyping & process optimization',
    ],
    stack: ['HTML / CSS / JS', 'Frontend & Backend Fundamentals', 'Process Optimization', 'AI Tools'],
    image: '/src/assets/images/project_web_systems_1796826215350.jpg',
    imageAlt: 'Overhead developer workspace with web dashboard wireframe and workflow diagram notebook',
  },
  {
    id: 'commercial-ops-playbook',
    title: 'Multi-Channel Sales & Stock Operations Playbook',
    category: 'shopify',
    categoryLabel: 'Commercial & Inventory Ops',
    timeframe: '2021 – 2025',
    role: 'Sales Manager & Operations Supervisor',
    summary:
      'End-to-end stock ordering, B2B distributor account management, cash controls, and team training across retail and hospitality.',
    challenge:
      'High-volume B2B accounts and fast-paced floor service require disciplined stock forecasting, team accountability, and tight cash/inventory reconciliation.',
    solution:
      'Standardized stock ordering cadences, staff onboarding checklists, and distributor account tracking to drive revenue and preserve margins.',
    deliverables: [
      'Supermarket, distributor, and corporate B2B account growth',
      'Team leadership, scheduling, and service standard training',
      'Stock ordering, cash handling, and operational reconciliation',
    ],
    stack: ['Account Management', 'Stock Ordering', 'Team Leadership', 'Digital Marketing'],
  },
];

export const GRAPHIC_DESIGNS: DesignWorkItem[] = [
  {
    id: 'fog-originals-banner',
    title: 'FOG Originals — Multi-Brand Storefront Banner',
    discipline: 'E-Commerce & Retail Branding',
    client: 'FOG Originals',
    description:
      'Custom retail banner collage uniting the FOG Originals mark with curated luxury and streetwear brand curation for storefront and digital promotion.',
    image: '/assets/aistudio/Untitled_Design_21c6dfb2.png',
    imageAlt: 'FOG Originals multi-brand streetwear collage banner',
    surfaceBg: 'bg-white',
    fitMode: 'contain',
    wide: true,
  },
  {
    id: 'grandeza-asake-tour',
    title: 'Grandeza Luxé — World Tour Poster (The O2, London)',
    discipline: 'Event Poster & Key Visual',
    client: 'Grandeza Luxé',
    description:
      'High-impact monochrome concert event poster featuring layered condensed display typography, spotlight portrait masking, and gold event details.',
    image: '/assets/aistudio/WhatsApp_Image_2026-10-26_at_3.35.39_PM_8468033e.jpeg',
    imageAlt: 'Grandeza Luxé Asake In God We Trust World Tour poster at The O2 London',
    surfaceBg: 'bg-black',
    fitMode: 'cover',
  },
  {
    id: 'grandeza-afterparty',
    title: 'Grandeza Luxé — Carbone Private Dinner Flyer',
    discipline: 'Event Poster & Promotional Design',
    client: 'Grandeza Luxé',
    description:
      'High-contrast luxury event invitation poster blending editorial display typography, warm gold accents, and venue photography.',
    image: '/assets/aistudio/WhatsApp_Image_2026-10-26_at_3.35.37_PM_0a33521a.jpeg',
    imageAlt: 'Grandeza Luxé After Party Private Dinner at Carbone promotional flyer',
    surfaceBg: 'bg-slate-950',
    fitMode: 'cover',
  },
  {
    id: 'leek-ep-cover',
    title: 'Leek — "Love\'s Gonna Get You Killed" EP Cover',
    discipline: 'Editorial Cover Art & Typography',
    client: 'Music Release Visual',
    description:
      'Distressed monochrome collage artwork pairing halftone portrait treatment, bold grotesk type, and red hand-drawn highlights.',
    image: '/assets/aistudio/20e610e8-c230-4c8d-99cc-2d4ed04e96c7_828438d5.JPG',
    imageAlt: 'Monochrome grunge EP cover art for Leek',
    surfaceBg: 'bg-stone-900',
    fitMode: 'cover',
  },
  {
    id: 'rukkys-kitchen',
    title: "Rukky's Kitchen — Culinary Brand Identity",
    discipline: 'Logo & Brand Mark',
    client: "Rukky's Kitchen",
    description:
      'Warm espresso-toned wordmark and cutlery emblem crafted for hospitality packaging, menus, and digital storefront branding.',
    image: '/assets/aistudio/Rukky_s_8a4dec77.png',
    imageAlt: "Rukky's Kitchen brown script logo with fork and spoon emblem",
    surfaceBg: 'bg-white',
    fitMode: 'contain',
  },
  {
    id: 'ropheana-logo',
    title: 'Ropheana — Script Signature Identity',
    discipline: 'Logo & Wordmark Design',
    client: 'Ropheana',
    description:
      'Clean white-on-black calligraphic monogram and star motif built for apparel tags, social headers, and boutique packaging.',
    image: '/assets/aistudio/opheana_6b551a8f.png',
    imageAlt: 'Ropheana white script logo on black background',
    surfaceBg: 'bg-black',
    fitMode: 'contain',
  },
  {
    id: 'sarata-lahi',
    title: 'Sarata Lahi — Interlocking SL Monogram',
    discipline: 'Luxury Monogram Identity',
    client: 'Sarata Lahi',
    description:
      'Metallic silver interlocking serif monogram designed for fashion and lifestyle brand stationery and product labeling.',
    image: '/assets/aistudio/WhatsApp_Image_2026-10-26_at_3.35.38_PM__1__31caadaf.jpeg',
    imageAlt: 'Sarata Lahi silver interlocking SL monogram logo',
    surfaceBg: 'bg-white',
    fitMode: 'contain',
  },
  {
    id: 'urban-transit-mark',
    title: 'Street Grid & Route Emblem',
    discipline: 'Geometric Brand Illustration',
    client: 'Concept Identity',
    description:
      'Minimalist line-art silhouette fusing urban street-grid geometry and location pins into an instantly recognizable transit icon.',
    image: '/assets/aistudio/WhatsApp_Image_2026-10-26_at_3.35.39_PM__2__911db83a.jpeg',
    imageAlt: 'Minimalist geometric street map emblem with location pins on dark background',
    surfaceBg: 'bg-[#222222]',
    fitMode: 'contain',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'fog-originals',
    role: 'Inventory / Shopify Manager',
    company: 'FOG Originals',
    period: '2025 – 2026',
    highlights: [
      'Run daily inventory intake, stock verification and reconciliation for fashion retail.',
      'Built structured inventory workflows to reduce discrepancies between warehouse, store and online.',
      'Keep physical records and Shopify backend aligned.',
      'Coordinate sales verification of availability before products go live.',
    ],
  },
  {
    id: 'asap-lounge',
    role: 'Supervisor',
    company: 'ASAP Lounge Lagos',
    location: 'Lagos',
    period: '2024 – 2025',
    highlights: [
      'Led bartender and server team.',
      'Trained staff and maintained service standards.',
      'Managed stock ordering and inventory.',
      'Oversaw operations, cash handling, staff scheduling and customer service.',
    ],
  },
  {
    id: 'prince-kay',
    role: 'Sales Manager',
    company: 'Prince Kay Enterprises',
    location: 'Ibadan',
    period: '2021 – 2023',
    highlights: [
      'Developed sales and marketing to grow revenue and reach markets.',
      'Managed supermarket, distributor and corporate accounts.',
      'Led sales team, targets and business development.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'shopify-ecom',
    title: 'Shopify & E-Commerce',
    description: 'Storefront operations, catalog hygiene, and multi-location inventory accuracy.',
    items: [
      'Shopify store administration',
      'Product catalogue and SKU management',
      'Inventory control and reconciliation',
      'E-commerce operations',
    ],
  },
  {
    id: 'web-ai',
    title: 'Web Systems & AI Workflows',
    description: 'Computer Science foundations applied to modern web systems and automation.',
    items: [
      'Website development',
      'Frontend and backend web development fundamentals',
      'Workflow and process optimization',
      'AI tools and automation',
    ],
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design & Branding',
    description: 'Visual identity systems, retail storefront banners, and promotional design.',
    items: [
      'Logo & brand identity design',
      'Storefront banners & campaign graphics',
      'Event flyers & editorial cover art',
      'Visual layout & typography',
    ],
  },
  {
    id: 'sales-leadership',
    title: 'Commercial & Leadership',
    description: 'Revenue-focused account execution and cross-functional team supervision.',
    items: [
      'Sales and account management',
      'Team leadership',
      'Digital marketing',
    ],
  },
];

export const ALL_SKILLS: string[] = SKILL_GROUPS.flatMap((g) => g.items);

export function formatPlainTextCv(): string {
  const lines: string[] = [
    PROFILE.name.toUpperCase(),
    PROFILE.targetRoles.join(' | '),
    `${PROFILE.location} · ${PROFILE.phone} · ${PROFILE.email}`,
    'Portfolio / Website links available on request',
    '',
    'PROFESSIONAL SUMMARY',
    PROFILE.summary,
    '',
    'SKILLS',
    ALL_SKILLS.join(' • '),
    '',
    'PROFESSIONAL EXPERIENCE',
  ];

  EXPERIENCES.forEach((exp) => {
    lines.push(`${exp.role} — ${exp.company}${exp.location ? `, ${exp.location}` : ''} (${exp.period})`);
    exp.highlights.forEach((item) => {
      lines.push(`• ${item}`);
    });
    lines.push('');
  });

  lines.push('PROJECTS');
  lines.push('Shop Link — E-Commerce Technology Startup');
  lines.push('• Building Shop Link, an e-commerce technology startup streamlining merchant storefronts and workflows.');
  lines.push('Practical Website / Web-App Development Work');
  lines.push('• Built websites and web-based systems through practical development work.');
  lines.push('');
  lines.push('EDUCATION');
  lines.push(`${PROFILE.education.degree}, ${PROFILE.education.institution}, ${PROFILE.education.year}`);

  return lines.join('\n');
}
