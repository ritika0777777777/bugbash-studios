export const STUDIO_INFO = {
  companyName: 'BUGBASH STUDIOS LLP',
  shortName: 'BUGBASH',
  department: 'DIGITAL SERVICES',
  email: 'Bugbashstudio@gmail.com',
  whatsappDisplay: '+91 93379 12931',
  whatsappNumber: '919337912931',
  whatsappLink: 'https://wa.me/919337912931',
  instagramHandle: '@BUGBASH.STUDIOS',
  instagramUrl: 'https://instagram.com/BUGBASH.STUDIOS',
  location: 'India · Serving Global Enterprise & Luxury Brands',
  responseSla: 'Under 4 Business Hours',
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const defaultMsg =
    'Hello BUGBASH STUDIOS LLP, I would like to discuss a digital project with your team.';
  const text = encodeURIComponent(customMessage || defaultMsg);
  return `${STUDIO_INFO.whatsappLink}?text=${text}`;
}

export const NAV_ITEMS = [
  { label: 'Home', path: '/' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
] as const;

export const STUDIO_METRICS = [
  {
    value: '99.98%',
    label: 'Production Uptime',
    detail: 'Resilient cloud-native architecture',
  },
  {
    value: '40+',
    label: 'Digital Flagships',
    detail: 'Web, 3D WebGL & enterprise systems',
  },
  {
    value: '< 4 hrs',
    label: 'Executive Response',
    detail: 'Direct CTO & lead architect access',
  },
  {
    value: '100%',
    label: 'Bespoke Craft',
    detail: 'Zero stock templates or shortcuts',
  },
] as const;
