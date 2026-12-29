import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/studio';

export function WhatsAppConcierge() {
  return (
    <a
      href={buildWhatsAppUrl(
        'Hello BUGBASH STUDIOS LLP, I am exploring your digital services and would like to speak with your team.'
      )}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Direct WhatsApp Concierge — BUGBASH STUDIOS LLP"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-[rgba(214,180,106,0.4)] bg-[#141414]/92 px-4 py-3 text-[#F5F0E6] shadow-obsidian-depth backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D6B46A] hover:shadow-gold-glow"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D6B46A] opacity-55" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D6B46A]" />
      </span>
      <MessageCircle className="h-4 w-4 text-[#D6B46A] transition-transform duration-300 group-hover:scale-110" />
      <span className="hidden font-manrope text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F0E6] sm:inline">
        WhatsApp Concierge
      </span>
    </a>
  );
}
