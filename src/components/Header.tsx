import { useState } from 'react';
import { CalendarCheck, Menu, X } from 'lucide-react';
import { RouteView } from '../data/studioData';

interface HeaderProps {
  currentView: RouteView;
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onOpenBooking: (preselectedItem?: string) => void;
  savedBookingsCount: number;
  onOpenBookingsDrawer: () => void;
}

export function Header({
  currentView,
  onNavigate,
  onOpenBooking,
  savedBookingsCount,
  onOpenBookingsDrawer,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (view: RouteView, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-charcoal-black text-on-charcoal-black border-b border-charcoal-border">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between gap-4 md:gap-8">
        {/* Brand Zone */}
        <button
          type="button"
          onClick={() => handleNavClick('home', 'top')}
          className="flex flex-col items-start text-left min-w-0 shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-gold rounded-sm cursor-pointer"
        >
          <span className="font-display text-xl text-on-charcoal-black tracking-wide leading-tight whitespace-nowrap">
            THE BLUSH
          </span>
          <span className="font-body text-xs text-gold-text-dark whitespace-nowrap hidden sm:block">
            Salon &amp; Makeup Academy by Aditi
          </span>
        </button>

        {/* Desktop Nav Links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => handleNavClick('services')}
            aria-current={currentView === 'services' ? 'page' : undefined}
            className={`font-label text-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-gold rounded-sm ${
              currentView === 'services'
                ? 'text-gold-text-dark underline underline-offset-8 decoration-champagne-gold'
                : 'text-on-dark-variant hover:text-gold-text-dark'
            }`}
          >
            Services
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('academy')}
            aria-current={currentView === 'academy' ? 'page' : undefined}
            className={`font-label text-sm whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-gold rounded-sm ${
              currentView === 'academy'
                ? 'text-gold-text-dark underline underline-offset-8 decoration-champagne-gold'
                : 'text-on-dark-variant hover:text-gold-text-dark'
            }`}
          >
            Academy
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('home', 'gallery')}
            className="font-label text-sm text-on-dark-variant hover:text-gold-text-dark whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-gold rounded-sm"
          >
            Gallery
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('home', 'reviews')}
            className="font-label text-sm text-on-dark-variant hover:text-gold-text-dark whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-gold rounded-sm"
          >
            Reviews
          </button>

          <button
            type="button"
            onClick={() => handleNavClick(currentView, 'visit')}
            className="font-label text-sm text-on-dark-variant hover:text-gold-text-dark whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-gold rounded-sm"
          >
            Visit Us
          </button>
        </nav>

        {/* Action Zone */}
        <div className="flex items-center gap-2.5 shrink-0">
          {savedBookingsCount > 0 && (
            <button
              type="button"
              onClick={onOpenBookingsDrawer}
              aria-label={`View ${savedBookingsCount} saved booking requests`}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full border border-charcoal-border text-gold-text-dark hover:border-champagne-gold text-xs font-label whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4" aria-hidden="true" />
              <span className="tabular-nums">{savedBookingsCount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenBooking()}
            className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-sm font-medium hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold"
          >
            Book Now
          </button>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-charcoal-border text-on-charcoal-black hover:border-champagne-gold transition-colors duration-150 cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Nav */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="md:hidden bg-charcoal-elevated border-t border-charcoal-border px-5 py-4"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleNavClick('services')}
              className={`py-2.5 text-left font-label text-sm cursor-pointer ${
                currentView === 'services'
                  ? 'text-gold-text-dark font-semibold'
                  : 'text-on-charcoal-elevated hover:text-gold-text-dark'
              }`}
            >
              Services &amp; Pricing
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('academy')}
              className={`py-2.5 text-left font-label text-sm cursor-pointer ${
                currentView === 'academy'
                  ? 'text-gold-text-dark font-semibold'
                  : 'text-on-charcoal-elevated hover:text-gold-text-dark'
              }`}
            >
              Makeup Academy
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'gallery')}
              className="py-2.5 text-left font-label text-sm text-on-charcoal-elevated hover:text-gold-text-dark cursor-pointer"
            >
              Gallery
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('home', 'reviews')}
              className="py-2.5 text-left font-label text-sm text-on-charcoal-elevated hover:text-gold-text-dark cursor-pointer"
            >
              Reviews
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(currentView, 'visit')}
              className="py-2.5 text-left font-label text-sm text-on-charcoal-elevated hover:text-gold-text-dark cursor-pointer"
            >
              Visit Us
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
