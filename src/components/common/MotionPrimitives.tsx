import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.45, ease: LUXURY_EASE }}
      className="min-h-screen bg-[#090909] text-[#F5F0E6]"
    >
      {children}
    </motion.div>
  );
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.65, delay, ease: LUXURY_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxLayer({
  children,
  offset = 32,
  className = '',
}: {
  children: ReactNode;
  offset?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-offset, offset]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

export function SectionEyebrow({
  index,
  label,
}: {
  index?: string;
  label: string;
}) {
  return (
    <div className="inline-flex items-center gap-3">
      <span className="h-[1px] w-7 bg-[#D6B46A]" />
      {index && (
        <span className="font-manrope text-[11px] font-semibold tracking-[0.26em] text-[#D6B46A]">
          {index}
        </span>
      )}
      <span className="font-manrope text-[11px] font-semibold uppercase tracking-[0.28em] text-[#A6A6A6]">
        {label}
      </span>
    </div>
  );
}
