import {useEffect, useRef, useState} from 'react';
import {motion, useMotionValue, useReducedMotion, useSpring} from 'motion/react';
import {HERO_DATA} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';
import {WaterCanvas} from './WaterCanvas';
import {WATER_EASE} from './WaterElements';

/**
 * Three closed organic cubic-Bézier shapes with IDENTICAL anchor count (M + 4 C + Z)
 * in objectBoundingBox [0..1] coordinates so SVG path interpolation is seamless.
 * Upper third stays wide and open across all shapes so the face is never cropped.
 */
const MORPH_SHAPES = [
  // Shape 1: Giọt nước (soft teardrop)
  'M 0.50,0.02 C 0.80,0.03 0.96,0.27 0.95,0.57 C 0.94,0.85 0.74,0.97 0.50,0.97 C 0.26,0.97 0.06,0.85 0.05,0.57 C 0.04,0.27 0.20,0.03 0.50,0.02 Z',
  // Shape 2: Vòm (serene arch)
  'M 0.50,0.02 C 0.84,0.02 0.97,0.22 0.97,0.52 C 0.97,0.84 0.90,0.96 0.50,0.96 C 0.10,0.96 0.03,0.84 0.03,0.52 C 0.03,0.22 0.16,0.02 0.50,0.02 Z',
  // Shape 3: Tròn lệch (offset organic rounded)
  'M 0.46,0.03 C 0.79,0.01 0.97,0.22 0.96,0.50 C 0.95,0.82 0.78,0.98 0.52,0.97 C 0.22,0.96 0.03,0.80 0.04,0.52 C 0.05,0.22 0.18,0.05 0.46,0.03 Z',
  // Loop back to Shape 1
  'M 0.50,0.02 C 0.80,0.03 0.96,0.27 0.95,0.57 C 0.94,0.85 0.74,0.97 0.50,0.97 C 0.26,0.97 0.06,0.85 0.05,0.57 C 0.04,0.27 0.20,0.03 0.50,0.02 Z',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [hideScrollHint, setHideScrollHint] = useState(false);
  const [canHoverGlow, setCanHoverGlow] = useState(false);

  // Desktop-only 320px radial glow tracking mouse with spring 60/20
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const glowX = useSpring(mouseX, {stiffness: 60, damping: 20});
  const glowY = useSpring(mouseY, {stiffness: 60, damping: 20});

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    setCanHoverGlow(isFinePointer && !shouldReduceMotion);

    const onScroll = () => {
      setHideScrollHint(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, [shouldReduceMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canHoverGlow || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - 160);
    mouseY.set(e.clientY - rect.top - 160);
  };

  const handleMouseLeave = () => {
    if (!canHoverGlow) return;
    mouseX.set(-400);
    mouseY.set(-400);
  };

  const nameWords = HERO_DATA.name.split(' ');

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden min-h-[calc(100svh-60px)] pt-[92px] sm:pt-[112px] lg:pt-[124px] pb-20 lg:pb-24 flex flex-col justify-center"
    >
      {/* Pure WebGL water canvas with gentle 1.2s fade-in */}
      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? {opacity: 1} : {opacity: 0}}
        animate={{opacity: 1}}
        transition={{duration: 1.2, ease: WATER_EASE}}
        className="absolute inset-0 pointer-events-none"
      >
        <WaterCanvas interactionRef={sectionRef} />
      </motion.div>

      {/* Subtle luminous mist veil so deep-ocean & soft-navy copy stays crisp and readable */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(245,250,252,0.78) 0%, rgba(245,250,252,0.68) 54%, rgba(245,250,252,0.44) 86%, rgba(245,250,252,0.92) 100%)',
        }}
      />

      {/* Desktop-only 320px cursor light reflection (opacity 12%) */}
      {canHoverGlow && (
        <motion.div
          aria-hidden="true"
          className="hidden lg:block absolute top-0 left-0 w-[320px] h-[320px] rounded-full pointer-events-none"
          style={{
            x: glowX,
            y: glowY,
            opacity: 0.12,
            background:
              'radial-gradient(circle, rgba(255,255,255,0.95) 0%, rgba(131,197,232,0.45) 45%, transparent 72%)',
          }}
        />
      )}

      {/* Hidden SVG clipPath definition for morphing organic portrait frame */}
      <svg
        width="0"
        height="0"
        aria-hidden="true"
        className="absolute pointer-events-none"
      >
        <defs>
          <clipPath id="hero-water-morph" clipPathUnits="objectBoundingBox">
            {shouldReduceMotion ? (
              <path d={MORPH_SHAPES[0]} />
            ) : (
              <motion.path
                d={MORPH_SHAPES[0]}
                animate={{d: MORPH_SHAPES}}
                transition={{
                  duration: 12,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            )}
          </clipPath>
        </defs>
      </svg>

      <div className="container-serenity relative z-10">
        {/* Main Hero Grid: Mobile shows portrait first; Desktop text cols 1-7, portrait cols 8-12 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-6 items-center">
          {/* Portrait Column */}
          <motion.div
            initial={shouldReduceMotion ? false : {opacity: 0, scale: 0.94}}
            animate={{opacity: 1, scale: 1}}
            transition={{duration: 0.9, delay: shouldReduceMotion ? 0 : 0.5, ease: WATER_EASE}}
            className="order-1 lg:order-2 lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-[72%] max-w-[340px] lg:w-full lg:max-w-[400px] aspect-[4/5]">
              {/* Soft outer luminous halo matching organic water mood */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[40%] bg-white/40 blur-xl pointer-events-none"
              />
              {/* Clipped stationary portrait */}
              <div
                className="relative w-full h-full bg-[#DDF2FA] shadow-[0_20px_50px_rgba(18,59,93,0.14)]"
                style={{clipPath: 'url(#hero-water-morph)'}}
              >
                <ResilientImage
                  src={HERO_DATA.portraitUrl}
                  alt={HERO_DATA.portraitAlt}
                  loading="eager"
                  fit="cover"
                  className="w-full h-full object-top"
                  placeholderLabel="portrait.webp · Ảnh đang cập nhật"
                />
              </div>
            </div>
          </motion.div>

          {/* Copy Column */}
          <div className="order-2 lg:order-1 lg:col-span-7">
            <motion.p
              initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.2, ease: WATER_EASE}}
              className="text-[13px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] leading-[1.4] text-[#256D9C] mb-4"
            >
              {HERO_DATA.eyebrow}
            </motion.p>

            {/* Word-by-word blur reveal with vertical padding to prevent clipping Vietnamese diacritics */}
            <h1 className="font-display font-bold text-[44px] sm:text-[56px] lg:text-[72px] leading-[1.1] tracking-[-0.02em] text-[#123B5D] mb-7 py-[0.15em]">
              {nameWords.map((word, index) => (
                <motion.span
                  key={`${word}-${index}`}
                  initial={
                    shouldReduceMotion
                      ? false
                      : {opacity: 0, y: 28, filter: 'blur(10px)'}
                  }
                  animate={{opacity: 1, y: 0, filter: 'blur(0px)'}}
                  transition={{
                    duration: 0.8,
                    delay: shouldReduceMotion ? 0 : 0.35 + index * 0.12,
                    ease: WATER_EASE,
                  }}
                  className="inline-block mr-[0.26em] last:mr-0"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <div className="max-w-[560px] flex flex-col gap-[16px]">
              {HERO_DATA.paragraphs.map((paragraph, index) => (
                <motion.p
                  key={index}
                  initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
                  animate={{opacity: 1, y: 0}}
                  transition={{
                    duration: 0.7,
                    delay: shouldReduceMotion ? 0 : 0.8 + index * 0.15,
                    ease: WATER_EASE,
                  }}
                  className="text-[16px] lg:text-[16px] leading-[1.75] text-[#29465C]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>
          </div>
        </div>

        {/* Centered Quote block below hero grid, 64px gap */}
        <div className="mt-16 mx-auto max-w-[760px] text-center relative">
          <motion.blockquote
            initial={
              shouldReduceMotion
                ? false
                : {opacity: 0, y: 16}
            }
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.4}}
            transition={{duration: 1.4, ease: WATER_EASE}}
            className="font-serif italic font-medium text-[20px] sm:text-[28px] lg:text-[32px] leading-[1.45] text-[#123B5D] py-[0.15em]"
          >
            {HERO_DATA.quote}
          </motion.blockquote>

          {/* Subtle ripple ring expanding once under the quote after reveal */}
          {!shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              initial={{scale: 0.25, opacity: 0}}
              whileInView={{scale: 1, opacity: [0, 0.55, 0]}}
              viewport={{once: true, amount: 0.4}}
              transition={{duration: 1.3, delay: 1.15, ease: WATER_EASE}}
              className="pointer-events-none block mx-auto mt-3 w-48 h-5 rounded-full border border-[#256D9C]/45"
            />
          )}
        </div>
      </div>

      {/* Falling droplet scroll cue after 2s, hides after scrollY > 40 */}
      {!hideScrollHint && !shouldReduceMotion && (
        <motion.a
          href="#gioi-thieu"
          aria-label="Cuộn xuống phần Giới thiệu"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          transition={{duration: 0.6, delay: 2}}
          className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex-col items-center gap-1 group"
        >
          <span className="block w-px h-5 bg-[#256D9C]/40" />
          <span className="block w-2 h-2 rounded-full bg-[#256D9C] animate-droplet-fall" />
        </motion.a>
      )}
    </section>
  );
}
