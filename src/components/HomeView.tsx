import { useState, type KeyboardEvent } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  Brush,
  Droplets,
  Gem,
  MessageCircle,
  PartyPopper,
  Scissors,
  Shirt,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLIENT_REVIEWS,
  HOME_BRIDAL_SERVICES,
  HOME_SALON_SERVICES,
  HomeServiceCard,
  PORTFOLIO_ITEMS,
  PortfolioItem,
  RouteView,
} from '../data/studioData';
import { AcademyShowcaseVisual } from './AcademyShowcaseVisual';

interface HomeViewProps {
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onOpenBooking: (preselectedItem?: string) => void;
  onSelectPortfolio: (item: PortfolioItem) => void;
}

function renderServiceIcon(icon: HomeServiceCard['icon']) {
  switch (icon) {
    case 'scissors':
      return <Scissors className="w-5 h-5" aria-hidden="true" />;
    case 'spa':
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
    case 'droplets':
      return <Droplets className="w-5 h-5" aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className="w-5 h-5" aria-hidden="true" />;
    case 'brush':
      return <Brush className="w-5 h-5" aria-hidden="true" />;
    case 'gem':
      return <Gem className="w-5 h-5" aria-hidden="true" />;
    case 'celebration':
      return <PartyPopper className="w-5 h-5" aria-hidden="true" />;
    case 'draping':
      return <Shirt className="w-5 h-5" aria-hidden="true" />;
  }
}

