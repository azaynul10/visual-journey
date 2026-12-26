import { useRef, useState } from 'react';
import SectionHeading from './SectionHeading';
import Icon from './Icon';

const SWIPE_THRESHOLD = 50;

const slides = [
  {
    id: 'grok-build-stripe',
    role: 'Organizer',
    title: 'Stripe × SpaceX — Grok Build Meetup Dhaka',
    meta: 'Dec 18, 2026 · Meetup · AI Builders',
    description: 'Organized a hands-on builder meetup where developers coded side by side with Grok Build and swapped AI-agent workflows, alongside a Stripe community session on the payment challenges facing builders in Bangladesh.',
    tags: ['Event Leadership', 'AI Engineering', 'Grok', 'Stripe'],
    accent: '#a855f7',
    image: '/images/community/grok-build-stripe-dhaka-2026.webp',
    width: 1170,
    height: 658,
    alt: 'Speaker presenting on global payments to a full café of developers at the Stripe and SpaceX Grok Build Meetup in Dhaka, Bangladesh.',
  },
  {
    id: 'figma-ai-demo-night',
    role: 'Speaker · Cognition Devin Ambassador',
    title: 'Friends of Figma Dhaka — AI Demo Night',
    meta: 'Dec 18, 2026 · Dhaka',
    description: "Delivered a live, no-slides technical demo showcasing practical AI engineering workflows, prompts, and agentic prototyping to Dhaka's designers and builders.",
    tags: ['Public Speaking', 'Live AI Demo', 'Agentic Workflows'],
    accent: '#0acf83',
    image: '/images/community/figma-ai-demo-night-dhaka-2026.webp',
    width: 1080,
    height: 608,
    alt: 'Friends of Figma Dhaka event card for AI Demo Night: live demos, Q&A and networking on AI design workflows.',
    cta: {
      label: 'View Event Details',
      url: 'https://friends.figma.com/events/details/figma-dhaka-presents-ai-demo-night/',
    },
  },
  {
    id: 'aws-student-community-day',
    role: 'Co-Organizer · Alumni Lead',
    title: 'AWS Student Community Day Dhaka 2026',
    meta: 'Dec 19, 2026 · BRAC University · AWS SBG × ROBU',
    description: 'Co-organized alongside AWS Student Builder Group (BRACU) and BRAC University Robotics Club (ROBU). Led cross-club partnerships, speaker curation, stage hosting, interactive technical quizzes, and attendee swag logistics.',
    tags: ['AWS Community', 'Event Operations', 'Partnerships'],
    accent: '#FF9900',
    image: '/images/community/aws-student-community-day-dhaka-2026.webp',
    width: 1600,
    height: 900,
    alt: 'Zaynul Abedin Miah handing AWS swag to a quiz winner on stage at AWS Student Community Day Dhaka 2026, BRAC University, as the audience applauds.',
  },
];

