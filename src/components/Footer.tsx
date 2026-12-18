import { Clock, Map, MapPin, Navigation, Phone } from 'lucide-react';
import { RouteView, STUDIO_INFO } from '../data/studioData';

interface FooterProps {
  onNavigate: (view: RouteView, sectionId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer
      id="visit"
      className="bg-charcoal-black text-on-charcoal-black py-14 border-t border-charcoal-border"
    >
      <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-display text-2xl font-semibold text-on-charcoal-black">
              {STUDIO_INFO.brand}
            </span>
            <span className="font-body text-sm text-gold-text-dark">{STUDIO_INFO.subtitle}</span>
          </div>

          <div className="flex flex-col gap-2.5 pt-2">
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-gold-text-dark mt-1 shrink-0" aria-hidden="true" />
              <p className="font-body text-sm text-on-dark-variant leading-relaxed">
                {STUDIO_INFO.address}
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-gold-text-dark shrink-0" aria-hidden="true" />
              <a
                href={STUDIO_INFO.phoneHref}
                className="font-body text-sm text-on-charcoal-black hover:text-gold-text-dark tabular-nums transition-colors duration-150"
              >
                {STUDIO_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-gold-text-dark shrink-0" aria-hidden="true" />
              <p className="font-body text-sm text-on-dark-variant">{STUDIO_INFO.hours}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 pt-2 text-xs font-label text-on-dark-variant">
            <button
              type="button"
              onClick={() => onNavigate('home', 'top')}
              className="hover:text-gold-text-dark transition-colors duration-150 cursor-pointer"
            >
              Studio Home
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="hover:text-gold-text-dark transition-colors duration-150 cursor-pointer"
            >
              Service Menu &amp; Pricing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('academy')}
              className="hover:text-gold-text-dark transition-colors duration-150 cursor-pointer"
            >
              Makeup Academy
            </button>
          </div>
        </div>

        {/* Location Map Card */}
        <div className="lg:col-span-6">
          <div className="rounded-lg bg-charcoal-elevated border border-charcoal-border p-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-charcoal-black border border-champagne-gold text-gold-text-dark flex items-center justify-center shrink-0">
                <Map className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="flex flex-col">
                <span className="font-title text-base font-semibold text-on-charcoal-elevated">
                  {STUDIO_INFO.landmark}
                </span>
                <span className="font-body text-xs text-on-dark-variant">
                  {STUDIO_INFO.landmarkSub}
                </span>
              </div>
            </div>

            <a
              href={STUDIO_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-sm font-medium hover:bg-gold-hover transition-colors duration-150 w-full sm:w-auto self-start"
            >
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>Open in Google Maps</span>
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-5 mt-8 pt-6 border-t border-charcoal-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <p className="font-body text-xs text-on-dark-variant">
          © 2026 The Blush Salon &amp; Makeup Academy by Aditi. All rights reserved.
        </p>
        <p className="font-body text-xs text-on-dark-variant">Barasat, Kolkata - 700124</p>
      </div>
    </footer>
  );
}
