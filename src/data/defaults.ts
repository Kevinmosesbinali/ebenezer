import { GalleryItem, NewsArticle, ProjectItem, ServiceItem, SiteSettings } from '../types/cms';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  businessName: 'Ebenezer Investments',
  headline: 'Building Opportunities. Empowering Enterprise. Creating Impact.',
  heroIntro:
    'Ebenezer Investments is a Lilongwe-based enterprise delivering corporate branding, screen printing, embroidery, vocational skills development, entrepreneurship training, and dependable product supply across Malawi.',
  heroImageUrl: '/src/assets/images/hero_ebenezer_lilongwe_1796380667131.jpg',
  overviewTitle: 'Practical Enterprise & Skills Solutions in Malawi',
  overviewSummary:
    'Operating from Area 6 in Lilongwe under the leadership of Executive Director Jane Mfune, Ebenezer Investments connects commercial production capabilities—screen printing, precision embroidery, and product procurement—with structured entrepreneurship and vocational skills development.',
  impactHeadline: 'Strengthening Local Capacity & Community Enterprise',
  impactSummary:
    'Every engagement combines reliable commercial execution with measurable skills transfer, supporting emerging entrepreneurs, youth sports initiatives, and institutional supply requirements in Malawi.',
  aboutIntro:
    'Ebenezer Investments is a multi-disciplinary Malawian enterprise with offices reported in Area 6, Lilongwe. We combine garment branding and product supply services with practical entrepreneurship, business support, and vocational skills development.',
  vision:
    'To be a trusted partner in Malawi for enterprise development, practical skills advancement, and dependable corporate branding and supply services.',
  mission:
    'To deliver high-standard screen printing, embroidery, procurement, and business support services while equipping individuals and organisations with practical entrepreneurial and vocational capabilities.',
  values: [
    'Integrity & Accountability',
    'Craftsmanship & Quality Delivery',
    'Practical Enterprise Empowerment',
    'Community & Youth Development',
    'Client-Focused Reliability',
  ],
  historySummary:
    'Rooted in Lilongwe, Ebenezer Investments has developed an integrated operating model linking commercial textile branding and procurement with community-focused vocational training, entrepreneurship mentoring, and sports-related skills development.',
  directorName: 'Jane Mfune',
  directorTitle: 'Executive Director',
  directorNote:
    'Jane Mfune serves as Executive Director of Ebenezer Investments, guiding strategic operations, enterprise development programmes, and client service delivery in Lilongwe, Malawi.',
  officeAddress: 'Area 6, Lilongwe, Malawi (Verify exact plot/street address in Admin Dashboard)',
  contactEmail: 'info@ebenezerinvestmentsmw.com',
  contactPhone: '+265 000 000 000',
  whatsappNumber: '+265000000000',
  facebookUrl: '',
  linkedinUrl: '',
  instagramUrl: '',
  mapLat: -13.9722,
  mapLng: 33.7655,
  mapZoom: 15,
  mapLabel: 'Ebenezer Investments — Area 6, Lilongwe',
};

