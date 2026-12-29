import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Box,
  Check,
  Compass,
  Cpu,
  Layers,
  MessageCircle,
  Shield,
  ShoppingBag,
} from 'lucide-react';
import { AmbientFieldScene } from '../components/three/AmbientFieldScene';
import { PageShell, Reveal, SectionEyebrow } from '../components/common/MotionPrimitives';
import { ENGINEERING_PROCESS, SERVICES, ServiceItem } from '../data/services';
import { buildWhatsAppUrl } from '../data/studio';

const ICON_MAP = {
  layers: Layers,
  compass: Compass,
  box: Box,
  cpu: Cpu,
  shoppingBag: ShoppingBag,
  shield: Shield,
} as const;

function ServiceLuxuryCard({ service }: { service: ServiceItem }) {
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });
  const Icon = ICON_MAP[service.iconName];

  return (
    <div
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setSpotlight({ x, y, active: true });
      }}
      onMouseLeave={() => setSpotlight((prev) => ({ ...prev, active: false }))}
      className="gold-border-card group relative flex h-full flex-col justify-between overflow-hidden rounded-sm bg-[#191919] p-8"
    >
      {/* Subtle interactive cursor hover lighting */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          opacity: spotlight.active ? 1 : 0,
          background: `radial-gradient(380px circle at ${spotlight.x}% ${spotlight.y}%, rgba(214, 180, 106, 0.12), transparent 65%)`,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <span className="font-manrope text-xs font-semibold tracking-[0.28em] text-[#D6B46A]">
            {service.code}
          </span>
          <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.28)] bg-[#111111] text-[#D6B46A] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#D6B46A]">
            <Icon className="h-5 w-5" />
          </div>
        </div>

        <p className="mt-7 font-manrope text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A88A4A]">
          {service.subtitle}
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F0E6]">
          {service.title}
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-[#A6A6A6]">
          {service.description}
        </p>

        <ul className="mt-7 space-y-2.5 border-t border-[rgba(214,180,106,0.14)] pt-6">
          {service.deliverables.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-xs text-[#D8D8D8]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6B46A]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-8 border-t border-[rgba(214,180,106,0.16)] pt-6">
        <div className="flex items-center justify-between text-xs">
          <div>
            <p className="font-manrope uppercase tracking-[0.18em] text-[#A6A6A6]">
              Timeline
            </p>
            <p className="mt-0.5 font-medium text-[#F5F0E6]">{service.timeline}</p>
          </div>
          <div className="text-right">
            <p className="font-manrope uppercase tracking-[0.18em] text-[#A6A6A6]">
              Starting At
            </p>
            <p className="mt-0.5 font-display text-base font-semibold text-[#D6B46A]">
              {service.startingAt}
            </p>
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <Link
            to={`/contact?service=${encodeURIComponent(service.title)}`}
            className="btn-champagne flex flex-1 items-center justify-center gap-2 rounded-sm py-3 text-[11px]"
          >
            <span>Commission Service</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={buildWhatsAppUrl(
              `Hello BUGBASH STUDIOS LLP, I would like to discuss "${service.title}".`
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Discuss ${service.title} on WhatsApp`}
            className="btn-obsidian-gold flex h-[40px] w-[44px] items-center justify-center rounded-sm"
          >
            <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function ServicesPage() {
  return (
    <PageShell>
      {/* Editorial Hero Header */}
      <section className="relative overflow-hidden border-b border-[rgba(214,180,106,0.18)] pt-36 pb-20 lg:pt-44 lg:pb-24">
        <AmbientFieldScene />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionEyebrow index="SERVICES" label="Digital Services Practice" />
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.06] text-[#F5F0E6] sm:text-6xl">
              Precision Digital Craft Across Six Core Disciplines.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A6A6A6] sm:text-lg">
              Every engagement is led directly by senior architects and UI directors—combining
              editorial elegance, Three.js spatial engineering, and resilient full-stack delivery.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Six Service Cards */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <Reveal key={service.id} delay={(idx % 3) * 0.08}>
                <ServiceLuxuryCard service={service} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Four-Stage Engineering Methodology */}
      <section className="border-t border-[rgba(214,180,106,0.18)] bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionEyebrow index="METHODOLOGY" label="How We Deliver" />
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-[#F5F0E6] sm:text-4xl">
              An institutional four-stage execution framework.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ENGINEERING_PROCESS.map((stage, idx) => (
              <Reveal key={stage.step} delay={idx * 0.08}>
                <div className="luxury-panel h-full rounded-sm p-7">
                  <span className="font-display text-2xl font-semibold text-[#D6B46A]">
                    {stage.step}
                  </span>
                  <h3 className="mt-5 font-display text-lg font-medium text-[#F5F0E6]">
                    {stage.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">
                    {stage.summary}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </PageShell>
  );
}
