import React from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export interface SchoolDivisionCardProps {
  id?: string;
  title: string;
  subtitle?: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  watermarkIcon?: React.ComponentType<{ className?: string }>;
  colorScheme: 'blue' | 'purple' | 'rose' | 'amber' | 'emerald';
  actionLabel?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}

const colorStyles = {
  blue: {
    card: 'from-blue-600 via-blue-600 to-indigo-700',
    shadow: 'shadow-blue-500/20 group-hover:shadow-blue-600/35',
    badge: 'bg-white/15 border-white/25 text-blue-50',
    desc: 'text-blue-50/90',
    btnText: 'text-blue-700',
  },
  emerald: {
    card: 'from-emerald-500 via-teal-600 to-cyan-700',
    shadow: 'shadow-emerald-500/20 group-hover:shadow-teal-600/35',
    badge: 'bg-white/15 border-white/25 text-emerald-50',
    desc: 'text-emerald-50/90',
    btnText: 'text-teal-700',
  },
  purple: {
    card: 'from-violet-600 via-purple-600 to-fuchsia-700',
    shadow: 'shadow-purple-500/20 group-hover:shadow-purple-600/35',
    badge: 'bg-white/15 border-white/25 text-purple-50',
    desc: 'text-purple-50/90',
    btnText: 'text-purple-700',
  },
  rose: {
    card: 'from-rose-500 via-rose-600 to-pink-700',
    shadow: 'shadow-rose-500/20 group-hover:shadow-rose-600/35',
    badge: 'bg-white/15 border-white/25 text-rose-50',
    desc: 'text-rose-50/90',
    btnText: 'text-rose-700',
  },
  amber: {
    card: 'from-amber-500 via-orange-500 to-orange-600',
    shadow: 'shadow-amber-500/20 group-hover:shadow-orange-500/35',
    badge: 'bg-white/15 border-white/25 text-amber-50',
    desc: 'text-amber-50/90',
    btnText: 'text-orange-700',
  },
};

export const SchoolDivisionCard: React.FC<SchoolDivisionCardProps> = ({
  id,
  title,
  subtitle,
  description,
  icon: Icon,
  watermarkIcon: WatermarkIcon,
  colorScheme,
  actionLabel = 'Vstoupit',
  href,
  onClick,
  className = '',
}) => {
  const styles = colorStyles[colorScheme] || colorStyles.blue;
  const ActiveWatermark = WatermarkIcon || Icon;

  const cardInner = (
    <div
      className={`relative h-full w-full bg-gradient-to-br ${styles.card} p-6 sm:p-7 rounded-[2rem] border-2 border-white/30 overflow-hidden flex flex-col transition-all duration-300 shadow-xl ${styles.shadow}`}
    >
      {/* Jemný horní lesk */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/15 to-transparent pointer-events-none" />

      {/* Vodoznak ikony v pravém horním rohu */}
      <div className="absolute -top-6 -right-6 opacity-[0.11] group-hover:opacity-[0.18] transition-all duration-500 pointer-events-none transform group-hover:rotate-12 group-hover:scale-110">
        <ActiveWatermark className="w-44 h-44 text-white" />
      </div>

      {/* Horní řada: skleněná ikona + štítek podtitulu */}
      <div className="relative z-10 flex items-start justify-between gap-3 mb-5">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/20 border border-white/30 backdrop-blur-md flex items-center justify-center shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-transform duration-300 shrink-0">
          <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white drop-shadow-xs" />
        </div>
        {subtitle && (
          <span
            className={`px-2.5 py-1 rounded-full border backdrop-blur-sm text-[10px] font-black uppercase tracking-wider leading-none ${styles.badge}`}
          >
            {subtitle}
          </span>
        )}
      </div>

      {/* Hlavní název */}
      <h2 className="relative z-10 text-xl sm:text-2xl font-black text-white uppercase tracking-tight leading-snug mb-2 drop-shadow-xs">
        {title}
      </h2>

      {/* Kompaktní popis */}
      <p className={`relative z-10 text-sm font-medium leading-relaxed mb-6 flex-1 ${styles.desc}`}>
        {description}
      </p>

      {/* Výrazné bílé akční tlačítko se šipkou */}
      <div
        className={`relative z-10 mt-auto w-full px-4 py-2.5 rounded-xl bg-white/95 group-hover:bg-white shadow-md flex items-center justify-between font-black uppercase tracking-wider text-xs transition-all ${styles.btnText}`}
      >
        <span>{actionLabel}</span>
        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
      </div>
    </div>
  );

  return (
    <motion.div
      id={id}
      whileHover={{ y: -5, scale: 1.015 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      onClick={href ? undefined : onClick}
      className={`group relative cursor-pointer outline-none w-full h-full ${className}`}
    >
      {href ? (
        <Link href={href} className="block w-full h-full outline-none no-underline">
          {cardInner}
        </Link>
      ) : (
        cardInner
      )}
    </motion.div>
  );
};

export default SchoolDivisionCard;
