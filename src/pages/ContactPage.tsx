import { FormEvent, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Instagram,
  Mail,
  MessageCircle,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { AmbientFieldScene } from '../components/three/AmbientFieldScene';
import { PageShell, Reveal, SectionEyebrow } from '../components/common/MotionPrimitives';
import { SERVICES } from '../data/services';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/studio';

interface InquiryFormState {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  tier: string;
  message: string;
  ndaRequired: boolean;
}

interface SubmittedReceipt extends InquiryFormState {
  referenceId: string;
  submittedAt: string;
}

const STORAGE_KEY = 'bugbash_studios_inquiries_v1';

export function ContactPage() {
  const [searchParams] = useSearchParams();

  const [form, setForm] = useState<InquiryFormState>({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: SERVICES[0].title,
    tier: 'Atelier Sovereign (₹2,25,000)',
    message: '',
    ndaRequired: true,
  });

  const [errors, setErrors] = useState<Partial<Record<keyof InquiryFormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [receipt, setReceipt] = useState<SubmittedReceipt | null>(null);
  const [history, setHistory] = useState<SubmittedReceipt[]>([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setHistory(JSON.parse(saved) as SubmittedReceipt[]);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    const paramService = searchParams.get('service');
    const paramTier = searchParams.get('tier');
    const paramAddons = searchParams.get('addons');
    const paramProject = searchParams.get('project');

    setForm((prev) => {
      const prefilledNotes: string[] = [];
      if (paramProject) prefilledNotes.push(`Reference Case Study: ${paramProject}`);
      if (paramAddons) prefilledNotes.push(`Selected Modules: ${paramAddons}`);

      return {
        ...prev,
        service: paramService || prev.service,
        tier: paramTier || prev.tier,
        message:
          prefilledNotes.length > 0 && !prev.message
            ? `${prefilledNotes.join('\n')}\n\nProject Goals: `
            : prev.message,
      };
    });
  }, [searchParams]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof InquiryFormState, string>> = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please provide a valid business or personal email.';
    }
    if (form.phone.trim() && form.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      nextErrors.message = 'Please share a concise project brief (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const refId = `BBS-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const record: SubmittedReceipt = {
      ...form,
      referenceId: refId,
      submittedAt: new Date().toLocaleString('en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }),
    };

    window.setTimeout(() => {
      const updated = [record, ...history].slice(0, 5);
      setHistory(updated);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage write limits
      }
      setReceipt(record);
      setSubmitting(false);
    }, 350);
  };

  const buildBriefSummary = (data: InquiryFormState, refId?: string) => {
    return [
      `New Project Commission — ${STUDIO_INFO.companyName}`,
      refId ? `Reference: ${refId}` : null,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      data.phone ? `Phone/WhatsApp: ${data.phone}` : null,
      data.company ? `Organization: ${data.company}` : null,
      `Service: ${data.service}`,
      `Investment Tier: ${data.tier}`,
      `Mutual NDA Requested: ${data.ndaRequired ? 'Yes' : 'No'}`,
      `Brief:\n${data.message}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  return (
    <PageShell>
      {/* Header */}
      <section className="relative overflow-hidden border-b border-[rgba(214,180,106,0.18)] pt-36 pb-20 lg:pt-44 lg:pb-24">
        <AmbientFieldScene />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <SectionEyebrow index="CONTACT" label="Executive Desk" />
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.06] text-[#F5F0E6] sm:text-6xl">
              Initiate a Private Studio Consultation.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A6A6A6] sm:text-lg">
              Connect directly with {STUDIO_INFO.companyName} ({STUDIO_INFO.department}) via
              our encrypted project brief, WhatsApp Concierge, or direct executive email.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:px-10">
          {/* Left Column: Official Studio Credentials */}
          <div className="space-y-6 lg:col-span-5">
            <Reveal>
              <div className="luxury-panel rounded-sm p-8">
                <p className="font-manrope text-[11px] font-semibold uppercase tracking-[0.26em] text-[#D6B46A]">
                  Official Credentials
                </p>
                <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F0E6]">
                  {STUDIO_INFO.companyName}
                </h2>
                <p className="mt-1 font-manrope text-xs tracking-[0.22em] text-[#A88A4A]">
                  {STUDIO_INFO.department}
                </p>

                <div className="mt-8 space-y-4">
                  <a
                    href={`mailto:${STUDIO_INFO.email}`}
                    className="gold-border-card flex items-start gap-4 rounded-sm p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.28)] bg-[#111111] text-[#D6B46A]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-manrope text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A6A6A6]">
                        Business Email
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#F5F0E6]">
                        {STUDIO_INFO.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gold-border-card flex items-start gap-4 rounded-sm p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.28)] bg-[#111111] text-[#D6B46A]">
                      <MessageCircle className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-manrope text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A6A6A6]">
                        Official Business WhatsApp
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#F5F0E6]">
                        {STUDIO_INFO.whatsappDisplay}
                      </p>
                      <p className="mt-1 text-[11px] text-[#D6B46A]">
                        Instant direct chat →
                      </p>
                    </div>
                  </a>

                  <a
                    href={STUDIO_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gold-border-card flex items-start gap-4 rounded-sm p-5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.28)] bg-[#111111] text-[#D6B46A]">
                      <Instagram className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-manrope text-[10px] font-semibold uppercase tracking-[0.22em] text-[#A6A6A6]">
                        Instagram Studio Feed
                      </p>
                      <p className="mt-1 text-sm font-medium text-[#F5F0E6]">
                        {STUDIO_INFO.instagramHandle}
                      </p>
                    </div>
                  </a>
                </div>

                <div className="mt-8 space-y-3 border-t border-[rgba(214,180,106,0.16)] pt-6 text-xs text-[#A6A6A6]">
                  <div className="flex items-center gap-2.5">
                    <Clock className="h-4 w-4 text-[#D6B46A]" />
                    <span>Response Guarantee: {STUDIO_INFO.responseSla}</span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-[#D6B46A]" />
                    <span>Mutual NDA executed prior to architecture review</span>
                  </div>
                </div>
              </div>
            </Reveal>

            {history.length > 0 && (
              <Reveal delay={0.1}>
                <div className="rounded-sm border border-[rgba(214,180,106,0.2)] bg-[#111111] p-6">
                  <p className="font-manrope text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D6B46A]">
                    Your Saved Briefs ({history.length})
                  </p>
                  <div className="mt-3 space-y-2.5">
                    {history.slice(0, 3).map((item) => (
                      <div
                        key={item.referenceId}
                        className="rounded-sm border border-[rgba(214,180,106,0.14)] bg-[#161616] p-3 text-xs"
                      >
                        <div className="flex items-center justify-between text-[#D6B46A]">
                          <span className="font-manrope font-semibold">{item.referenceId}</span>
                          <span className="text-[10px] text-[#A6A6A6]">{item.submittedAt}</span>
                        </div>
                        <p className="mt-1 truncate text-[#F5F0E6]">{item.service}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}
          </div>

          {/* Right Column: Interactive Luxury Inquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.08}>
              <div className="gold-border-card rounded-sm p-8 sm:p-10">
                {receipt ? (
                  <div className="space-y-6">
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-full border border-[rgba(214,180,106,0.45)] bg-[#D6B46A]/15 text-[#D6B46A]">
                      <CheckCircle2 className="h-7 w-7" />
                    </div>

                    <div>
                      <p className="font-manrope text-xs font-semibold uppercase tracking-[0.24em] text-[#D6B46A]">
                        Commission Brief Logged · {receipt.referenceId}
                      </p>
                      <h2 className="mt-2 font-display text-3xl font-semibold text-[#F5F0E6]">
                        Thank you, {receipt.name}.
                      </h2>
                      <p className="mt-3 text-sm leading-relaxed text-[#A6A6A6]">
                        Your project dossier has been recorded locally with reference{' '}
                        <span className="font-semibold text-[#F5F0E6]">
                          {receipt.referenceId}
                        </span>
                        . To initiate immediate executive review by our CTO &amp; design
                        directors, dispatch your formatted brief directly via WhatsApp or Email:
                      </p>
                    </div>

                    <div className="rounded-sm border border-[rgba(214,180,106,0.2)] bg-[#111111] p-5 text-xs text-[#D8D8D8]">
                      <p>
                        <span className="text-[#A6A6A6]">Service:</span> {receipt.service}
                      </p>
                      <p className="mt-1.5">
                        <span className="text-[#A6A6A6]">Tier:</span> {receipt.tier}
                      </p>
                      <p className="mt-1.5">
                        <span className="text-[#A6A6A6]">Email:</span> {receipt.email}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      <a
                        href={buildWhatsAppUrl(
                          buildBriefSummary(receipt, receipt.referenceId)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-champagne inline-flex items-center gap-2 rounded-sm px-6 py-4 text-xs"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>Dispatch via WhatsApp Now</span>
                      </a>
                      <a
                        href={`mailto:${STUDIO_INFO.email}?subject=${encodeURIComponent(
                          `[${receipt.referenceId}] Project Commission — ${receipt.service}`
                        )}&body=${encodeURIComponent(
                          buildBriefSummary(receipt, receipt.referenceId)
                        )}`}
                        className="btn-obsidian-gold inline-flex items-center gap-2 rounded-sm px-6 py-4 text-xs"
                      >
                        <Mail className="h-4 w-4 text-[#D6B46A]" />
                        <span>Open in Email Client</span>
                      </a>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setReceipt(null);
                        setForm((prev) => ({ ...prev, message: '' }));
                      }}
                      className="pt-2 font-manrope text-xs font-semibold uppercase tracking-[0.2em] text-[#A6A6A6] underline underline-offset-4 hover:text-[#D6B46A]"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-6">
                    <div>
                      <p className="font-manrope text-[11px] font-semibold uppercase tracking-[0.24em] text-[#D6B46A]">
                        Project Commission Dossier
                      </p>
                      <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F0E6]">
                        Tell us about your ambition.
                      </h2>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="mb-2 block font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8D8D8]"
                        >
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="Aarav Mehta"
                          className="w-full rounded-sm border border-[rgba(214,180,106,0.22)] bg-[#111111] px-4 py-3 text-sm text-[#F5F0E6] placeholder-[#686868] focus:border-[#D6B46A] focus:outline-none"
                        />
                        {errors.name && (
                          <p className="mt-1.5 text-xs text-[#D6B46A]">{errors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="mb-2 block font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8D8D8]"
                        >
                          Business Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          placeholder="founder@company.com"
                          className="w-full rounded-sm border border-[rgba(214,180,106,0.22)] bg-[#111111] px-4 py-3 text-sm text-[#F5F0E6] placeholder-[#686868] focus:border-[#D6B46A] focus:outline-none"
                        />
                        {errors.email && (
                          <p className="mt-1.5 text-xs text-[#D6B46A]">{errors.email}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-phone"
                          className="mb-2 block font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8D8D8]"
                        >
                          Phone / WhatsApp
                        </label>
                        <input
                          id="contact-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="+91 98XXX XXXXX"
                          className="w-full rounded-sm border border-[rgba(214,180,106,0.22)] bg-[#111111] px-4 py-3 text-sm text-[#F5F0E6] placeholder-[#686868] focus:border-[#D6B46A] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1.5 text-xs text-[#D6B46A]">{errors.phone}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="contact-company"
                          className="mb-2 block font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8D8D8]"
                        >
                          Company / Brand
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          placeholder="Organization Name"
                          className="w-full rounded-sm border border-[rgba(214,180,106,0.22)] bg-[#111111] px-4 py-3 text-sm text-[#F5F0E6] placeholder-[#686868] focus:border-[#D6B46A] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-service"
                          className="mb-2 block font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8D8D8]"
                        >
                          Primary Discipline
                        </label>
                        <select
                          id="contact-service"
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full rounded-sm border border-[rgba(214,180,106,0.22)] bg-[#111111] px-4 py-3 text-sm text-[#F5F0E6] focus:border-[#D6B46A] focus:outline-none"
                        >
                          {SERVICES.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-tier"
                          className="mb-2 block font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8D8D8]"
                        >
                          Target Investment
                        </label>
                        <select
                          id="contact-tier"
                          value={form.tier}
                          onChange={(e) => setForm({ ...form, tier: e.target.value })}
                          className="w-full rounded-sm border border-[rgba(214,180,106,0.22)] bg-[#111111] px-4 py-3 text-sm text-[#F5F0E6] focus:border-[#D6B46A] focus:outline-none"
                        >
                          <option value="Foundation Atelier (₹85,000)">
                            Foundation Atelier (₹85,000)
                          </option>
                          <option value="Atelier Sovereign (₹2,25,000)">
                            Atelier Sovereign (₹2,25,000)
                          </option>
                          <option value="Enterprise Bespoke (₹4,80,000+)">
                            Enterprise Bespoke (₹4,80,000+)
                          </option>
                          <option value="Monthly Retainer (₹55,000+/mo)">
                            Monthly Retainer (₹55,000+/mo)
                          </option>
                          {![
                            'Foundation Atelier (₹85,000)',
                            'Atelier Sovereign (₹2,25,000)',
                            'Enterprise Bespoke (₹4,80,000+)',
                            'Monthly Retainer (₹55,000+/mo)',
                          ].includes(form.tier) && (
                            <option value={form.tier}>{form.tier}</option>
                          )}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="mb-2 block font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D8D8D8]"
                      >
                        Project Scope &amp; Objectives *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        placeholder="Describe your product vision, desired timeline, key features, or benchmark inspirations..."
                        className="w-full rounded-sm border border-[rgba(214,180,106,0.22)] bg-[#111111] px-4 py-3 text-sm text-[#F5F0E6] placeholder-[#686868] focus:border-[#D6B46A] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs text-[#D6B46A]">{errors.message}</p>
                      )}
                    </div>

                    <label className="flex cursor-pointer items-center gap-3 text-xs text-[#A6A6A6]">
                      <input
                        type="checkbox"
                        checked={form.ndaRequired}
                        onChange={(e) =>
                          setForm({ ...form, ndaRequired: e.target.checked })
                        }
                        className="h-4 w-4 accent-[#D6B46A]"
                      />
                      <span>Include standard Mutual NDA prior to technical discovery</span>
                    </label>

                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-champagne inline-flex items-center gap-2.5 rounded-sm px-8 py-4 text-xs disabled:opacity-60"
                      >
                        <Send className="h-4 w-4" />
                        <span>{submitting ? 'Processing Brief...' : 'Submit Project Brief'}</span>
                      </button>

                      <a
                        href={buildWhatsAppUrl(buildBriefSummary(form))}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-obsidian-gold inline-flex items-center gap-2 rounded-sm px-6 py-4 text-xs"
                      >
                        <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
                        <span>Instant WhatsApp</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