export const DEFAULT_SERVICES: ServiceItem[] = [
  {
    id: 'screen-printing',
    title: 'Screen Printing',
    slug: 'screen-printing',
    category: 'Branding & Production',
    description:
      'High-durability commercial screen printing for corporate apparel, event merchandise, institutional uniforms, sports kits, and promotional textiles tailored to exact brand specifications.',
    benefits: [
      'Crisp multi-colour registration on cotton, blends, and canvas',
      'Consistent batch quality for small and bulk institutional orders',
      'Durable inks suited for frequent commercial and athletic laundering',
      'End-to-end artwork preparation and print proof review',
    ],
    imageUrl: '/src/assets/images/service_screen_printing_1796380667586.jpg',
    featured: true,
    sortOrder: 1,
  },
  {
    id: 'embroidery-services',
    title: 'Embroidery Services',
    slug: 'embroidery-services',
    category: 'Branding & Production',
    description:
      'Precision computerized embroidery for corporate workwear, executive shirts, school crests, hospitality uniforms, caps, and team apparel using colourfast threads.',
    benefits: [
      'Clean stitch density for logos, emblems, and personalised names',
      'Colourfast threads resistant to fading and heavy wear',
      'Professional finish on polo shirts, jackets, caps, and badges',
      'Consistent alignment across multi-size staff uniform runs',
    ],
    imageUrl: '/src/assets/images/service_embroidery_studio_1796380668849.jpg',
    featured: true,
    sortOrder: 2,
  },
  {
    id: 'skills-development-vocational-training',
    title: 'Skills Development and Vocational Training',
    slug: 'skills-development-vocational-training',
    category: 'Training & Capacity',
    description:
      'Hands-on vocational training programmes equipping youth and adults with practical technical and workplace-ready competencies, including garment production, branding techniques, and sports-linked life skills.',
    benefits: [
      'Practical workshop instruction grounded in real production standards',
      'Structured curricula adaptable for community and youth cohorts',
      'Integration of teamwork, discipline, and technical craft',
      'Pathways connecting technical skills to income-generating enterprise',
    ],
    imageUrl: '/src/assets/images/service_skills_training_1796380668926.jpg',
    featured: true,
    sortOrder: 3,
  },
  {
    id: 'entrepreneurship-development',
    title: 'Entrepreneurship Development',
    slug: 'entrepreneurship-development',
    category: 'Advisory & Enterprise',
    description:
      'Targeted entrepreneurship training and enterprise mentoring designed to help emerging founders, cooperative groups, and small businesses build viable, well-managed ventures in Malawi.',
    benefits: [
      'Practical training in business planning, pricing, and cashflow discipline',
      'Customer discovery and local market readiness coaching',
      'Operational workflows tailored to Malawian SME realities',
      'Ongoing advisory follow-through for early-stage enterprises',
    ],
    imageUrl: '/src/assets/images/service_skills_training_1796380668926.jpg',
    featured: true,
    sortOrder: 4,
  },
  {
    id: 'business-support-services',
    title: 'Business Support Services',
    slug: 'business-support-services',
    category: 'Advisory & Enterprise',
    description:
      'Operational and administrative support solutions helping growing organisations streamline documentation, supplier coordination, branding rollout, and daily business execution.',
    benefits: [
      'Structured operational support for growing Malawian enterprises',
      'Coordinated corporate identity and staff outfitting packages',
      'Responsive communication from our Area 6, Lilongwe office',
      'Scalable support engagements tailored to project scope',
    ],
    imageUrl: '/src/assets/images/hero_ebenezer_lilongwe_1796380667131.jpg',
    featured: false,
    sortOrder: 5,
  },
  {
    id: 'product-supply-procurement',
    title: 'Product Supply and Procurement',
    slug: 'product-supply-procurement',
    category: 'Supply & Logistics',
    description:
      'Dependable sourcing and supply of corporate consumables, branded merchandise, protective wear, stationery, training kits, and general products for businesses and institutions.',
    benefits: [
      'Consolidated sourcing for branded and unbranded institutional items',
      'Quality inspection prior to dispatch across Lilongwe and beyond',
      'Transparent quotation and delivery scheduling',
      'Seamless pairing with our in-house screen printing and embroidery',
    ],
    imageUrl: '/src/assets/images/service_procurement_supply_1796380669049.jpg',
    featured: true,
    sortOrder: 6,
  },
];

export const DEFAULT_PROJECTS: ProjectItem[] = [
  {
    id: 'youth-sports-skills-initiative',
    title: 'Sports-Related Skills & Youth Enterprise Clinic',
    category: 'Sports & Youth Skills',
    description:
      'A structured community initiative combining organised youth sports sessions with practical life-skills coaching, discipline, teamwork, and foundational entrepreneurship awareness in Lilongwe.',
    projectDate: '2026',
    outcomes:
      'Delivered coordinated sports training sessions alongside peer workshops introducing young participants to goal-setting, team leadership, and community enterprise.',
    location: 'Lilongwe, Malawi',
    imageUrl: '/src/assets/images/project_sports_youth_1796380670261.jpg',
    featured: true,
  },
  {
    id: 'lilongwe-entrepreneurship-cohort',
    title: 'Practical Entrepreneurship & Business Readiness Workshops',
    category: 'Entrepreneurship Training',
    description:
      'Hands-on business development workshops supporting aspiring entrepreneurs and micro-enterprises with practical tools for bookkeeping, product costing, and customer service.',
    projectDate: '2026',
    outcomes:
      'Equipped participating business owners with actionable operational plans, pricing sheets, and structured follow-up guidance.',
    location: 'Area 6, Lilongwe, Malawi',
    imageUrl: '/src/assets/images/service_skills_training_1796380668926.jpg',
    featured: true,
  },
  {
    id: 'corporate-apparel-branding-rollout',
    title: 'Institutional Workwear Screen Printing & Embroidery Rollout',
    category: 'Corporate Branding',
    description:
      'Integrated apparel sourcing, computerized crest embroidery, and screen printing delivery for corporate teams and community sports squads.',
    projectDate: '2026',
    outcomes:
      'Produced colour-matched uniforms and branded kits ready for immediate team deployment.',
    location: 'Lilongwe, Malawi',
    imageUrl: '/src/assets/images/service_embroidery_studio_1796380668849.jpg',
    featured: true,
  },
];

