export interface PricingTier {
  id: string;
  name: string;
  badge: string;
  priceInr: string;
  billingNote: string;
  description: string;
  delivery: string;
  highlighted?: boolean;
  features: string[];
  idealFor: string;
}

export interface ScopeAddOn {
  id: string;
  label: string;
  priceInr: number;
  note: string;
}

export const PROJECT_TIERS: PricingTier[] = [
  {
    id: 'foundation',
    name: 'Foundation Atelier',
    badge: 'Essential Luxury',
    priceInr: '₹85,000',
    billingNote: 'Starting investment · One-time project',
    description:
      'For ambitious founders and boutique brands seeking an authoritative, custom-crafted multi-page digital presence.',
    delivery: '2 – 3 Weeks',
    features: [
      'Up to 5 custom-designed responsive pages',
      'Obsidian & bespoke design token system',
      'Smooth Framer Motion page & scroll choreography',
      'WhatsApp concierge & validated inquiry form',
      'Technical SEO, metadata & analytics setup',
      '30 days post-launch stabilization support',
    ],
    idealFor: 'Boutique studios, advisory firms & high-trust launches',
  },
  {
    id: 'sovereign',
    name: 'Atelier Sovereign',
    badge: 'Flagship Signature',
    priceInr: '₹2,25,000',
    billingNote: 'Starting investment · Most commissioned',
    description:
      'Our signature full-stack & 3D WebGL digital flagship engineered to position your company as the category leader.',
    delivery: '4 – 7 Weeks',
    highlighted: true,
    features: [
      'Everything in Foundation Atelier, elevated',
      'Custom Three.js / React Three Fiber 3D centerpiece',
      'Interactive portfolio/catalog filtering & CMS integration',
      'Custom backend APIs, lead routing & CRM/WhatsApp hooks',
      'Sub-second performance & mobile GPU optimization',
      'Dedicated CTO architecture review & 60-day priority SLA',
    ],
    idealFor: 'Luxury brands, venture-backed tech & growth enterprises',
  },
  {
    id: 'enterprise',
    name: 'Enterprise Bespoke',
    badge: 'Custom Architecture',
    priceInr: '₹4,80,000+',
    billingNote: 'Tailored scope · Milestone billing',
    description:
      'End-to-end engineering for complex SaaS platforms, multi-sided portals, e-commerce ecosystems, and custom integrations.',
    delivery: '8 – 14 Weeks',
    features: [
      'Dedicated senior architect, UI director & full-stack pod',
      'Bespoke SaaS dashboards, RBAC auth & payment gateways',
      'Multi-scene 3D product configurators or spatial UI',
      'Automated CI/CD, security hardening & load testing',
      'Executive documentation & internal team handover',
      '90-day hypercare & optional ongoing SLA retainer',
    ],
    idealFor: 'Enterprise digital transformation & funded product teams',
  },
];

export const RETAINER_TIERS: PricingTier[] = [
  {
    id: 'retainer-advisory',
    name: 'Studio Advisory',
    badge: 'Technical Oversight',
    priceInr: '₹55,000',
    billingNote: 'Per month · Cancel with 30 days notice',
    description:
      'Continuous performance governance, UI refinements, security updates, and senior technical guidance.',
    delivery: '20 Hrs / Month',
    features: [
      'Uptime, Core Web Vitals & dependency maintenance',
      'Monthly UI/UX enhancements & landing page sprints',
      'Direct WhatsApp & email CTO escalation channel',
      'Quarterly conversion & architecture audit report',
    ],
    idealFor: 'Live platforms requiring dependable executive care',
  },
  {
    id: 'retainer-growth',
    name: 'Growth Engineering Pod',
    badge: 'Most Popular Retainer',
    priceInr: '₹1,35,000',
    billingNote: 'Per month · Dedicated sprint cadence',
    description:
      'Embedded senior design and full-stack velocity to ship new features, campaigns, and integrations every week.',
    delivery: '60 Hrs / Month',
    highlighted: true,
    features: [
      'Weekly design + full-stack engineering deliverables',
      'New interactive 3D modules & campaign microsites',
      'API integrations, analytics & checkout optimization',
      '4-hour business response SLA & bi-weekly strategy calls',
    ],
    idealFor: 'Scaling digital products & active luxury brands',
  },
  {
    id: 'retainer-dedicated',
    name: 'Sovereign Studio Squad',
    badge: 'Full Product Ownership',
    priceInr: '₹2,90,000',
    billingNote: 'Per month · Priority capacity',
    description:
      'A complete cross-functional BUGBASH STUDIOS LLP product unit acting as your internal digital engineering department.',
    delivery: '140+ Hrs / Month',
    features: [
      'Dedicated UI/UX director, Three.js & full-stack engineers',
      'Continuous roadmap execution & release management',
      'Custom internal tools, automation & AI workflows',
      'Priority incident response & executive roadmap steering',
    ],
    idealFor: 'Enterprises & founders without an in-house engineering org',
  },
];

export const SCOPE_ADDONS: ScopeAddOn[] = [
  {
    id: 'custom-3d',
    label: 'Bespoke Three.js / WebGL 3D Hero Sculpture',
    priceInr: 45000,
    note: 'Custom metallic shaders, mouse parallax & particle lighting',
  },
  {
    id: 'cms-console',
    label: 'Headless CMS & Editorial Publishing Console',
    priceInr: 35000,
    note: 'Manage projects, case studies & pricing without code',
  },
  {
    id: 'payment-gateway',
    label: 'Razorpay / Stripe Payment & Booking Flow',
    priceInr: 30000,
    note: 'Secure checkout, invoices & automated WhatsApp receipts',
  },
  {
    id: 'brand-motion',
    label: 'Complete Brand Identity & Motion Guidelines',
    priceInr: 40000,
    note: 'Monogram, typography spec, color system & UI kit',
  },
];
