import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Box,
  Compass,
  Layers,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LuxuryHeroScene } from '../components/three/LuxuryHeroScene';
import {
  LUXURY_EASE,
  PageShell,
  ParallaxLayer,
  Reveal,
  SectionEyebrow,
} from '../components/common/MotionPrimitives';
import { ProjectVisualPreview } from '../components/common/ProjectVisualPreview';
import { STUDIO_INFO, STUDIO_METRICS, buildWhatsAppUrl } from '../data/studio';
import { PROJECTS } from '../data/projects';

const PILLARS = [
  {
    code: '01',
    icon: Layers,
    title: 'Bespoke Web Architecture',
    text: 'Sub-second React, Next.js, and TypeScript platforms architected for enduring luxury brands and high-trust enterprises.',
  },
  {
    code: '02',
    icon: Box,
    title: 'Interactive 3D & WebGL',
    text: 'Custom Three.js metallic centerpieces, spatial choreography, and tactile product showcases that command immediate authority.',
  },
  {
    code: '03',
    icon: Compass,
    title: 'Design Systems & Full-Stack',
    text: 'Editorial UI/UX systems paired with hardened APIs, payment orchestration, and dedicated executive retainers.',
  },
];

export function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <PageShell>
      {/* SECTION 1: CINEMATIC 3D HERO */}
      <section className="relative flex min-h-screen items-center overflow-hidden pt-20">
        <LuxuryHeroScene />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: LUXURY_EASE }}
              className="luxury-glass mb-8 inline-flex items-center gap-3 rounded-full px-4 py-2"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[#D6B46A]" />
              <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.26em] text-[#F5F0E6]">
                {STUDIO_INFO.companyName}
              </span>
              <span className="text-[#A88A4A]">·</span>
              <span className="font-manrope text-[11px] font-medium uppercase tracking-[0.24em] text-[#D6B46A]">
                {STUDIO_INFO.department}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1, ease: LUXURY_EASE }}
              className="font-display text-4xl font-semibold leading-[1.03] tracking-[-0.03em] text-[#F5F0E6] sm:text-6xl lg:text-[4.5rem]"
            >
              ENGINEERING{' '}
              <span className="bg-gradient-to-r from-[#F5F0E6] via-[#D6B46A] to-[#A88A4A] bg-clip-text text-transparent">
                DIGITAL
              </span>{' '}
              EXCELLENCE.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.22, ease: LUXURY_EASE }}
              className="mt-7 max-w-xl font-sans text-base leading-relaxed text-[#D8D8D8]/85 sm:text-lg"
            >
              Transforming ambitious ideas into powerful digital experiences.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.34, ease: LUXURY_EASE }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/services"
                className="btn-champagne inline-flex items-center gap-3 rounded-sm px-7 py-4 text-xs"
              >
                <span>EXPLORE OUR SERVICES</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="btn-obsidian-gold inline-flex items-center gap-3 rounded-sm px-7 py-4 text-xs"
              >
                <span>START YOUR PROJECT</span>
                <ArrowUpRight className="h-4 w-4 text-[#D6B46A]" />
              </Link>
            </motion.div>

            {/* Discreet architectural metadata strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.55 }}
              className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[rgba(214,180,106,0.18)] pt-6 text-xs text-[#A6A6A6]"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="h-3.5 w-3.5 text-[#D6B46A]" />
                <span>Three.js &amp; Full-Stack Studio</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-3.5 w-3.5 text-[#D6B46A]" />
                <span>NDA-Protected Delivery</span>
              </div>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#D8D8D8] transition-colors hover:text-[#D6B46A]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#D6B46A]" />
                <span>Direct WhatsApp: {STUDIO_INFO.whatsappDisplay}</span>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2: PRECISION METRICS BAR */}
      <section className="border-y border-[rgba(214,180,106,0.18)] bg-[#0E0E0E]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-y divide-[rgba(214,180,106,0.12)] sm:divide-y-0 lg:grid-cols-4">
          {STUDIO_METRICS.map((metric, idx) => (
            <Reveal key={metric.label} delay={idx * 0.08} className="px-6 py-9 lg:px-10">
              <p className="font-display text-3xl font-semibold tracking-tight text-[#D6B46A] sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-2 font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#F5F0E6]">
                {metric.label}
              </p>
              <p className="mt-1 text-xs text-[#A6A6A6]">{metric.detail}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* SECTION 3: CORE CAPABILITIES */}
      <section className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <SectionEyebrow index="01" label="Core Disciplines" />
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-[#F5F0E6] sm:text-5xl">
                  Built where luxury aesthetics meet systems engineering.
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 font-manrope text-xs font-semibold uppercase tracking-[0.22em] text-[#D6B46A] transition-colors hover:text-[#F5F0E6]"
              >
                <span>View All Six Capabilities</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.code} delay={idx * 0.1}>
                  <div className="gold-border-card group flex h-full flex-col justify-between rounded-sm p-8">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-manrope text-xs font-semibold tracking-[0.26em] text-[#A88A4A]">
                          {pillar.code}
                        </span>
                        <div className="flex h-11 w-11 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.25)] bg-[#121212] text-[#D6B46A] transition-colors duration-300 group-hover:border-[#D6B46A]">
                          <Icon className="h-5 w-5" />
                        </div>
                      </div>
                      <h3 className="mt-8 font-display text-2xl font-medium text-[#F5F0E6]">
                        {pillar.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-[#A6A6A6]">
                        {pillar.text}
                      </p>
                    </div>
                    <Link
                      to="/services"
                      className="mt-8 inline-flex items-center gap-2 font-manrope text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D6B46A] opacity-85 transition-opacity group-hover:opacity-100"
                    >
                      <span>Explore Scope</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4: SELECTED PORTFOLIO SHOWCASE */}
      <section className="border-t border-[rgba(214,180,106,0.16)] bg-[#0C0C0C] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <SectionEyebrow index="02" label="Selected Commissions" />
                <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-[#F5F0E6] sm:text-5xl">
                  Digital flagships designed to command category authority.
                </h2>
              </div>
              <Link
                to="/projects"
                className="btn-obsidian-gold inline-flex items-center gap-2.5 self-start rounded-sm px-6 py-3 text-[11px] lg:self-auto"
              >
                <span>Explore Full Portfolio</span>
                <ArrowUpRight className="h-4 w-4 text-[#D6B46A]" />
              </Link>
            </div>
          </Reveal>

          <div className="mt-14 grid gap-8 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.id} delay={idx * 0.1}>
                <ParallaxLayer offset={idx === 1 ? 14 : 8}>
                  <Link
                    to={`/projects?case=${project.slug}`}
                    className="gold-border-card group block overflow-hidden rounded-sm"
                  >
                    <ProjectVisualPreview project={project} />
                    <div className="p-7">
                      <div className="flex items-center justify-between text-[11px] font-manrope uppercase tracking-[0.2em] text-[#A88A4A]">
                        <span>{project.client}</span>
                        <span>{project.year}</span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-medium text-[#F5F0E6] transition-colors group-hover:text-[#D6B46A]">
                        {project.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">
                        {project.tagline}
                      </p>
                      <div className="mt-6 flex items-center justify-between border-t border-[rgba(214,180,106,0.14)] pt-4">
                        <span className="font-manrope text-xs font-semibold text-[#D8D8D8]">
                          {project.metrics[0]?.label}:{' '}
                          <span className="text-[#D6B46A]">{project.metrics[0]?.value}</span>
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#D6B46A] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </div>
                    </div>
                  </Link>
                </ParallaxLayer>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: EXECUTIVE ENGAGEMENT CTA */}
      <section className="relative overflow-hidden border-t border-[rgba(214,180,106,0.2)] py-24 lg:py-32">
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-80 w-[44rem] -translate-x-1/2 opacity-40"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(214,180,106,0.18) 0%, rgba(9,9,9,0) 70%)',
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 text-center lg:px-10">
          <Reveal>
            <SectionEyebrow index="03" label="Private Commission" />
            <h2 className="mt-5 font-display text-3xl font-semibold text-[#F5F0E6] sm:text-5xl">
              Ready to architect your next digital landmark?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#A6A6A6]">
              Partner directly with {STUDIO_INFO.companyName}. Transparent milestone
              pricing, executive communication, and production-hardened craft.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/pricing"
                className="btn-champagne inline-flex items-center gap-2.5 rounded-sm px-8 py-4 text-xs"
              >
                <span>View Investment Tiers</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={buildWhatsAppUrl(
                  'Hello BUGBASH STUDIOS LLP, I would like to schedule an executive discovery discussion.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-obsidian-gold inline-flex items-center gap-2.5 rounded-sm px-8 py-4 text-xs"
              >
                <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
                <span>WhatsApp: {STUDIO_INFO.whatsappDisplay}</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </PageShell>
  );
}
