import { Award, Sparkles, Users } from 'lucide-react';

interface AcademyShowcaseVisualProps {
  compact?: boolean;
}

export function AcademyShowcaseVisual({ compact = false }: AcademyShowcaseVisualProps) {
  return (
    <div
      className={`relative w-full aspect-video rounded-xl overflow-hidden border border-charcoal-border bg-charcoal-black flex flex-col justify-between ${
        compact ? 'p-5 sm:p-6' : 'p-6 sm:p-8'
      }`}
      aria-label="Makeup Academy by Aditi live studio mentoring preview"
    >
      {/* Subtle warm champagne architectural radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 78% 22%, rgba(212, 175, 55, 0.16), transparent 52%), radial-gradient(circle at 18% 82%, rgba(249, 234, 239, 0.08), transparent 48%)',
        }}
      />

      {/* Bespoke Vanity & Brush Editorial Line Art */}
      <svg
        viewBox="0 0 480 270"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-35"
        aria-hidden="true"
      >
        {/* Arch studio mirror frame */}
        <path
          d="M275 245V105C275 63.5786 308.579 30 350 30C391.421 30 425 63.5786 425 105V245"
          stroke="#D4AF37"
          strokeWidth="1.25"
        />
        <path
          d="M289 245V108C289 74.3106 316.311 47 350 47C383.689 47 411 74.3106 411 108V245"
          stroke="#D4AF37"
          strokeWidth="0.75"
          strokeDasharray="4 4"
        />
        {/* Vanity bulb accents */}
        <circle cx="300" cy="86" r="2.5" fill="#E9C349" />
        <circle cx="322" cy="56" r="2.5" fill="#E9C349" />
        <circle cx="350" cy="44" r="3" fill="#E9C349" />
        <circle cx="378" cy="56" r="2.5" fill="#E9C349" />
        <circle cx="400" cy="86" r="2.5" fill="#E9C349" />
        {/* Delicate brush & palette geometry */}
        <line x1="330" y1="220" x2="386" y2="118" stroke="#E9C349" strokeWidth="1.4" />
        <path d="M382 125L394 103C397 107 397 115 391 124L382 125Z" fill="#D4AF37" fillOpacity="0.6" />
        <line x1="358" y1="224" x2="398" y2="146" stroke="#F9EAEF" strokeWidth="1.1" strokeOpacity="0.65" />
        <line x1="252" y1="245" x2="448" y2="245" stroke="#303033" strokeWidth="1.5" />
      </svg>

      {/* Top editorial header */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <span className="font-label text-xs tracking-[0.18em] uppercase text-gold-text-dark">
          Studio Batch · Barasat
        </span>
        <span className="inline-flex items-center gap-1.5 text-xs font-label text-on-dark-variant">
          <Sparkles className="w-3.5 h-3.5 text-champagne-gold" aria-hidden="true" />
          Live Model Practice
        </span>
      </div>

      {/* Center Editorial Title */}
      <div className="relative z-10 my-auto py-3 max-w-xs">
        <p className="font-display text-xl sm:text-2xl text-on-charcoal-black leading-snug text-balance">
          Small-Batch Bridal &amp; HD Artistry Training
        </p>
        <p className="mt-1.5 font-body text-xs sm:text-sm text-on-dark-variant leading-relaxed">
          Personally mentored by Aditi with pro kit access and portfolio shoots.
        </p>
      </div>

      {/* Bottom Metric Strip */}
      <div className="relative z-10 pt-3 border-t border-charcoal-border flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-label text-on-dark-variant tabular-nums">
        <span className="inline-flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-gold-text-dark" aria-hidden="true" />
          Max 8 Seats
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Award className="w-3.5 h-3.5 text-gold-text-dark" aria-hidden="true" />
          ISO Certified
        </span>
      </div>
    </div>
  );
}