export function HomeView({ onNavigate, onOpenBooking, onSelectPortfolio }: HomeViewProps) {
  const [activeServiceTab, setActiveServiceTab] = useState<'salon' | 'bridal'>('salon');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedGalleryIds, setFailedGalleryIds] = useState<Record<string, boolean>>({});

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, current: 'salon' | 'bridal') => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveServiceTab(current === 'salon' ? 'bridal' : 'salon');
    }
  };

  const activeServices = activeServiceTab === 'salon' ? HOME_SALON_SERVICES : HOME_BRIDAL_SERVICES;

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-charcoal-black text-on-charcoal-black overflow-hidden">
        <div className="max-w-6xl mx-auto px-5 py-10 md:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-6 z-10">
            <div className="inline-flex items-center gap-2 text-gold-text-dark font-label text-xs tracking-wide">
              <Star className="w-3.5 h-3.5 fill-champagne-gold text-champagne-gold shrink-0" aria-hidden="true" />
              <span className="tabular-nums">5.0 ★ (422 Google Reviews)</span>
              <span aria-hidden="true">·</span>
              <span>Barasat&apos;s Trusted Studio</span>
            </div>

            <h1 className="font-display text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] font-semibold tracking-[-0.25px] md:tracking-[-0.5px] text-on-charcoal-black text-balance">
              Luxury Salon, Bridal Artistry &amp; Certified Makeup Academy
            </h1>

            <p className="font-body text-base leading-relaxed text-on-dark-variant max-w-prose">
              Experience bespoke Indian bridal transformations, hygienic hydra facials, and modern unisex hair care crafted by Aditi and her certified studio team.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a
                href={buildWhatsAppUrl(
                  'Hello Aditi, I want to book a salon or bridal consultation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-sm font-medium hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Book on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-champagne-gold text-gold-text-dark bg-charcoal-black font-label text-sm font-medium hover:bg-charcoal-elevated transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>Explore Services</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-charcoal-border bg-charcoal-elevated">
              {heroImgFailed ? (
                <div className="w-full aspect-[4/3] bg-charcoal-elevated flex flex-col items-center justify-center p-8 text-center gap-3">
                  <Brush className="w-8 h-8 text-champagne-gold" aria-hidden="true" />
                  <p className="font-display text-xl text-on-charcoal-black">
                    Signature Bengali Bridal Artistry
                  </p>
                  <p className="font-body text-xs text-on-dark-variant max-w-xs">
                    HD &amp; Airbrush Bridal Looks crafted by Aditi in Barasat.
                  </p>
                </div>
              ) : (
                <img
                  src="/src/assets/images/hero_bridal_studio_1797435106431.jpg"
                  alt="Indian bride with luminous bridal makeup in warm champagne studio lighting at The Blush"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full aspect-[4/3] object-cover"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Curated Services Section */}
      <section id="services" className="bg-surface text-on-surface py-14">
        <div className="max-w-6xl mx-auto px-5 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-prose">
              <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.25px] text-on-surface text-balance">
                Curated Salon &amp; Bridal Services
              </h2>
              <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                From everyday unisex hair and skin rituals to signature Bengali bridal artistry, every service uses sterilized tools and genuine luxury products.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="self-start md:self-auto inline-flex items-center gap-1.5 font-label text-sm font-medium text-gold-text-light hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Full Menu &amp; Pricing</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="w-full">
            <div
              role="tablist"
              aria-label="Service categories"
              className="inline-flex flex-wrap p-1 rounded-full bg-blush-pink border border-outline-variant gap-1"
            >
              <button
                type="button"
                role="tab"
                id="tab-salon"
                aria-selected={activeServiceTab === 'salon'}
                tabIndex={activeServiceTab === 'salon' ? 0 : -1}
                onClick={() => setActiveServiceTab('salon')}
                onKeyDown={(e) => handleTabKeyDown(e, 'salon')}
                className={`px-5 py-2.5 rounded-full font-label text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  activeServiceTab === 'salon'
                    ? 'bg-charcoal-black text-on-charcoal-black'
                    : 'text-on-blush-pink hover:bg-surface'
                }`}
              >
                Salon &amp; Skin
              </button>
              <button
                type="button"
                role="tab"
                id="tab-bridal"
                aria-selected={activeServiceTab === 'bridal'}
                tabIndex={activeServiceTab === 'bridal' ? 0 : -1}
                onClick={() => setActiveServiceTab('bridal')}
                onKeyDown={(e) => handleTabKeyDown(e, 'bridal')}
                className={`px-5 py-2.5 rounded-full font-label text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                  activeServiceTab === 'bridal'
                    ? 'bg-charcoal-black text-on-charcoal-black'
                    : 'text-on-blush-pink hover:bg-surface'
                }`}
              >
                Bridal &amp; Party Makeup
              </button>
            </div>

            <div
              role="tabpanel"
              aria-labelledby={activeServiceTab === 'salon' ? 'tab-salon' : 'tab-bridal'}
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch"
            >
              {activeServices.map((service) => (
                <article
                  key={service.id}
                  className="h-full p-6 rounded-2xl bg-surface border border-outline-variant flex flex-col justify-between gap-4 hover:border-champagne-gold transition-colors duration-150"
                >
                  <div className="flex flex-col gap-2.5">
                    <div className="w-10 h-10 rounded-full bg-blush-pink text-gold-text-light flex items-center justify-center">
                      {renderServiceIcon(service.icon)}
                    </div>
                    <h3 className="font-headline text-xl font-semibold text-on-surface">
                      {service.title}
                    </h3>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      {service.description}
                    </p>
                  </div>

                  <footer className="flex items-center justify-between gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => onOpenBooking(service.title)}
                      className="inline-flex items-center gap-1.5 font-label text-sm font-medium text-gold-text-light hover:underline cursor-pointer"
                    >
                      <span>Enquire</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onNavigate('services')}
                      className="font-label text-xs text-on-surface-variant hover:text-on-surface transition-colors duration-150 cursor-pointer"
                    >
                      View rates
                    </button>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Makeup Academy Highlight Banner */}
      <section id="academy" className="bg-charcoal-black text-on-charcoal-black py-14">
        <div className="max-w-6xl mx-auto px-5">
          <div className="rounded-3xl bg-charcoal-elevated border border-champagne-gold p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-4">
              <div className="inline-flex items-center gap-2 text-gold-text-dark font-label text-xs tracking-wide">
                <span>Certified Pro Training</span>
                <span aria-hidden="true">·</span>
                <span>Barasat</span>
              </div>

              <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.25px] text-on-charcoal-elevated text-balance">
                Learn From the Best — Makeup Academy by Aditi
              </h2>

              <p className="font-body text-sm leading-relaxed text-on-dark-variant max-w-prose">
                Launch your career as a confident makeup artist or master your own everyday look with small-batch, live-model mentoring directly under Aditi.
              </p>

              <ul className="flex flex-col gap-2.5 w-full pt-1">
                <li className="flex items-center gap-2.5">
                  <BadgeCheck className="w-4 h-4 text-gold-text-dark shrink-0" aria-hidden="true" />
                  <span className="font-body text-sm text-on-charcoal-elevated">
                    Hands-on bridal &amp; self-grooming courses
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <BadgeCheck className="w-4 h-4 text-gold-text-dark shrink-0" aria-hidden="true" />
                  <span className="font-body text-sm text-on-charcoal-elevated">
                    International-standard techniques &amp; skin prep
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <BadgeCheck className="w-4 h-4 text-gold-text-dark shrink-0" aria-hidden="true" />
                  <span className="font-body text-sm text-on-charcoal-elevated">
                    Industry-recognized completion certification
                  </span>
                </li>
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenBooking('Pro Bridal & HD Artistry Diploma (₹24,999)')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-sm font-medium hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Enquire for Next Batch</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('academy')}
                  className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-full border border-charcoal-border text-gold-text-dark hover:border-champagne-gold font-label text-sm font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Curriculum</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <AcademyShowcaseVisual compact />
            </div>
          </div>
        </div>
      </section>

      {/* Studio & Bridal Portfolio Gallery */}
      <section id="gallery" className="bg-surface text-on-surface py-14">
        <div className="max-w-6xl mx-auto px-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2 max-w-prose">
            <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.25px] text-on-surface text-balance">
              Studio &amp; Bridal Portfolio
            </h2>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant">
              A glimpse into our signature bridal makeovers, floral hair artistry, and glowing skin rituals. Select any look to inspect details or book.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {PORTFOLIO_ITEMS.map((item) => {
              const showCustomVisual = !item.imageSrc || failedGalleryIds[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectPortfolio(item)}
                  className="group relative rounded-2xl overflow-hidden border border-outline-variant bg-blush-tint text-left hover:border-champagne-gold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-champagne-gold cursor-pointer"
                >
                  {showCustomVisual ? (
                    <div
                      className={`w-full aspect-square p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden ${
                        item.lookbookMotif === 'party-draping'
                          ? 'bg-charcoal-black text-on-charcoal-black'
                          : 'bg-blush-pink text-on-blush-pink'
                      }`}
                    >
                      <svg
                        viewBox="0 0 240 240"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="pointer-events-none absolute inset-0 w-full h-full opacity-25"
                        aria-hidden="true"
                      >
                        {item.lookbookMotif === 'party-draping' ? (
                          <>
                            <path
                              d="M40 200C78 135 128 86 202 46"
                              stroke="#D4AF37"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M65 212C102 152 148 106 215 68"
                              stroke="#E9C349"
                              strokeWidth="1"
                              strokeDasharray="4 4"
                            />
                            <circle cx="176" cy="64" r="24" stroke="#D4AF37" strokeWidth="1" />
                          </>
                        ) : (
                          <>
                            <path
                              d="M36 184C84 166 122 104 198 52"
                              stroke="#735C00"
                              strokeWidth="1.5"
                            />
                            <path
                              d="M44 204C98 182 138 122 208 74"
                              stroke="#735C00"
                              strokeWidth="1"
                              strokeDasharray="3 4"
                            />
                            <circle cx="164" cy="84" r="26" stroke="#735C00" strokeWidth="1" />
                          </>
                        )}
                      </svg>

                      <div className="relative z-10 flex items-center justify-between gap-2">
                        <span
                          className={`font-label text-xs tracking-wide ${
                            item.lookbookMotif === 'party-draping'
                              ? 'text-gold-text-dark'
                              : 'text-gold-text-light'
                          }`}
                        >
                          {item.category}
                        </span>
                        <span
                          className={`font-label text-xs tabular-nums ${
                            item.lookbookMotif === 'party-draping'
                              ? 'text-on-dark-variant'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {item.startingPrice}
                        </span>
                      </div>

                      <div className="relative z-10 flex flex-col gap-1.5">
                        <h3 className="font-headline text-lg sm:text-xl font-semibold leading-snug">
                          {item.title}
                        </h3>
                        <p
                          className={`font-body text-xs leading-relaxed line-clamp-2 ${
                            item.lookbookMotif === 'party-draping'
                              ? 'text-on-dark-variant'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {item.caption}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full aspect-square">
                      <img
                        src={item.imageSrc}
                        alt={item.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedGalleryIds((prev) => ({ ...prev, [item.id]: true }))
                        }
                        className="w-full h-full object-cover transition-transform duration-200 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-3.5 sm:p-4 flex items-end justify-between gap-2">
                        <div className="min-w-0">
                          <p className="font-label text-[11px] text-gold-text-dark truncate">
                            {item.category}
                          </p>
                          <p className="font-title text-xs sm:text-sm font-semibold text-white truncate">
                            {item.title}
                          </p>
                        </div>
                        <span className="font-label text-xs text-white/90 tabular-nums shrink-0">
                          {item.startingPrice}
                        </span>
                      </div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Client Reviews Section */}
      <section id="reviews" className="bg-blush-pink text-on-blush-pink py-14">
        <div className="max-w-6xl mx-auto px-5 flex flex-col gap-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="inline-flex items-center gap-1.5 text-gold-text-light font-label text-xs font-medium">
                <Star className="w-3.5 h-3.5 fill-champagne-gold text-champagne-gold" aria-hidden="true" />
                <span className="tabular-nums">5.0 ★ Rating on Google</span>
              </div>

              <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.25px] text-on-blush-pink text-balance">
                Loved by 422+ Clients in Barasat
              </h2>
            </div>

            <p className="font-body text-sm leading-relaxed text-on-surface-variant max-w-sm">
              Trusted for spotless hygiene, transparent pricing, and warm personal care.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {CLIENT_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="h-full p-6 rounded-2xl bg-surface border border-outline-variant flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center gap-1 text-gold-text-light" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-champagne-gold text-champagne-gold"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <footer className="flex items-center justify-between pt-3 border-t border-outline-variant gap-2">
                  <span className="font-title text-sm font-semibold text-on-surface">
                    {review.author}
                  </span>
                  <span className="font-label text-xs text-on-surface-variant">
                    {review.service}
                  </span>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
