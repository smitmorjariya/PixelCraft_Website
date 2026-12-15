import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, Globe, MapPin } from 'lucide-react';
import { TESTIMONIALS } from '../constants';
import {
  formatSlideCounter,
  formatSlideNumber,
  getNextSlideIndex,
  getPrevSlideIndex,
  getSlideDirection,
  hasClientFeedback,
} from '../utils/testimonialSlider';

gsap.registerPlugin(ScrollTrigger);

const slideVariants = {
  enter: (direction: 1 | -1) => ({
    x: direction * 36,
    opacity: 0,
    scale: 0.99,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: 1 | -1) => ({
    x: direction * -36,
    opacity: 0,
    scale: 0.99,
  }),
};

export default function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  const total = TESTIMONIALS.length;
  const activeItem = TESTIMONIALS[activeIndex] ?? TESTIMONIALS[0];
  const hasMultiple = total > 1;
  const hasQuote = activeItem ? hasClientFeedback(activeItem) : false;

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.testimonials-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 85%',
          once: true,
        },
      });

      gsap.to('.testimonials-ambient-orb', {
        y: -18,
        x: 12,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.8,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  if (!activeItem) return null;

  const handleNext = () => {
    if (!hasMultiple) return;
    const next = getNextSlideIndex(activeIndex, total);
    setDirection(1);
    setActiveIndex(next);
  };

  const handlePrev = () => {
    if (!hasMultiple) return;
    const prev = getPrevSlideIndex(activeIndex, total);
    setDirection(-1);
    setActiveIndex(prev);
  };

  const handleGoTo = (targetIndex: number) => {
    if (!hasMultiple || targetIndex === activeIndex) return;
    setDirection(getSlideDirection(activeIndex, targetIndex, total));
    setActiveIndex(targetIndex);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!hasMultiple) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    }
  };

  const showLogoImage = Boolean(activeItem.clientLogo) && !failedLogos[activeItem.id];
  const progressPercent = ((activeIndex + 1) / total) * 100;

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      aria-labelledby="testimonials-heading"
      className="relative py-20 md:py-28 md:pl-20 bg-bg border-t border-border overflow-hidden"
    >
      {/* Subtle Ambient Atmospheric Glows matching PixelCraft's existing palette */}
      <div
        aria-hidden="true"
        className="testimonials-ambient-orb pointer-events-none absolute -top-24 right-[8%] w-[360px] h-[360px] rounded-full bg-blue-600/[0.08] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="testimonials-ambient-orb pointer-events-none absolute bottom-0 left-[10%] w-[380px] h-[380px] rounded-full bg-purple-700/[0.08] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[260px] rounded-full bg-accent/[0.045] blur-[140px]"
      />

      <div className="container mx-auto px-6 sm:px-10 relative z-10">
        {/* Editorial Section Header */}
        <div className="testimonials-reveal mb-12 md:mb-14 space-y-6">
          <div>
            <span className="text-[11px] font-medium uppercase tracking-[0.28em] text-accent block mb-3">
              Client Showcase
            </span>
            <h2
              id="testimonials-heading"
              className="font-[900] italic uppercase tracking-[-0.045em] leading-[0.9] text-[clamp(2.25rem,6.5vw,5.25rem)] text-white"
            >
              Testimonials<span className="text-accent">.</span>
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2 border-t border-white/[0.06]">
            <p className="text-white/55 text-sm sm:text-base leading-relaxed max-w-lg">
              Completed client partnerships crafted with engineering precision. Genuine client perspectives are published here as feedback arrives.
            </p>

            {/* Slider Controls & Tabular Index */}
            <div className="flex items-center gap-4 shrink-0">
              <span
                className="font-mono text-xs tracking-[0.22em] text-white/45 tabular-nums select-none"
                aria-live="polite"
              >
                {formatSlideCounter(activeIndex, total)}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={!hasMultiple}
                  aria-label="Previous client testimonial"
                  className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    hasMultiple
                      ? 'border-white/15 bg-white/[0.03] text-white hover:border-accent hover:text-accent hover:bg-accent/10 cursor-pointer'
                      : 'border-white/[0.06] bg-white/[0.01] text-white/20 cursor-not-allowed pointer-events-none'
                  }`}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={!hasMultiple}
                  aria-label="Next client testimonial"
                  className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    hasMultiple
                      ? 'border-white/15 bg-white/[0.03] text-white hover:border-accent hover:text-accent hover:bg-accent/10 cursor-pointer'
                      : 'border-white/[0.06] bg-white/[0.01] text-white/20 cursor-not-allowed pointer-events-none'
                  }`}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Showcase Slider */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured client projects and testimonials"
          tabIndex={hasMultiple ? 0 : undefined}
          onKeyDown={handleKeyDown}
          className="testimonials-reveal focus-visible:outline-none"
        >
          <AnimatePresence mode="wait" custom={direction}>
            <motion.article
              key={activeItem.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
            >
              {/* Left Asymmetric Identity Pedestal */}
              <div className="group/card lg:col-span-5 relative overflow-hidden rounded-3xl lg:rounded-tr-[4.5rem] bg-white/[0.025] backdrop-blur-xl border border-white/[0.08] p-7 sm:p-9 flex flex-col justify-between transition-colors duration-300 hover:border-white/[0.16]">
                {/* Subtle luminous top hairline gradient */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-blue-500/35 via-accent/50 to-purple-500/35"
                />
                {/* Soft localized glow inside glass panel */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -left-20 w-56 h-56 rounded-full bg-blue-500/[0.09] blur-[70px]"
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4 mb-8">
                    {/* Authentic Client Logo Frame */}
                    <div className="w-20 h-20 sm:w-22 sm:h-22 rounded-2xl bg-white/[0.04] border border-white/[0.1] p-3.5 flex items-center justify-center shrink-0 shadow-[0_16px_40px_rgba(0,0,0,0.45)]">
                      {showLogoImage ? (
                        <img
                          src={activeItem.clientLogo}
                          alt={`${activeItem.clientName} company logo`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedLogos((prev) => ({ ...prev, [activeItem.id]: true }))
                          }
                          className="w-full h-full object-contain select-none"
                        />
                      ) : (
                        <div
                          aria-label={`${activeItem.clientName} logo placeholder`}
                          className="w-full h-full rounded-xl border border-dashed border-white/20 flex items-center justify-center text-white/35"
                        >
                          <Globe size={24} />
                        </div>
                      )}
                    </div>

                    <span className="font-mono text-xs tracking-[0.2em] text-white/35 tabular-nums pt-1">
                      {formatSlideNumber(activeIndex + 1)}
                    </span>
                  </div>

                  {/* Client & Business Identity */}
                  <div className="space-y-2">
                    <h3 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-white leading-none">
                      {activeItem.clientName}
                    </h3>
                    <p className="text-sm sm:text-base text-white/60 font-medium tracking-wide">
                      {activeItem.companyName}
                    </p>
                    {activeItem.location && (
                      <p className="inline-flex items-center gap-1.5 text-xs text-white/45 font-mono tracking-wide pt-0.5">
                        <MapPin size={13} aria-hidden="true" className="text-accent/80 shrink-0" />
                        <span>{activeItem.location}</span>
                      </p>
                    )}
                  </div>

                  {/* Clean Unboxed Project Details */}
                  <dl className="mt-8 pt-6 border-t border-white/[0.08] space-y-4 text-sm">
                    <div className="flex flex-col gap-1">
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-mono">
                        Project Scope
                      </dt>
                      <dd className="text-white/90 font-medium">
                        {activeItem.projectName}
                      </dd>
                    </div>

                    <div className="flex flex-col gap-1">
                      <dt className="text-[11px] uppercase tracking-[0.2em] text-white/40 font-mono">
                        Project Status
                      </dt>
                      <dd className="inline-flex items-center gap-2 text-accent font-medium transition-colors duration-200 group-hover/card:text-emerald-400">
                        <CheckCircle2 size={15} aria-hidden="true" className="shrink-0" />
                        <span>{activeItem.projectStatus}</span>
                        {activeItem.year && (
                          <>
                            <span aria-hidden="true" className="text-white/25">
                              ·
                            </span>
                            <span className="text-white/55 font-mono text-xs tabular-nums">
                              {activeItem.year}
                            </span>
                          </>
                        )}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Live Project Link */}
                {activeItem.liveUrl && (
                  <div className="relative z-10 mt-8 pt-6 border-t border-white/[0.06]">
                    <a
                      href={activeItem.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-3 px-5 py-3 rounded-xl border border-white/[0.12] bg-white/[0.03] text-xs font-bold uppercase tracking-[0.2em] text-white transition-colors duration-200 hover:border-accent/60 hover:bg-accent/10 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent whitespace-nowrap"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight
                        size={16}
                        aria-hidden="true"
                        className="transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  </div>
                )}
              </div>

              {/* Right Offset Asymmetric Story / Feedback Stage */}
              <div className="lg:col-span-7 lg:mt-6 relative overflow-hidden rounded-3xl lg:rounded-bl-[4.5rem] bg-gradient-to-br from-[#0e0e14]/95 via-[#0a0a0d]/95 to-[#0b0d14]/95 backdrop-blur-xl border border-white/[0.08] p-7 sm:p-9 lg:p-10 flex flex-col justify-between transition-colors duration-300 hover:border-white/[0.14]">
                {/* Subtle purple-blue corner light wash */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-purple-600/[0.11] blur-[90px]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-24 left-1/3 w-64 h-64 rounded-full bg-accent/[0.07] blur-[90px]"
                />

                {/* Top Editorial Metadata Row */}
                <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.07]">
                  <div className="flex items-center gap-2.5 text-xs text-white/50 font-medium">
                    <span className="text-white/80">Featured Completed Client</span>
                    <span aria-hidden="true" className="text-white/25">
                      ·
                    </span>
                    <span>{activeItem.projectName}</span>
                  </div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/35">
                    {hasQuote ? 'Verified Feedback' : 'Feedback Pending'}
                  </span>
                </div>

                {/* Central Feedback / Coming Soon Presentation */}
                <div className="relative z-10 my-7 sm:my-9">
                  <span
                    aria-hidden="true"
                    className="font-serif italic text-6xl sm:text-7xl leading-none text-accent/30 block -mb-3 select-none"
                  >
                    &ldquo;
                  </span>

                  {hasQuote ? (
                    <blockquote className="space-y-6">
                      <p className="font-serif italic text-2xl sm:text-3xl lg:text-[2.25rem] leading-[1.32] text-white text-balance">
                        {activeItem.feedback}
                      </p>
                      <footer className="flex items-center gap-4 pt-2">
                        {activeItem.clientPhoto && (
                          <img
                            src={activeItem.clientPhoto}
                            alt={activeItem.clientName}
                            referrerPolicy="no-referrer"
                            className="w-11 h-11 rounded-full object-cover border border-white/15"
                          />
                        )}
                        <div className="text-sm">
                          <span className="font-bold text-white block">
                            {activeItem.clientName}
                          </span>
                          <span className="text-white/50">
                            {activeItem.companyName}
                          </span>
                        </div>
                      </footer>
                    </blockquote>
                  ) : (
                    <div className="space-y-5">
                      <p className="font-serif italic text-3xl sm:text-4xl lg:text-[2.6rem] leading-[1.15] text-white/95 text-balance">
                        Client feedback coming soon.
                      </p>
                      <p className="text-sm sm:text-base text-white/55 leading-relaxed max-w-xl">
                        We recently completed the {activeItem.projectName.toLowerCase()} for{' '}
                        <span className="text-white/85 font-medium">
                          {activeItem.clientName} ({activeItem.companyName})
                        </span>
                        . Direct feedback from the client will be published in this space once received.
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Architectural Summary Row (Unboxed, Zero Clutter) */}
                <div className="relative z-10 pt-6 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-white/35 mb-1">
                      Client
                    </span>
                    <span className="text-sm font-semibold text-white">
                      {activeItem.clientName}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-white/35 mb-1">
                      Business
                    </span>
                    <span className="text-sm font-semibold text-white/85">
                      {activeItem.companyName}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-[0.2em] text-white/35 mb-1">
                      Delivery
                    </span>
                    <span className="text-sm font-semibold text-accent">
                      {activeItem.projectStatus}
                    </span>
                  </div>
                </div>
              </div>
            </motion.article>
          </AnimatePresence>

          {/* Subtle Slider Progress Rail & Future Slide Selectors */}
          <div className="mt-10 flex items-center justify-between gap-6">
            <div className="relative flex-1 h-px bg-white/[0.08] overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 via-accent to-purple-500"
                initial={false}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>

            {hasMultiple ? (
              <div className="flex items-center gap-2" role="tablist" aria-label="Select client testimonial">
                {TESTIMONIALS.map((item, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View ${item.clientName}`}
                      onClick={() => handleGoTo(idx)}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                        isActive ? 'w-8 bg-accent' : 'w-2 bg-white/20 hover:bg-white/40'
                      }`}
                    />
                  );
                })}
              </div>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/35 whitespace-nowrap">
                {activeItem.clientName} · {activeItem.projectStatus}
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
