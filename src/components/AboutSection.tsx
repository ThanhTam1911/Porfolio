import {useRef} from 'react';
import {motion, useReducedMotion, useScroll, useTransform} from 'motion/react';
import {ABOUT_DATA} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';
import {WATER_EASE} from './WaterElements';

export function AboutSection() {
  const headerRef = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: headerRef,
    offset: ['start 85%', 'end 40%'],
  });

  // Two streams drawing cleanly beneath heading as user scrolls
  const streamLeftLength = useTransform(scrollYProgress, [0, 0.72], [0, 1]);
  const streamRightLength = useTransform(scrollYProgress, [0.12, 0.85], [0, 1]);

  // Keyword color shifts when each corresponding stream reaches progress threshold
  const financeColor = useTransform(
    scrollYProgress,
    [0.25, 0.65],
    ['#123B5D', '#256D9C'],
  );
  const techColor = useTransform(
    scrollYProgress,
    [0.45, 0.85],
    ['#123B5D', '#2E8FB8'],
  );

  return (
    <section id="gioi-thieu" className="relative bg-[#F5FAFC] overflow-x-clip">
      <div className="section-serenity pb-16 lg:pb-24">
        <div className="container-serenity space-y-16 lg:space-y-[96px]">
          {/* TIER 1: Heading + Two Streams + Photo & 3 Paragraphs */}
          <div ref={headerRef}>
            {/* Mobile single short decorative wave above H2 */}
            <div className="lg:hidden mb-4" aria-hidden="true">
              <svg viewBox="0 0 180 18" className="w-[140px] h-[18px]">
                <motion.path
                  d="M2,12 C48,2 102,16 178,6"
                  fill="none"
                  stroke="#256D9C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={shouldReduceMotion ? {pathLength: 1} : {pathLength: 0}}
                  whileInView={{pathLength: 1}}
                  viewport={{once: true, amount: 0.5}}
                  transition={{duration: 0.9, ease: WATER_EASE}}
                />
              </svg>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <motion.h2
                initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.7, ease: WATER_EASE}}
                className="lg:col-span-9 font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[1.2] tracking-[-0.015em] text-[#123B5D] py-[0.15em]"
              >
                {ABOUT_DATA.headingPrefix}
                {shouldReduceMotion ? (
                  <span className="text-[#256D9C]">{ABOUT_DATA.highlightFinance}</span>
                ) : (
                  <motion.span style={{color: financeColor}}>
                    {ABOUT_DATA.highlightFinance}
                  </motion.span>
                )}
                {ABOUT_DATA.headingMiddle}
                {shouldReduceMotion ? (
                  <span className="text-[#2E8FB8]">{ABOUT_DATA.highlightTech}</span>
                ) : (
                  <motion.span style={{color: techColor}}>
                    {ABOUT_DATA.highlightTech}
                  </motion.span>
                )}
              </motion.h2>
            </div>

            {/* Desktop "Hai dòng chảy" SVG strictly underneath heading so it never overlaps text */}
            <div className="hidden lg:block my-6" aria-hidden="true">
              <svg
                viewBox="0 0 1104 58"
                preserveAspectRatio="none"
                className="w-full h-[58px] overflow-visible"
              >
                {/* Ocean stream (tài chính) from left edge */}
                <motion.path
                  d="M 0,10 C 180,10 280,48 552,48"
                  fill="none"
                  stroke="#256D9C"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={shouldReduceMotion ? undefined : {pathLength: streamLeftLength}}
                />
                {/* Sky-accent stream (công nghệ) from right edge */}
                <motion.path
                  d="M 1104,10 C 924,10 824,48 552,48"
                  fill="none"
                  stroke="#83C5E8"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={shouldReduceMotion ? undefined : {pathLength: streamRightLength}}
                />
                {/* Confluence droplet */}
                <motion.circle
                  cx="552"
                  cy="48"
                  r="4"
                  fill="#256D9C"
                  initial={shouldReduceMotion ? {scale: 1, opacity: 1} : {scale: 0, opacity: 0}}
                  whileInView={{scale: 1, opacity: 1}}
                  viewport={{once: true, amount: 0.4}}
                  transition={{duration: 0.5, delay: 0.3, ease: WATER_EASE}}
                />
              </svg>
            </div>

            {/* Photo cols 1-5 & 3 paragraphs cols 7-12 */}
            <div className="mt-8 lg:mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
              <div className="lg:col-span-5">
                <figure className="relative">
                  <motion.div
                    initial={
                      shouldReduceMotion
                        ? false
                        : {opacity: 0}
                    }
                    whileInView={{opacity: 1}}
                    viewport={{once: true, amount: 0.3}}
                    transition={{duration: 0.9, ease: WATER_EASE}}
                    className="relative aspect-[3/2] rounded-[28px] overflow-hidden bg-[#DDF2FA]"
                  >
                    <motion.div
                      initial={shouldReduceMotion ? false : {scale: 1.08}}
                      whileInView={{scale: 1}}
                      viewport={{once: true, amount: 0.3}}
                      transition={{duration: 0.9, ease: WATER_EASE}}
                      className="w-full h-full"
                    >
                      <ResilientImage
                        src={ABOUT_DATA.imageUrl}
                        alt={ABOUT_DATA.imageAlt}
                        loading="lazy"
                        className="w-full h-full"
                        placeholderLabel="about.webp · Ảnh đang cập nhật"
                      />
                    </motion.div>
                  </motion.div>
                  {ABOUT_DATA.isIllustration && (
                    <figcaption className="mt-2.5 text-[13px] text-[#56718A] text-right">
                      Minh họa
                    </figcaption>
                  )}
                </figure>
              </div>

              <div className="lg:col-span-6 lg:col-start-7 flex flex-col gap-5">
                {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                  <motion.p
                    key={idx}
                    initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.25}}
                    transition={{
                      duration: 0.7,
                      delay: shouldReduceMotion ? 0 : idx * 0.12,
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

          {/* TIER 2: Cách mình nghĩ (4 horizontal rows) */}
          <div>
            <motion.h3
              initial={shouldReduceMotion ? false : {opacity: 0, y: 20}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true, amount: 0.3}}
              transition={{duration: 0.7, ease: WATER_EASE}}
              className="font-display font-semibold text-[20px] sm:text-[28px] leading-[1.35] text-[#123B5D] mb-8"
            >
              {ABOUT_DATA.thinkingTitle}
            </motion.h3>

            <div>
              {ABOUT_DATA.thinkingPrinciples.map((item, idx) => (
                <div key={item.number} className="group relative overflow-hidden">
                  {/* Top divider drawing scaleX 0→1 */}
                  <motion.div
                    aria-hidden="true"
                    initial={shouldReduceMotion ? false : {scaleX: 0}}
                    whileInView={{scaleX: 1}}
                    viewport={{once: true, amount: 0.3}}
                    transition={{duration: 0.6, ease: WATER_EASE}}
                    className="h-px w-full bg-[#DDF2FA] origin-left"
                  />

                  {/* Ice wash spreading from left on hover (desktop) / tap (mobile) */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 bg-[#DDF2FA] origin-left scale-x-0 group-hover:scale-x-100 group-active:scale-x-100 transition-transform duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] pointer-events-none"
                  />

                  <motion.div
                    initial={shouldReduceMotion ? false : {opacity: 0, y: 20}}
                    whileInView={{opacity: 1, y: 0}}
                    viewport={{once: true, amount: 0.3}}
                    transition={{
                      duration: 0.65,
                      delay: shouldReduceMotion ? 0 : idx * 0.09,
                      ease: WATER_EASE,
                    }}
                    className="relative flex items-baseline gap-6 sm:gap-10 py-6 sm:py-8 px-2 sm:px-4"
                  >
                    <span className="font-display font-bold text-[40px] sm:text-[56px] leading-none tracking-[-0.03em] text-[#83C5E8] group-hover:text-[#256D9C] group-active:text-[#256D9C] transition-colors duration-300 tabular-nums shrink-0">
                      {item.number}
                    </span>
                    <p className="font-display font-medium text-[20px] sm:text-[28px] leading-[1.35] text-[#123B5D]">
                      {item.text}
                    </p>
                  </motion.div>
                </div>
              ))}
              <motion.div
                aria-hidden="true"
                initial={shouldReduceMotion ? false : {scaleX: 0}}
                whileInView={{scaleX: 1}}
                viewport={{once: true, amount: 0.3}}
                transition={{duration: 0.6, ease: WATER_EASE}}
                className="h-px w-full bg-[#DDF2FA] origin-left"
              />
            </div>
          </div>
        </div>
      </div>

      {/* TIER 3: Full-bleed ice band — Điều mình giữ */}
      <div className="w-full bg-[#DDF2FA] py-14 sm:py-16 lg:py-20">
        <div className="container-serenity">
          <p className="text-[13px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#256D9C] text-center mb-8">
            {ABOUT_DATA.valuesTitle}
          </p>

          <div className="grid grid-cols-2 gap-y-6 gap-x-4 md:flex md:items-center md:justify-between md:gap-4 max-w-[1000px] mx-auto">
            {ABOUT_DATA.values.map((value, idx) => (
              <div key={value} className="contents md:flex md:items-center md:flex-1 md:justify-between">
                <motion.span
                  initial={shouldReduceMotion ? false : {opacity: 0, y: 18}}
                  whileInView={{opacity: 1, y: 0}}
                  viewport={{once: true, amount: 0.4}}
                  transition={{
                    duration: 0.65,
                    delay: shouldReduceMotion ? 0 : idx * 0.1,
                    ease: WATER_EASE,
                  }}
                  className="font-display font-semibold text-[20px] sm:text-[28px] leading-[1.3] text-[#123B5D] text-center md:flex-1"
                >
                  {value}
                </motion.span>

                {idx < ABOUT_DATA.values.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden md:inline-flex relative items-center justify-center w-3 h-3 shrink-0"
                  >
                    <span className="block w-1.5 h-1.5 rounded-full bg-[#256D9C]" />
                    {!shouldReduceMotion && (
                      <motion.span
                        initial={{scale: 1, opacity: 0}}
                        whileInView={{scale: 3.2, opacity: [0, 0.55, 0]}}
                        viewport={{once: true, amount: 0.5}}
                        transition={{
                          duration: 0.95,
                          delay: 0.25 + idx * 0.14,
                          ease: WATER_EASE,
                        }}
                        className="absolute inset-0 rounded-full border border-[#256D9C]"
                      />
                    )}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