export const DEFAULT_GALLERY: GalleryItem[] = [
  {
    id: 'gal-screen-printing',
    title: 'Silkscreen Production Press',
    category: 'Screen Printing',
    caption: 'Precision multi-colour ink application for corporate apparel and tote bags.',
    imageUrl: '/src/assets/images/service_screen_printing_1796380667586.jpg',
  },
  {
    id: 'gal-embroidery',
    title: 'Multi-Head Crest Embroidery',
    category: 'Embroidery',
    caption: 'High-density metallic gold and navy thread embroidery on workwear jackets.',
    imageUrl: '/src/assets/images/service_embroidery_studio_1796380668849.jpg',
  },
  {
    id: 'gal-training',
    title: 'Entrepreneurship & Strategy Workshop',
    category: 'Training Activities',
    caption: 'Facilitated business strategy and vocational planning session in Lilongwe.',
    imageUrl: '/src/assets/images/service_skills_training_1796380668926.jpg',
  },
  {
    id: 'gal-operations',
    title: 'Procurement & Inventory Dispatch',
    category: 'Business Operations',
    caption: 'Organised quality inspection and supply staging for client deliveries.',
    imageUrl: '/src/assets/images/service_procurement_supply_1796380669049.jpg',
  },
  {
    id: 'gal-sports-event',
    title: 'Community Sports Skills Session',
    category: 'Projects & Events',
    caption: 'Youth sports-related skills development clinic wearing branded training kits.',
    imageUrl: '/src/assets/images/project_sports_youth_1796380670261.jpg',
  },
  {
    id: 'gal-headquarters',
    title: 'Lilongwe Enterprise Hub',
    category: 'Business Operations',
    caption: 'Corporate meeting and coordination environment representing our Lilongwe operations.',
    imageUrl: '/src/assets/images/hero_ebenezer_lilongwe_1796380667131.jpg',
  },
];

export const DEFAULT_NEWS: NewsArticle[] = [
  {
    id: 'corporate-portal-launch',
    title: 'Ebenezer Investments Launches Digital Client & Training Portal',
    category: 'Company Announcement',
    summary:
      'Clients and partners across Malawi can now explore our screen printing, embroidery, procurement, and training services online and submit direct service enquiries.',
    content:
      'Ebenezer Investments has introduced its new corporate website to make it easier for organisations, schools, sports clubs, and emerging entrepreneurs in Lilongwe and across Malawi to request quotations, explore training initiatives, and connect directly with our Area 6 office team.',
    publishedDate: '2026-12-01',
    imageUrl: '/src/assets/images/hero_ebenezer_lilongwe_1796380667131.jpg',
    published: true,
  },
  {
    id: 'sports-skills-entrepreneurship-update',
    title: 'Integrating Sports Skills with Youth Entrepreneurship',
    category: 'Community Activity',
    summary:
      'How structured sports activities complement vocational discipline and practical business readiness for young participants in Lilongwe.',
    content:
      'Our community outreach programmes pair organised sports skills sessions with introductory entrepreneurship and teamwork modules. Through consistent mentorship and practical exercises, participants build confidence, collaboration habits, and foundational business awareness.',
    publishedDate: '2026-11-18',
    imageUrl: '/src/assets/images/project_sports_youth_1796380670261.jpg',
    published: true,
  },
  {
    id: 'custom-workwear-embroidery-capacity',
    title: 'Bulk Corporate Uniforms: Combining Screen Printing & Embroidery',
    category: 'Business Update',
    summary:
      'Guidance for Malawian businesses and institutions selecting between screen printing and computerized embroidery for staff uniforms and event kits.',
    content:
      'Choosing the right branding method ensures durability and cost-effectiveness. Screen printing delivers bold, vibrant results for larger graphic placements and event T-shirts, while computerized embroidery provides an executive, long-wearing crest finish on polo shirts, jackets, and caps.',
    publishedDate: '2026-11-05',
    imageUrl: '/src/assets/images/service_embroidery_studio_1796380668849.jpg',
    published: true,
  },
];
