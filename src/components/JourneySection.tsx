import {useEffect, useRef, useState} from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {JOURNEY_DATA} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';
import {WATER_EASE} from './WaterElements';

// x (viewBox 0..200) of the river at height y (viewBox 0..1000)
const SEGMENTS = [
  [0, 100, 148, 52, 100, 140, 260, 400],
  [400, 100, 148, 52, 100, 540, 660, 800],
  [800, 100, 122, 108, 100, 860, 920, 985],
];
function riverX(y: number) {
  const [y0, x0, x1, x2, x3, y1, y2, y3] =
    SEGMENTS.find((s) => y <= s[7]) ?? SEGMENTS[2];
  const at = (t: number, a: number, b: number, c: number, d: number) =>
    (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t ** 2 * c + t ** 3 * d;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (at(mid, y0, y1, y2, y3) < y) lo = mid;
    else hi = mid;
  }
  return at(lo, x0, x1, x2, x3);
}

export function JourneySection() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: containerRef,
    offset: ['start 72%', 'end 65%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // River widens progressively along downstream milestones (2px -> 6px -> 12px stacked strokes)
  const midWidthProgress = useTransform(smoothProgress, [0.22, 0.85], [0, 1]);
  const wideWidthProgress = useTransform(smoothProgress, [0.48, 0.96], [0, 1]);

  // Track which milestone is closest to viewport center for focus opacity
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.05,
      },
    );

    itemRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Keep each desktop dot on the curve, whatever the card heights are
  const [dotOffsets, setDotOffsets] = useState<number[]>([]);
  useEffect(() => {
    const box = containerRef.current;
    if (!box) return;
    const place = () => {
      const desktop = window.matchMedia('(min-width: 1024px)').matches;
      setDotOffsets(
        itemRefs.current.map((li) => {
          if (!desktop || !li) return 0;
          // dot centre = li top + top-5 (20px) + half of 16px
          const y = ((li.offsetTop + li.parentElement!.offsetTop + 28) / box.offsetHeight) * 1000;
          return (riverX(y) - 100) * 0.9; // the svg is 180px for 200 units
        }),
      );
    };
    place();
    const resize = new ResizeObserver(place);
    resize.observe(box);
    return () => resize.disconnect();
  }, []);

  const riverPathDesktop =
    'M 100,0 C 148,140 52,260 100,400 C 148,540 52,660 100,800';
  const futureTailDesktop = 'M 100,800 C 122,860 108,920 100,985';

  return (
    <section id="hanh-trinh" className="section-serenity bg-[#F5FAFC] overflow-x-clip">
      <div className="container-serenity">
        {/* Heading */}
        <div className="max-w-[680px] mb-16 lg:mb-24">
          <motion.p
            initial={shouldReduceMotion ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, ease: WATER_EASE}}
            className="text-[13px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#256D9C] mb-3"
          >
            Hành trình
          </motion.p>
          <motion.h2
            initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.08, ease: WATER_EASE}}
            className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[1.2] text-[#123B5D] py-[0.1em]"
          >
            Những bước nối tiếp nhau
          </motion.h2>
        </div>

        {/* S-curve river + alternating milestones */}
        <div ref={containerRef} className="relative">
          {/* Desktop centered S-curve SVG river */}
          <svg
            viewBox="0 0 200 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[180px] h-full pointer-events-none"
          >
            {/* Subtle guide track */}
            <path
              d={riverPathDesktop}
              fill="none"
              stroke="#DDF2FA"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Widening Layer 3: 12px faint mist */}
            <motion.path
              d={riverPathDesktop}
              fill="none"
              stroke="#83C5E8"
              strokeWidth="12"
              strokeOpacity="0.18"
              strokeLinecap="round"
              style={shouldReduceMotion ? undefined : {pathLength: wideWidthProgress}}
            />
            {/* Widening Layer 2: 6px soft sky */}
            <motion.path
              d={riverPathDesktop}
              fill="none"
              stroke="#83C5E8"
              strokeWidth="6"
              strokeOpacity="0.34"
              strokeLinecap="round"
              style={shouldReduceMotion ? undefined : {pathLength: midWidthProgress}}
            />
            {/* Layer 1: 2px crisp ocean main flow */}
            <motion.path
              d={riverPathDesktop}
              fill="none"
              stroke="#256D9C"
              strokeWidth="2"
              strokeLinecap="round"
              style={shouldReduceMotion ? undefined : {pathLength: smoothProgress}}
            />
            {/* Animated dashed open future tail */}
            <path
              d={futureTailDesktop}
              fill="none"
              stroke="#256D9C"
              strokeWidth="2"
              strokeDasharray="6 8"
              strokeLinecap="round"
              className={shouldReduceMotion ? '' : 'animate-dash-flow'}
            />
          </svg>

          {/* Mobile left-aligned river (12px from left edge) */}
          <svg
            viewBox="0 0 24 1000"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="lg:hidden absolute top-0 bottom-0 left-[12px] -translate-x-1/2 w-[24px] h-full pointer-events-none"
          >
            <line
              x1="12"
              y1="0"
              x2="12"
              y2="820"
              stroke="#DDF2FA"
              strokeWidth="3"
            />
            <motion.line
              x1="12"
              y1="0"
              x2="12"
              y2="820"
              stroke="#83C5E8"
              strokeWidth="10"
              strokeOpacity="0.18"
              style={shouldReduceMotion ? undefined : {pathLength: wideWidthProgress}}
            />
            <motion.line
              x1="12"
              y1="0"
              x2="12"
              y2="820"
              stroke="#83C5E8"
              strokeWidth="5"
              strokeOpacity="0.34"
              style={shouldReduceMotion ? undefined : {pathLength: midWidthProgress}}
            />
            <motion.line
              x1="12"
              y1="0"
              x2="12"
              y2="820"
              stroke="#256D9C"
              strokeWidth="2"
              style={shouldReduceMotion ? undefined : {pathLength: smoothProgress}}
            />
            <line
              x1="12"
              y1="820"
              x2="12"
              y2="985"
              stroke="#256D9C"
              strokeWidth="2"
              strokeDasharray="6 8"
              className={shouldReduceMotion ? '' : 'animate-dash-flow'}
            />
          </svg>

          {/* Milestones list */}
          <ol className="relative space-y-14 lg:space-y-[120px]">
            {JOURNEY_DATA.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const isActive = shouldReduceMotion || activeIndex === idx;

              return (
                <li
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  data-index={idx}
                  className="relative grid grid-cols-1 lg:grid-cols-12 items-start pl-10 lg:pl-0"
                >
                  {/* Node dot + 900ms ripple */}
                  <div
                    aria-hidden="true"
                    style={{marginLeft: dotOffsets[idx] ?? 0}}
                    className="absolute left-[12px] lg:left-1/2 top-5 -translate-x-1/2 z-10 flex items-center justify-center"
                  >
                    <motion.span
                      initial={shouldReduceMotion ? false : {scale: 0}}
                      whileInView={{scale: 1}}
                      viewport={{once: true, amount: 0.4}}
                      transition={{type: 'spring', stiffness: 320, damping: 24}}
                      className={`block w-4 h-4 rounded-full ${
                        item.isFuture
                          ? 'bg-[#F5FAFC] border-2 border-dashed border-[#256D9C]'
                          : isActive
                            ? 'bg-[#256D9C] ring-4 ring-[#83C5E8]/40'
                            : 'bg-[#83C5E8]'
                      } transition-colors duration-300`}
                    />
                    {!shouldReduceMotion && !item.isFuture && (
                      <motion.span
                        initial={{scale: 1, opacity: 0}}
                        whileInView={{scale: 3.1, opacity: [0, 0.5, 0]}}
                        viewport={{once: true, amount: 0.4}}
                        transition={{duration: 0.9, delay: 0.1, ease: WATER_EASE}}
                        className="absolute inset-0 rounded-full border border-[#256D9C]"
                      />
                    )}
                  </div>

                  {/* Content card: alternating 5 cols left / right */}
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : {opacity: 0, x: isLeft ? -32 : 32}
                    }
                    whileInView={{opacity: 1, x: 0}}
                    viewport={{once: true, amount: 0.25}}
                    transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.1, ease: WATER_EASE}}
                    className={`lg:col-span-5 ${
                      isLeft
                        ? 'lg:col-start-1 lg:pr-4'
                        : 'lg:col-start-8 lg:pl-4'
                    }`}
                  >
                    <div
                      className={`transition-opacity duration-500 ${
                        isActive ? 'opacity-100' : 'opacity-85 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-start gap-4 mb-4">
                        {item.imageUrl && (
                          <div className="w-[72px] h-[72px] rounded-[16px] overflow-hidden shrink-0 bg-white border border-[#DDF2FA]">
                            <ResilientImage
                              src={item.imageUrl}
                              alt={item.imageAlt}
                              loading="lazy"
                              className="w-full h-full"
                              containerClassName="w-full h-full rounded-[16px] !p-1"
                              placeholderLabel={item.placeholderFile || 'Ảnh'}
                            />
                          </div>
                        )}
                        <div>
                          <h3 className="font-display font-semibold text-[20px] sm:text-[20px] leading-[1.3] text-[#123B5D]">
                            {item.title}
                          </h3>
                          {item.period && (
                            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#256D9C] mt-1">
                              {item.period}
                            </p>
                          )}
                        </div>
                      </div>

                      <p className="text-[16px] lg:text-[16px] leading-[1.75] text-[#29465C]">
                        {item.description}
                      </p>

                      {item.lesson && (
                        <div className="mt-5 flex items-stretch gap-3.5">
                          <motion.span
                            aria-hidden="true"
                            initial={shouldReduceMotion ? false : {scaleY: 0}}
                            whileInView={{scaleY: 1}}
                            viewport={{once: true, amount: 0.35}}
                            transition={{
                              duration: 0.65,
                              delay: shouldReduceMotion ? 0 : 0.25,
                              ease: WATER_EASE,
                            }}
                            className="w-[2px] shrink-0 bg-[#256D9C] origin-top rounded-full"
                          />
                          <motion.blockquote
                            initial={shouldReduceMotion ? false : {opacity: 0, y: 10}}
                            whileInView={{opacity: 1, y: 0}}
                            viewport={{once: true, amount: 0.35}}
                            transition={{
                              duration: 0.65,
                              delay: shouldReduceMotion ? 0 : 0.32,
                              ease: WATER_EASE,
                            }}
                            className="font-serif italic text-[20px] lg:text-[20px] leading-[1.5] text-[#123B5D]"
                          >
                            {item.lesson}
                          </motion.blockquote>
                        </div>
                      )}
                    </div>
                  </motion.div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
