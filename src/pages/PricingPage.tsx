import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, MessageCircle, Plus, Sparkles } from 'lucide-react';
import { AmbientFieldScene } from '../components/three/AmbientFieldScene';
import { PageShell, Reveal, SectionEyebrow } from '../components/common/MotionPrimitives';
import {
  PROJECT_TIERS,
  PricingTier,
  RETAINER_TIERS,
  SCOPE_ADDONS,
} from '../data/pricing';
import { buildWhatsAppUrl } from '../data/studio';

function formatInr(value: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value);
}

function PricingCard({ tier, mode }: { tier: PricingTier; mode: 'project' | 'retainer' }) {
  return (
    <div
      className={`gold-border-card relative flex h-full flex-col justify-between rounded-sm p-8 ${
        tier.highlighted
          ? 'border-[#D6B46A]/60 bg-[#151515] shadow-gold-glow'
          : 'bg-[#191919]'
      }`}
    >
      {tier.highlighted && (
        <div className="absolute right-6 top-6 inline-flex items-center gap-1.5 rounded-sm bg-[#D6B46A] px-3 py-1 font-manrope text-[10px] font-bold uppercase tracking-[0.2em] text-[#090909]">
          <Sparkles className="h-3 w-3" />
          <span>Recommended</span>
        </div>
      )}

      <div>
        <p className="font-manrope text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D6B46A]">
          {tier.badge}
        </p>
        <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F0E6]">
          {tier.name}
        </h2>

        <div className="mt-6 border-b border-[rgba(214,180,106,0.16)] pb-6">
          <div className="flex items-baseline gap-2">
            <span className="font-display text-4xl font-semibold tracking-tight text-[#F5F0E6]">
              {tier.priceInr}
            </span>
            {mode === 'retainer' && (
              <span className="font-manrope text-xs uppercase tracking-[0.18em] text-[#A6A6A6]">
                / month
              </span>
            )}
          </div>
          <p className="mt-2 text-xs text-[#A88A4A]">{tier.billingNote}</p>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#A6A6A6]">
          {tier.description}
        </p>

        <div className="mt-5 inline-flex items-center gap-2 rounded-sm border border-[rgba(214,180,106,0.2)] bg-[#111111] px-3 py-1.5 text-xs text-[#D8D8D8]">
          <span className="text-[#A6A6A6]">Cadence:</span>
          <span className="font-medium text-[#D6B46A]">{tier.delivery}</span>
        </div>

        <ul className="mt-7 space-y-3">
          {tier.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-xs leading-relaxed text-[#D8D8D8]">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#D6B46A]" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 border-t border-[rgba(214,180,106,0.16)] pt-6">
        <p className="text-[11px] text-[#A6A6A6]">
          <span className="font-semibold text-[#D8D8D8]">Ideal for:</span> {tier.idealFor}
        </p>
        <div className="mt-5 flex items-center gap-3">
          <Link
            to={`/contact?tier=${encodeURIComponent(`${tier.name} (${tier.priceInr})`)}`}
            className={`${
              tier.highlighted ? 'btn-champagne' : 'btn-obsidian-gold'
            } flex flex-1 items-center justify-center gap-2 rounded-sm py-3.5 text-[11px]`}
          >
            <span>Select {tier.name.split(' ')[0]}</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={buildWhatsAppUrl(
              `Hello BUGBASH STUDIOS LLP, I am interested in the "${tier.name}" package (${tier.priceInr}).`
            )}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Inquire about ${tier.name} on WhatsApp`}
            className="btn-obsidian-gold flex h-[42px] w-[44px] items-center justify-center rounded-sm"
          >
            <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
          </a>
        </div>
      </div>
    </div>
  );
}

export function PricingPage() {
  const [mode, setMode] = useState<'project' | 'retainer'>('project');
  const [baseTierId, setBaseTierId] = useState<string>('sovereign');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['custom-3d']);

  const tiers = mode === 'project' ? PROJECT_TIERS : RETAINER_TIERS;

  const baseNumeric = useMemo(() => {
    if (baseTierId === 'foundation') return 85000;
    if (baseTierId === 'sovereign') return 225000;
    return 480000;
  }, [baseTierId]);

  const addonsTotal = useMemo(
    () =>
      SCOPE_ADDONS.filter((a) => selectedAddons.includes(a.id)).reduce(
        (sum, item) => sum + item.priceInr,
        0
      ),
    [selectedAddons]
  );

  const estimatedTotal = baseNumeric + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const selectedTierLabel =
    PROJECT_TIERS.find((t) => t.id === baseTierId)?.name ?? 'Atelier Sovereign';
  const selectedAddonsText = SCOPE_ADDONS.filter((a) => selectedAddons.includes(a.id))
    .map((a) => a.label)
    .join(', ');

  return (
    <PageShell>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-[rgba(214,180,106,0.18)] pt-36 pb-20 lg:pt-44 lg:pb-24">
        <AmbientFieldScene />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionEyebrow index="INVESTMENT" label="Transparent Engagement Tiers" />
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.06] text-[#F5F0E6] sm:text-6xl">
              Clear Architecture. Transparent Valuation.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A6A6A6] sm:text-lg">
              Every commission is quoted with milestone clarity in INR, zero hidden retainers,
              and direct access to the leadership team at BUGBASH STUDIOS LLP.
            </p>
          </Reveal>

          {/* Engagement Toggle */}
          <div className="mt-10 inline-flex rounded-sm border border-[rgba(214,180,106,0.28)] bg-[#141414] p-1">
            <button
              type="button"
              onClick={() => setMode('project')}
              className={`rounded-sm px-5 py-2.5 font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] transition-all ${
                mode === 'project'
                  ? 'bg-[#D6B46A] text-[#090909]'
                  : 'text-[#A6A6A6] hover:text-[#F5F0E6]'
              }`}
            >
              Project Commissions
            </button>
            <button
              type="button"
              onClick={() => setMode('retainer')}
              className={`rounded-sm px-5 py-2.5 font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] transition-all ${
                mode === 'retainer'
                  ? 'bg-[#D6B46A] text-[#090909]'
                  : 'text-[#A6A6A6] hover:text-[#F5F0E6]'
              }`}
            >
              Monthly Retainers
            </button>
          </div>
        </div>
      </section>

      {/* Tier Cards */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-7 lg:grid-cols-3">
            {tiers.map((tier, idx) => (
              <Reveal key={tier.id} delay={idx * 0.08}>
                <PricingCard tier={tier} mode={mode} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Scope Configurator */}
      <section className="border-t border-[rgba(214,180,106,0.18)] bg-[#0C0C0C] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionEyebrow index="ESTIMATOR" label="Interactive Scope Configurator" />
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-[#F5F0E6] sm:text-4xl">
              Configure your digital architecture estimate.
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 lg:grid-cols-12">
            {/* Left Configuration Controls */}
            <div className="space-y-8 lg:col-span-7">
              <div className="luxury-panel rounded-sm p-7">
                <p className="font-manrope text-xs font-semibold uppercase tracking-[0.22em] text-[#D6B46A]">
                  1. Select Base Tier
                </p>
                <div className="mt-4 grid gap-3 sm:grid-cols-3">
                  {PROJECT_TIERS.map((t) => {
                    const active = baseTierId === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setBaseTierId(t.id)}
                        className={`rounded-sm border p-4 text-left transition-all ${
                          active
                            ? 'border-[#D6B46A] bg-[#D6B46A]/10'
                            : 'border-[rgba(214,180,106,0.2)] bg-[#141414] hover:border-[rgba(214,180,106,0.45)]'
                        }`}
                      >
                        <p className="font-display text-sm font-semibold text-[#F5F0E6]">
                          {t.name}
                        </p>
                        <p className="mt-1 font-manrope text-xs text-[#D6B46A]">
                          {t.priceInr}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="luxury-panel rounded-sm p-7">
                <p className="font-manrope text-xs font-semibold uppercase tracking-[0.22em] text-[#D6B46A]">
                  2. Optional Bespoke Modules
                </p>
                <div className="mt-4 space-y-3">
                  {SCOPE_ADDONS.map((addon) => {
                    const checked = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`flex w-full items-center justify-between gap-4 rounded-sm border p-4 text-left transition-all ${
                          checked
                            ? 'border-[#D6B46A] bg-[#D6B46A]/10'
                            : 'border-[rgba(214,180,106,0.18)] bg-[#141414] hover:border-[rgba(214,180,106,0.4)]'
                        }`}
                      >
                        <div>
                          <p className="font-display text-sm font-medium text-[#F5F0E6]">
                            {addon.label}
                          </p>
                          <p className="mt-0.5 text-xs text-[#A6A6A6]">{addon.note}</p>
                        </div>
                        <div className="flex shrink-0 items-center gap-3">
                          <span className="font-manrope text-xs font-semibold text-[#D6B46A]">
                            +{formatInr(addon.priceInr)}
                          </span>
                          <span
                            className={`flex h-6 w-6 items-center justify-center rounded-sm border ${
                              checked
                                ? 'border-[#D6B46A] bg-[#D6B46A] text-[#090909]'
                                : 'border-[rgba(214,180,106,0.3)] text-[#A6A6A6]'
                            }`}
                          >
                            {checked ? (
                              <Check className="h-3.5 w-3.5" />
                            ) : (
                              <Plus className="h-3.5 w-3.5" />
                            )}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Summary Card */}
            <div className="lg:col-span-5">
              <div className="gold-border-card sticky top-28 rounded-sm p-8">
                <p className="font-manrope text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D6B46A]">
                  Indicative Investment
                </p>
                <p className="mt-4 font-display text-4xl font-semibold text-[#F5F0E6] sm:text-5xl">
                  {formatInr(estimatedTotal)}
                  <span className="ml-1 text-lg text-[#D6B46A]">+</span>
                </p>
                <p className="mt-2 text-xs text-[#A6A6A6]">
                  Includes {selectedTierLabel}
                  {selectedAddons.length > 0
                    ? ` + ${selectedAddons.length} specialized module${
                        selectedAddons.length > 1 ? 's' : ''
                      }`
                    : ''}
                  . Final fixed quote confirmed after discovery call.
                </p>

                <div className="mt-7 space-y-2.5 border-y border-[rgba(214,180,106,0.16)] py-5 text-xs">
                  <div className="flex justify-between text-[#D8D8D8]">
                    <span>Base Architecture ({selectedTierLabel})</span>
                    <span className="font-medium text-[#F5F0E6]">
                      {formatInr(baseNumeric)}
                    </span>
                  </div>
                  <div className="flex justify-between text-[#D8D8D8]">
                    <span>Selected Enhancements ({selectedAddons.length})</span>
                    <span className="font-medium text-[#D6B46A]">
                      {formatInr(addonsTotal)}
                    </span>
                  </div>
                </div>

                <div className="mt-7 flex flex-col gap-3">
                  <Link
                    to={`/contact?tier=${encodeURIComponent(
                      `${selectedTierLabel} · Est. ${formatInr(estimatedTotal)}`
                    )}&addons=${encodeURIComponent(selectedAddonsText)}`}
                    className="btn-champagne flex items-center justify-center gap-2 rounded-sm py-4 text-xs"
                  >
                    <span>Lock Brief &amp; Start Project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={buildWhatsAppUrl(
                      `Hello BUGBASH STUDIOS LLP, I configured a project scope estimate:\n• Base Tier: ${selectedTierLabel}\n• Modules: ${
                        selectedAddonsText || 'None'
                      }\n• Indicative Budget: ${formatInr(estimatedTotal)}+`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-obsidian-gold flex items-center justify-center gap-2 rounded-sm py-3.5 text-xs"
                  >
                    <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
                    <span>Send Estimate via WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
