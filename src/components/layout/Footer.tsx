import { Link } from 'react-router-dom';
import { ArrowUpRight, Instagram, Mail, MessageCircle } from 'lucide-react';
import { NAV_ITEMS, STUDIO_INFO, buildWhatsAppUrl } from '../../data/studio';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgba(214,180,106,0.22)] bg-[#090909]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.38)] bg-[#141414]">
                <span className="font-display text-sm font-bold tracking-[0.14em] text-[#D6B46A]">
                  BB
                </span>
              </div>
              <div>
                <p className="font-display text-base font-semibold tracking-[0.18em] text-[#F5F0E6]">
                  {STUDIO_INFO.companyName}
                </p>
                <p className="font-manrope text-[10px] font-medium tracking-[0.3em] text-[#A88A4A]">
                  {STUDIO_INFO.department}
                </p>
              </div>
            </div>
            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#A6A6A6]">
              An international-caliber digital engineering and luxury design practice
              crafting bespoke web platforms, 3D WebGL flagships, and enterprise software
              with architectural precision.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-champagne inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-[11px]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>WhatsApp Concierge</span>
              </a>
              <Link
                to="/contact"
                className="btn-obsidian-gold inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-[11px]"
              >
                <span>Inquire Online</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-3">
            <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.26em] text-[#D6B46A]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-2 text-sm text-[#A6A6A6] transition-colors duration-200 hover:text-[#F5F0E6]"
                  >
                    <span className="h-[1px] w-3 bg-[rgba(214,180,106,0.35)]" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Channels Column */}
          <div className="lg:col-span-4">
            <h3 className="font-manrope text-xs font-semibold uppercase tracking-[0.26em] text-[#D6B46A]">
              Executive Channels
            </h3>
            <div className="mt-5 space-y-4">
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="group flex items-start gap-3.5 rounded-sm border border-[rgba(214,180,106,0.16)] bg-[#121212] p-3.5 transition-colors hover:border-[rgba(214,180,106,0.45)]"
              >
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46A]" />
                <div>
                  <p className="font-manrope text-[10px] uppercase tracking-[0.2em] text-[#A6A6A6]">
                    Business Email
                  </p>
                  <p className="text-sm font-medium text-[#F5F0E6] group-hover:text-[#D6B46A]">
                    {STUDIO_INFO.email}
                  </p>
                </div>
              </a>

              <a
                href={STUDIO_INFO.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-sm border border-[rgba(214,180,106,0.16)] bg-[#121212] p-3.5 transition-colors hover:border-[rgba(214,180,106,0.45)]"
              >
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46A]" />
                <div>
                  <p className="font-manrope text-[10px] uppercase tracking-[0.2em] text-[#A6A6A6]">
                    Official WhatsApp
                  </p>
                  <p className="text-sm font-medium text-[#F5F0E6] group-hover:text-[#D6B46A]">
                    {STUDIO_INFO.whatsappDisplay}
                  </p>
                </div>
              </a>

              <a
                href={STUDIO_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3.5 rounded-sm border border-[rgba(214,180,106,0.16)] bg-[#121212] p-3.5 transition-colors hover:border-[rgba(214,180,106,0.45)]"
              >
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B46A]" />
                <div>
                  <p className="font-manrope text-[10px] uppercase tracking-[0.2em] text-[#A6A6A6]">
                    Instagram
                  </p>
                  <p className="text-sm font-medium text-[#F5F0E6] group-hover:text-[#D6B46A]">
                    {STUDIO_INFO.instagramHandle}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[rgba(214,180,106,0.14)] pt-8 text-xs text-[#A6A6A6] sm:flex-row sm:items-center">
          <p>
            © {year} {STUDIO_INFO.companyName} · {STUDIO_INFO.department}. All rights reserved.
          </p>
          <p className="font-manrope tracking-[0.18em] text-[#A88A4A]">
            OBSIDIAN · CHAMPAGNE · PRECISION
          </p>
        </div>
      </div>
    </footer>
  );
}
