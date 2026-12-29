export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  timeline: string;
  startingAt: string;
  iconName: 'layers' | 'compass' | 'box' | 'cpu' | 'shoppingBag' | 'shield';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'flagship-web',
    code: '01',
    title: 'Bespoke Web & Platform Engineering',
    subtitle: 'Architectural Frontend & Full-Stack Flagships',
    description:
      'Custom-engineered web platforms built from the ground up with React, Next.js, and TypeScript—crafted for instantaneous speed, editorial poise, and enterprise resilience.',
    deliverables: [
      'Custom Design System & Token Architecture',
      'Sub-second Edge-Optimized React / TypeScript Build',
      'Technical SEO, Schema & Core Web Vitals Tuning',
      'Headless CMS & Admin Workflow Integration',
    ],
    timeline: '3 – 6 Weeks',
    startingAt: '₹85,000',
    iconName: 'layers',
  },
  {
    id: 'luxury-uiux',
    code: '02',
    title: 'Luxury Brand & UI/UX Architecture',
    subtitle: 'Art-Directed Digital Identity Systems',
    description:
      'High-contrast editorial interfaces, spatial typography hierarchies, and refined micro-interaction languages tailored for discerning luxury, fintech, and technology houses.',
    deliverables: [
      'Interactive Figma Prototype & Component Library',
      'Editorial Typography & Motion Specification',
      'Conversion-Focused User Journey Mapping',
      'Cross-Device Responsive Governance',
    ],
    timeline: '2 – 4 Weeks',
    startingAt: '₹65,000',
    iconName: 'compass',
  },
  {
    id: 'interactive-3d',
    code: '03',
    title: 'Interactive 3D & WebGL Experiences',
    subtitle: 'Three.js & React Three Fiber Centerpieces',
    description:
      'Museum-grade 3D product showcases, kinetic metallic sculptures, shader-driven atmospheres, and scroll-choreographed WebGL worlds engineered for 60fps across devices.',
    deliverables: [
      'Custom Three.js / R3F Scene & Physically Based Materials',
      'Interactive Camera Choreography & Mouse Parallax',
      'GPU-Budgeted Particle & Reflection Pipelines',
      'Graceful Reduced-Motion & Mobile Fallbacks',
    ],
    timeline: '3 – 5 Weeks',
    startingAt: '₹1,20,000',
    iconName: 'box',
  },
  {
    id: 'fullstack-saas',
    code: '04',
    title: 'Full-Stack SaaS & Enterprise Systems',
    subtitle: 'Scalable APIs, Dashboards & Automation',
    description:
      'Mission-critical SaaS platforms, client portals, and real-time operational consoles designed with clean domain modeling, role-based security, and zero-downtime deployment pipelines.',
    deliverables: [
      'REST / GraphQL API & Database Schema Architecture',
      'Authentication, RBAC & Audit Logging',
      'Real-Time Telemetry & Executive Dashboards',
      'CI/CD Pipelines & Automated Test Suites',
    ],
    timeline: '6 – 12 Weeks',
    startingAt: '₹2,40,000',
    iconName: 'cpu',
  },
  {
    id: 'luxury-commerce',
    code: '05',
    title: 'High-Conversion E-Commerce Flagships',
    subtitle: 'Bespoke Storefronts & Payment Orchestration',
    description:
      'Editorial digital boutiques combining tactile product storytelling, seamless Razorpay/Stripe checkout orchestration, and custom inventory workflows.',
    deliverables: [
      'Custom Storefront UX & Editorial Product Galleries',
      'Razorpay / Stripe / UPI Checkout Integration',
      'Order Lifecycle & WhatsApp Concierge Notifications',
      'Analytics, Attribution & Retention Automation',
    ],
    timeline: '4 – 8 Weeks',
    startingAt: '₹1,50,000',
    iconName: 'shoppingBag',
  },
  {
    id: 'retainer-advisory',
    code: '06',
    title: 'Dedicated Retainer & CTO Advisory',
    subtitle: 'Continuous Evolution & Technical Stewardship',
    description:
      'Ongoing senior engineering capacity, architecture audits, performance governance, and priority feature delivery under direct leadership of BUGBASH STUDIOS LLP.',
    deliverables: [
      'Dedicated Monthly Engineering & Design Hours',
      'Security Patching, Uptime & Latency Monitoring',
      'Quarterly Architecture & Conversion Audits',
      'Priority WhatsApp & Executive Slack Channel',
    ],
    timeline: 'Monthly Engagement',
    startingAt: '₹55,000 / mo',
    iconName: 'shield',
  },
];

export const ENGINEERING_PROCESS = [
  {
    step: '01',
    title: 'Executive Discovery',
    summary:
      'We dissect your brand positioning, technical constraints, revenue objectives, and target audience before a single pixel or line of code is committed.',
  },
  {
    step: '02',
    title: 'System & Visual Architecture',
    summary:
      'We establish the spatial grid, typography scale, 3D lighting mood, and backend data contracts so aesthetics and engineering evolve in lockstep.',
  },
  {
    step: '03',
    title: 'Precision Engineering',
    summary:
      'Clean TypeScript modules, GPU-conscious WebGL shaders, accessible interactions, and rigorous cross-viewport QA on real mobile and desktop hardware.',
  },
  {
    step: '04',
    title: 'Launch & Stewardship',
    summary:
      'Edge deployment, Core Web Vitals verification, analytics instrumentation, and continuous post-launch refinement with direct studio accountability.',
  },
] as const;
