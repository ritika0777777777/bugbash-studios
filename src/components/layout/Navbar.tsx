import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_ITEMS, STUDIO_INFO, buildWhatsAppUrl } from '../../data/studio';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-[rgba(214,180,106,0.22)] bg-[#090909]/88 backdrop-blur-xl'
          : 'border-b border-transparent bg-gradient-to-b from-[#090909]/80 to-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-10">
        {/* Brand Monogram & Wordmark */}
        <Link to="/" className="group flex items-center gap-3.5 focus:outline-none">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.38)] bg-[#141414] transition-colors duration-300 group-hover:border-[#D6B46A]">
            <span className="font-display text-sm font-bold tracking-[0.14em] text-[#D6B46A]">
              BB
            </span>
            <span className="absolute -bottom-0.5 -right-0.5 h-1.5 w-1.5 bg-[#D6B46A]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-[0.18em] text-[#F5F0E6] sm:text-base">
              {STUDIO_INFO.companyName}
            </span>
            <span className="font-manrope text-[10px] font-medium tracking-[0.32em] text-[#A88A4A]">
              {STUDIO_INFO.department}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `relative py-2 font-manrope text-xs font-semibold uppercase tracking-[0.2em] transition-colors duration-300 ${
                  isActive ? 'text-[#D6B46A]' : 'text-[#A6A6A6] hover:text-[#F5F0E6]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-gold-indicator"
                      className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#D6B46A]"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Action Cluster */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with BUGBASH STUDIOS LLP on WhatsApp"
            className="flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.25)] bg-[#141414] text-[#D6B46A] transition-all duration-300 hover:border-[#D6B46A] hover:bg-[#191919]"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
          <Link
            to="/contact"
            className="btn-champagne inline-flex items-center gap-2 rounded-sm px-5 py-2.5 text-[11px]"
          >
            <span>Start Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-10 w-10 items-center justify-center rounded-sm border border-[rgba(214,180,106,0.28)] bg-[#141414] text-[#F5F0E6] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5 text-[#D6B46A]" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Luxury Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[rgba(214,180,106,0.22)] bg-[#090909]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-2 px-6 py-6">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-[rgba(214,180,106,0.12)] py-3.5 font-display text-lg tracking-wide ${
                      isActive ? 'text-[#D6B46A]' : 'text-[#F5F0E6]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" />
                </NavLink>
              ))}
              <div className="mt-4 flex flex-col gap-3">
                <Link
                  to="/contact"
                  className="btn-champagne flex items-center justify-center gap-2 rounded-sm py-3.5 text-xs"
                >
                  <span>Start Your Project</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-obsidian-gold flex items-center justify-center gap-2 rounded-sm py-3.5 text-xs"
                >
                  <MessageCircle className="h-4 w-4 text-[#D6B46A]" />
                  <span>WhatsApp: {STUDIO_INFO.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
