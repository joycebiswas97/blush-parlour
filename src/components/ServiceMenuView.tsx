import { useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Brush,
  Clock,
  Droplets,
  Scissors,
  Sparkles,
} from 'lucide-react';
import {
  RouteView,
  SERVICE_CATEGORIES,
  SERVICE_MENU_ITEMS,
  ServiceCategoryGroup,
} from '../data/studioData';

interface ServiceMenuViewProps {
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onOpenBooking: (preselectedItem?: string) => void;
}

type FilterOption = 'all' | ServiceCategoryGroup['id'];

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'hair', label: 'Hair & Spa' },
  { id: 'skin', label: 'Skin & Hydra Facial' },
  { id: 'bridal', label: 'Bridal & Party' },
  { id: 'grooming', label: 'Waxing & Grooming' },
];

function renderCategoryIcon(icon: ServiceCategoryGroup['icon']) {
  switch (icon) {
    case 'scissors':
      return <Scissors className="w-5 h-5 text-gold-text-light shrink-0" aria-hidden="true" />;
    case 'droplets':
      return <Droplets className="w-5 h-5 text-gold-text-light shrink-0" aria-hidden="true" />;
    case 'brush':
      return <Brush className="w-5 h-5 text-gold-text-light shrink-0" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5 text-gold-text-light shrink-0" aria-hidden="true" />;
  }
}

export function ServiceMenuView({ onNavigate, onOpenBooking }: ServiceMenuViewProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const handleFilterKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (idx + 1) % FILTER_TABS.length
          : (idx - 1 + FILTER_TABS.length) % FILTER_TABS.length;
      setActiveFilter(FILTER_TABS[nextIdx].id);
    }
  };

  const visibleCategories = SERVICE_CATEGORIES.filter(
    (cat) => activeFilter === 'all' || cat.id === activeFilter
  );

  return (
    <>
      {/* Page Intro Header */}
      <section className="bg-charcoal-black text-on-charcoal-black py-10 md:py-14 border-b border-charcoal-border">
        <div className="max-w-6xl mx-auto px-5 flex flex-col items-start gap-4">
          <button
            type="button"
            onClick={() => onNavigate('home', 'top')}
            className="inline-flex items-center gap-1.5 font-label text-xs text-gold-text-dark hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Studio Home</span>
          </button>

          <div className="inline-flex items-center gap-2 text-gold-text-dark font-label text-xs tracking-wide">
            <BadgeCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Transparent Pricing</span>
            <span aria-hidden="true">·</span>
            <span>Sterilized Tools</span>
          </div>

          <h1 className="font-display text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] font-semibold tracking-[-0.25px] md:tracking-[-0.5px] text-on-charcoal-black text-balance">
            Service Menu &amp; Pricing
          </h1>

          <p className="font-body text-base leading-relaxed text-on-dark-variant max-w-prose">
            Explore our complete unisex salon, hydra facial, and Indian bridal packages with clear durations and starting rates.
          </p>
        </div>
      </section>

      {/* Interactive Category Filter & Menu List */}
      <section className="bg-surface text-on-surface py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-5 flex flex-col gap-8">
          {/* Category Filter Tabs */}
          <div className="w-full">
            <div
              role="tablist"
              aria-label="Filter service menu by category"
              className="flex flex-wrap p-1 rounded-2xl md:rounded-full bg-blush-pink border border-outline-variant gap-1 w-full md:w-auto md:inline-flex"
            >
              {FILTER_TABS.map((tab, idx) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveFilter(tab.id)}
                    onKeyDown={(e) => handleFilterKeyDown(e, idx)}
                    className={`px-4 py-2 rounded-full font-label text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-charcoal-black text-on-charcoal-black'
                        : 'text-on-blush-pink hover:bg-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Filtered Category Sections */}
          <div className="flex flex-col gap-10">
            {visibleCategories.map((category) => {
              const items = SERVICE_MENU_ITEMS.filter((item) => item.category === category.id);
              return (
                <div key={category.id} className="flex flex-col gap-4">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-outline-variant">
                    <div className="flex items-center gap-2">
                      {renderCategoryIcon(category.icon)}
                      <h2 className="font-headline text-2xl font-semibold text-on-surface">
                        {category.title}
                      </h2>
                    </div>
                    <span className="font-label text-xs text-on-surface-variant tabular-nums">
                      {category.countLabel}
                    </span>
                  </div>

                  <div
                    className={`grid grid-cols-1 gap-4 ${
                      category.columns === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
                    }`}
                  >
                    {items.map((item) => {
                      const isCharcoal = item.variant === 'charcoal';
                      const isBlush = item.variant === 'blush';
                      return (
                        <article
                          key={item.id}
                          className={`p-6 rounded-2xl border flex flex-col justify-between gap-4 transition-colors duration-150 ${
                            isCharcoal
                              ? 'bg-charcoal-black text-on-charcoal-black border-champagne-gold'
                              : isBlush
                              ? 'bg-blush-tint border-outline-variant hover:border-champagne-gold'
                              : 'bg-surface border-outline-variant hover:border-champagne-gold'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex flex-col gap-1">
                              <h3
                                className={`font-title text-base font-semibold ${
                                  isCharcoal
                                    ? 'text-on-charcoal-black'
                                    : isBlush
                                    ? 'text-on-blush-tint'
                                    : 'text-on-surface'
                                }`}
                              >
                                {item.title}
                              </h3>
                              <p
                                className={`font-body text-sm leading-relaxed ${
                                  isCharcoal ? 'text-on-dark-variant' : 'text-on-surface-variant'
                                }`}
                              >
                                {item.description}
                              </p>
                            </div>
                            <span
                              className={`font-headline text-xl font-semibold tabular-nums shrink-0 ${
                                isCharcoal ? 'text-gold-text-dark' : 'text-gold-text-light'
                              }`}
                            >
                              {item.price}
                            </span>
                          </div>

                          <footer
                            className={`flex items-center justify-between pt-3 border-t ${
                              isCharcoal ? 'border-charcoal-border' : 'border-outline-variant'
                            }`}
                          >
                            <span
                              className={`inline-flex items-center gap-1.5 font-label text-xs tabular-nums ${
                                isCharcoal ? 'text-on-dark-variant' : 'text-on-surface-variant'
                              }`}
                            >
                              <Clock className="w-4 h-4" aria-hidden="true" />
                              {item.duration}
                            </span>
                            <button
                              type="button"
                              onClick={() => onOpenBooking(`${item.title} (${item.price})`)}
                              className={`inline-flex items-center gap-1 font-label text-sm font-medium hover:underline cursor-pointer ${
                                isCharcoal ? 'text-gold-text-dark' : 'text-gold-text-light'
                              }`}
                            >
                              <span>{item.ctaLabel}</span>
                              <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </button>
                          </footer>
                        </article>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
