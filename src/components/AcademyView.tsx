import { useState, type KeyboardEvent } from 'react';
import {
  ArrowLeft,
  Award,
  BadgeCheck,
  Clock,
  GraduationCap,
  Package,
  Sparkles,
  Users,
} from 'lucide-react';
import { ACADEMY_COURSES, AcademyCourse, RouteView } from '../data/studioData';
import { AcademyShowcaseVisual } from './AcademyShowcaseVisual';

interface AcademyViewProps {
  onNavigate: (view: RouteView, sectionId?: string) => void;
  onOpenBooking: (preselectedItem?: string) => void;
}

export function AcademyView({ onNavigate, onOpenBooking }: AcademyViewProps) {
  const [activeCourseId, setActiveCourseId] = useState<AcademyCourse['id']>('pro');

  const handleCourseKeyDown = (e: KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (idx + 1) % ACADEMY_COURSES.length
          : (idx - 1 + ACADEMY_COURSES.length) % ACADEMY_COURSES.length;
      setActiveCourseId(ACADEMY_COURSES[nextIdx].id);
    }
  };

  const activeCourse =
    ACADEMY_COURSES.find((c) => c.id === activeCourseId) ?? ACADEMY_COURSES[0];

  return (
    <>
      {/* Page Intro Hero */}
      <section className="bg-charcoal-black text-on-charcoal-black py-10 md:py-14 border-b border-charcoal-border">
        <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 flex flex-col items-start gap-4">
            <button
              type="button"
              onClick={() => onNavigate('home', 'top')}
              className="inline-flex items-center gap-1.5 font-label text-xs text-gold-text-dark hover:underline cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to Studio Home</span>
            </button>

            <div className="inline-flex items-center gap-2 text-gold-text-dark font-label text-xs tracking-wide">
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Certified Pro Training</span>
              <span aria-hidden="true">·</span>
              <span>Small Batches</span>
            </div>

            <h1 className="font-display text-[32px] leading-[40px] md:text-[48px] md:leading-[56px] font-semibold tracking-[-0.25px] md:tracking-[-0.5px] text-on-charcoal-black text-balance">
              Makeup Academy Courses &amp; Curriculum
            </h1>

            <p className="font-body text-base leading-relaxed text-on-dark-variant max-w-prose">
              Master international bridal artistry, skin science, and hair styling with hands-on live model practice personally mentored by Aditi.
            </p>
          </div>

          <div className="lg:col-span-5">
            <AcademyShowcaseVisual compact />
          </div>
        </div>
      </section>

      {/* Course Tracks & Curriculum Tabs */}
      <section className="bg-surface text-on-surface py-10 md:py-14">
        <div className="max-w-6xl mx-auto px-5 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-prose">
            <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.25px] text-on-surface text-balance">
              Choose Your Learning Track
            </h2>
            <p className="font-body text-sm leading-relaxed text-on-surface-variant">
              Select a course below to inspect the full module-by-module syllabus, batch duration, and fee structure.
            </p>
          </div>

          <div className="w-full">
            <div
              role="tablist"
              aria-label="Academy course tracks"
              className="flex flex-wrap p-1 rounded-2xl md:rounded-full bg-blush-pink border border-outline-variant gap-1 w-full md:w-auto md:inline-flex"
            >
              {ACADEMY_COURSES.map((course, idx) => {
                const isSelected = course.id === activeCourseId;
                return (
                  <button
                    key={course.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    tabIndex={isSelected ? 0 : -1}
                    onClick={() => setActiveCourseId(course.id)}
                    onKeyDown={(e) => handleCourseKeyDown(e, idx)}
                    className={`px-4 py-2.5 rounded-full font-label text-xs font-medium transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? 'bg-charcoal-black text-on-charcoal-black'
                        : 'text-on-blush-pink hover:bg-surface'
                    }`}
                  >
                    {course.tabLabel}
                  </button>
                );
              })}
            </div>

            {/* Active Course Panel */}
            <div role="tabpanel" className="mt-6 flex flex-col gap-6">
              {/* Course Summary Card */}
              <div className="rounded-3xl bg-charcoal-black text-on-charcoal-black border border-champagne-gold p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="flex flex-col gap-2">
                  <span className="font-label text-xs tracking-wider text-gold-text-dark">
                    {activeCourse.kicker}
                  </span>
                  <h3 className="font-headline text-2xl font-semibold text-on-charcoal-black">
                    {activeCourse.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <span className="inline-flex items-center gap-1.5 font-label text-xs text-on-dark-variant tabular-nums">
                      <Clock className="w-4 h-4 text-gold-text-dark" aria-hidden="true" />
                      {activeCourse.duration}
                    </span>
                    {activeCourse.batchSize && (
                      <span className="inline-flex items-center gap-1.5 font-label text-xs text-on-dark-variant tabular-nums">
                        <Users className="w-4 h-4 text-gold-text-dark" aria-hidden="true" />
                        {activeCourse.batchSize}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1.5 font-label text-xs text-on-dark-variant">
                      <Award className="w-4 h-4 text-gold-text-dark" aria-hidden="true" />
                      {activeCourse.certification}
                    </span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end gap-2.5 shrink-0">
                  <div className="flex flex-col md:items-end">
                    <span className="font-label text-xs text-on-dark-variant">
                      {activeCourse.feeLabel}
                    </span>
                    <span className="font-headline text-[28px] md:text-[36px] font-semibold text-gold-text-dark tabular-nums leading-tight">
                      {activeCourse.fee}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenBooking(`${activeCourse.title} (${activeCourse.fee})`)
                    }
                    className="inline-flex items-center justify-center px-5 py-3 rounded-full bg-champagne-gold text-on-champagne-gold font-label text-sm font-medium hover:bg-gold-hover transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    Enquire for Next Batch
                  </button>
                </div>
              </div>

              {/* Curriculum Modules */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeCourse.modules.map((mod) => (
                  <article
                    key={mod.title}
                    className="p-6 rounded-2xl bg-surface border border-outline-variant flex flex-col gap-2"
                  >
                    <span className="font-label text-xs font-medium text-gold-text-light">
                      {mod.period}
                    </span>
                    <h4 className="font-headline text-xl font-semibold text-on-surface">
                      {mod.title}
                    </h4>
                    <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                      {mod.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Perks */}
      <section className="bg-blush-pink text-on-blush-pink py-14">
        <div className="max-w-6xl mx-auto px-5 flex flex-col gap-6">
          <h2 className="font-headline text-[28px] leading-[36px] md:text-[36px] md:leading-[44px] font-semibold tracking-[-0.25px] text-on-blush-pink text-balance">
            Why Train at The Blush Academy
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="h-full p-6 rounded-2xl bg-surface border border-outline-variant flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-blush-pink text-gold-text-light flex items-center justify-center">
                <Sparkles className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                100% Practical Live Models
              </h3>
              <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                Every student practices on real skin tones and textures rather than just watching demos.
              </p>
            </article>

            <article className="h-full p-6 rounded-2xl bg-surface border border-outline-variant flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-blush-pink text-gold-text-light flex items-center justify-center">
                <Package className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                Pro Studio Kit Access
              </h3>
              <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                Train with MAC, Huda Beauty, NARS, and Kryolan products provided during studio hours.
              </p>
            </article>

            <article className="h-full p-6 rounded-2xl bg-surface border border-outline-variant flex flex-col gap-3">
              <div className="w-10 h-10 rounded-full bg-blush-pink text-gold-text-light flex items-center justify-center">
                <BadgeCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-xl font-semibold text-on-surface">
                Internship &amp; Placement
              </h3>
              <p className="font-body text-sm leading-relaxed text-on-surface-variant">
                Top graduates assist Aditi during peak Kolkata bridal seasons to build real-world speed.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