export default function EventSpotlight() {
  const [active, setActive] = useState(0);
  // Bumped on every manual selection so the progress bar restarts, even on the current tab.
  const [run, setRun] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [touching, setTouching] = useState(false);
  const [focused, setFocused] = useState(false);
  const [stopped, setStopped] = useState(false);
  const touchStart = useRef(null);
  const tabRefs = useRef([]);

  const paused = hovered || touching || focused || stopped;

  const goTo = (index) => {
    const next = (index + slides.length) % slides.length;
    setActive(next);
    setRun((n) => n + 1);
    return next;
  };

  const onKeyDown = (event) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    const next = goTo(active + (event.key === 'ArrowRight' ? 1 : -1));
    if (event.target.getAttribute('role') === 'tab') tabRefs.current[next]?.focus();
  };

  const onTouchStart = (event) => {
    const { clientX, clientY } = event.touches[0];
    touchStart.current = { x: clientX, y: clientY };
    setTouching(true);
  };

  const onTouchEnd = (event) => {
    setTouching(false);
    if (!touchStart.current) return;
    const { clientX, clientY } = event.changedTouches[0];
    const dx = clientX - touchStart.current.x;
    const dy = clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > SWIPE_THRESHOLD && Math.abs(dx) > Math.abs(dy)) goTo(active + (dx < 0 ? 1 : -1));
  };

  const controlClass = 'inline-flex items-center justify-center w-11 h-11 rounded-full border border-white/15 text-white hover:bg-white/10 transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300';

  return (
    <section
      className="mb-12"
      aria-labelledby="event-spotlight-heading"
      aria-roledescription="carousel"
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(e) => setFocused(e.target.matches(':focus-visible'))}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
      onKeyDown={onKeyDown}
    >
      <div className="flex items-center justify-between gap-4 mb-4">
        <SectionHeading id="event-spotlight-heading" bar="bg-[#FF9900]" className="text-xl font-bold flex items-center gap-3">
          Event Spotlight
        </SectionHeading>
        <div className="flex gap-2 shrink-0">
          <button type="button" className={controlClass} onClick={() => goTo(active - 1)} aria-label="Previous event">
            <Icon name="arrow-left" />
          </button>
          <button
            type="button"
            className={`${controlClass} motion-reduce:hidden`}
            onClick={() => setStopped((s) => !s)}
            aria-label={stopped ? 'Resume slideshow' : 'Pause slideshow'}
          >
            {stopped ? <Icon name="play" /> : (
              <span className="flex gap-1" aria-hidden="true">
                <span className="w-1 h-3.5 bg-current rounded-sm" />
                <span className="w-1 h-3.5 bg-current rounded-sm" />
              </span>
            )}
          </button>
          <button type="button" className={controlClass} onClick={() => goTo(active + 1)} aria-label="Next event">
            <Icon name="arrow-right" />
          </button>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#0f0f23]/60 overflow-hidden">
        {/* Slides share one grid cell, so the tallest sets the height and nothing shifts. */}
        <div
          className="grid touch-pan-y"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          onTouchCancel={() => setTouching(false)}
        >
          {slides.map((slide, i) => (
            <article
              key={slide.id}
              id={`spotlight-panel-${slide.id}`}
              role="tabpanel"
              aria-labelledby={`spotlight-tab-${slide.id}`}
              inert={i !== active}
              className={`[grid-area:1/1] min-w-0 transition-all duration-500 ease-out motion-reduce:transition-none ${
                i === active ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 invisible'
              }`}
            >
              <div className="aspect-video bg-black/30 overflow-hidden">
                <img
                  src={slide.image}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 sm:p-6">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 mb-3">
                  <span
                    className="px-3 py-1 rounded-full text-xs font-bold border"
                    style={{ color: slide.accent, borderColor: `${slide.accent}66`, backgroundColor: `${slide.accent}1a` }}
                  >
                    {slide.role}
                  </span>
                  <span className="text-xs text-gray-400">{slide.meta}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-white leading-snug mb-2">{slide.title}</h3>
                <p className="text-sm text-gray-200 leading-relaxed mb-4">{slide.description}</p>
                <div className="flex flex-wrap items-center gap-2">
                  {slide.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-md text-xs text-gray-300 bg-white/5 border border-white/10">{tag}</span>
                  ))}
                  {slide.cta && (
                    <a
                      href={slide.cta.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center min-h-[44px] px-4 rounded-lg text-xs font-bold border border-white/15 text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300 sm:ml-auto"
                    >
                      {slide.cta.label} <span aria-hidden="true" className="ml-1">↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div role="tablist" aria-label="Choose an event" className="grid sm:grid-cols-3 border-t border-white/10">
          {slides.map((slide, i) => (
            <button
              key={slide.id}
              ref={(el) => { tabRefs.current[i] = el; }}
              type="button"
              role="tab"
              id={`spotlight-tab-${slide.id}`}
              aria-controls={`spotlight-panel-${slide.id}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => goTo(i)}
              className={`relative min-h-[52px] px-4 py-3 text-left text-xs font-medium leading-snug transition-colors motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-cyan-300 ${
                i === active ? 'text-white bg-white/5' : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {slide.title}
              <span className="absolute inset-x-0 top-0 h-0.5 bg-white/10" aria-hidden="true">
                {i === active && (
                  <span
                    key={run}
                    data-testid="spotlight-progress"
                    className="spotlight-progress block h-full"
                    style={{ backgroundColor: slide.accent, animationPlayState: paused ? 'paused' : 'running' }}
                    onAnimationEnd={() => goTo(active + 1)}
                  />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
