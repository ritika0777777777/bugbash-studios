export type ProjectCategory =
  | 'All'
  | 'Platforms'
  | '3D & WebGL'
  | 'Brand & UI'
  | 'E-Commerce'
  | 'Enterprise';

export interface ProjectCaseStudy {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  tagline: string;
  summary: string;
  challenge: string;
  solution: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  accentType: 'gold-vault' | 'kinetic-sphere' | 'monolith-grid' | 'horology-atelier' | 'neural-console' | 'sovereign-portal';
  featured: boolean;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  '3D & WebGL',
  'Platforms',
  'Brand & UI',
  'E-Commerce',
  'Enterprise',
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'aurelia-horology',
    slug: 'aurelia-horology',
    title: 'Aurelia Geneve — Bespoke Horology Showcase',
    client: 'Aurelia Private Timepieces',
    category: '3D & WebGL',
    year: '2026',
    tagline: 'Interactive 3D tourbillon flagship & private collector concierge',
    summary:
      'An obsidian-and-champagne digital flagship allowing collectors to inspect brushed metallic watch calibers in real-time WebGL and book private viewings.',
    challenge:
      'Translate the tactile weight of Swiss mechanical watchmaking onto mobile and desktop browsers without heavy video payloads.',
    solution:
      'Engineered a physically based Three.js scene with custom anisotropic gold reflections, scroll-locked camera transitions, and instant WhatsApp collector dispatch.',
    metrics: [
      { label: 'Engagement Time', value: '4m 42s' },
      { label: 'Collector Inquiries', value: '+215%' },
      { label: 'Lighthouse Perf', value: '98 / 100' },
    ],
    stack: ['React', 'TypeScript', 'Three.js', 'R3F', 'Framer Motion'],
    accentType: 'horology-atelier',
    featured: true,
  },
  {
    id: 'obsidian-capital',
    slug: 'obsidian-capital',
    title: 'Vanguard Meridian — Wealth & Asset Terminal',
    client: 'Meridian Private Wealth',
    category: 'Enterprise',
    year: '2026',
    tagline: 'Institutional portfolio telemetry & encrypted LP portal',
    summary:
      'A high-trust private equity client portal uniting multi-asset analytics, quarterly capital statements, and executive document vaults in an austere dark interface.',
    challenge:
      'Replace fragmented legacy spreadsheets with a serene, institutional-grade dashboard engineered for high-net-worth partners.',
    solution:
      'Architected a role-secured TypeScript frontend with real-time portfolio allocation charts, audit trails, and sub-100ms filtered reporting.',
    metrics: [
      { label: 'Reporting Speed', value: '14x Faster' },
      { label: 'Partner Adoption', value: '99.2%' },
      { label: 'Availability', value: '99.99%' },
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    accentType: 'gold-vault',
    featured: true,
  },
  {
    id: 'kinetix-ai',
    slug: 'kinetix-ai',
    title: 'Helios Compute — Spatial AI Infrastructure',
    client: 'Helios Neural Systems',
    category: 'Platforms',
    year: '2026',
    tagline: 'Next-gen GPU cloud launch platform with live latency topology',
    summary:
      'A futuristic developer & enterprise launch platform showcasing distributed inference clusters through a restrained, champagne-lit orbital 3D topology.',
    challenge:
      'Stand apart from generic neon-purple AI templates with an authoritative, international hardware-brand aesthetic.',
    solution:
      'Designed an editorial Space Grotesk system paired with a GPU-light WebGL constellation and interactive cluster pricing calculator.',
    metrics: [
      { label: 'Enterprise Demos', value: '3.4x Lift' },
      { label: 'First Contentful Paint', value: '0.7s' },
      { label: 'Global Edge Nodes', value: '28 Regions' },
    ],
    stack: ['React', 'Three.js', 'TypeScript', 'Vite', 'Edge CDN'],
    accentType: 'kinetic-sphere',
    featured: true,
  },
  {
    id: 'atelier-noire',
    slug: 'atelier-noire',
    title: 'Maison Vespera — Haute Couture Flagship',
    client: 'Maison Vespera Paris / Mumbai',
    category: 'E-Commerce',
    year: '2025',
    tagline: 'Editorial commerce boutique with bespoke sizing concierge',
    summary:
      'A quiet-luxury digital boutique featuring cinematic lookbook transitions, multi-currency INR/EUR checkout, and direct stylist WhatsApp routing.',
    challenge:
      'Eliminate visual clutter common to e-commerce grids while maximizing average order value for made-to-order pieces.',
    solution:
      'Built an asymmetric gallery layout with subtle gold hairline framing, seamless Razorpay/Stripe checkout, and private fitting appointment booking.',
    metrics: [
      { label: 'Avg. Order Value', value: '+44%' },
      { label: 'Checkout Completion', value: '82%' },
      { label: 'Mobile Share', value: '74%' },
    ],
    stack: ['React', 'TypeScript', 'Razorpay', 'Framer Motion', 'Headless CMS'],
    accentType: 'monolith-grid',
    featured: false,
  },
  {
    id: 'kronos-mobility',
    slug: 'kronos-mobility',
    title: 'Sovereign Aviation — Private Charter Experience',
    client: 'Sovereign Jet Group',
    category: 'Brand & UI',
    year: '2025',
    tagline: 'Bespoke route configurator & digital brand transformation',
    summary:
      'Complete digital re-architecture for an executive aviation broker, featuring instant aircraft range comparison and 24/7 concierge dispatch.',
    challenge:
      'Unify three regional booking portals into one unmistakable, high-converting luxury experience.',
    solution:
      'Crafted a unified design system in Obsidian Black and Champagne Gold with an instant multi-leg flight brief generator.',
    metrics: [
      { label: 'Charter Leads', value: '+168%' },
      { label: 'Booking Turnaround', value: '12 mins' },
      { label: 'CSAT Score', value: '4.96 / 5' },
    ],
    stack: ['React', 'TypeScript', 'Map Telemetry', 'WhatsApp API'],
    accentType: 'sovereign-portal',
    featured: false,
  },
  {
    id: 'aether-os',
    slug: 'aether-os',
    title: 'Aether Ops — Real-Time Command Console',
    client: 'Aether Logistics LLP',
    category: 'Enterprise',
    year: '2025',
    tagline: 'Multi-hub dispatch intelligence & predictive SLA monitoring',
    summary:
      'An executive control room web application uniting live fleet telemetry, exception escalation, and automated client reporting.',
    challenge:
      'Surface thousands of live operational signals cleanly without fatiguing dispatch operators during 12-hour shifts.',
    solution:
      'Engineered an ultra-legible dark graphite interface with disciplined warm ivory typography and champagne-gold critical alerts.',
    metrics: [
      { label: 'SLA Adherence', value: '99.4%' },
      { label: 'Triage Speed', value: '2.8x' },
      { label: 'Active Operators', value: '1,400+' },
    ],
    stack: ['React', 'TypeScript', 'WebSockets', 'Node.js', 'Redis'],
    accentType: 'neural-console',
    featured: false,
  },
];
