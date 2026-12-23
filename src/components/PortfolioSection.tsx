import {useEffect, useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import {ArrowRight, X} from 'lucide-react';
import {PROJECTS_DATA, ProjectItem} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';
import {WATER_EASE} from './WaterElements';

function VideoStudioPipeline({steps}: {steps: string[]}) {
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 700);
    return () => window.clearInterval(timer);
  }, [shouldReduceMotion, steps.length]);

  return (
    <div className="mt-5 rounded-[16px] bg-[#F5FAFC] border border-[#DDF2FA] p-4">
      <div className="flex items-center justify-between mb-3">
        <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#256D9C]">
          Quy trình xử lý
        </span>
        <span className="text-[13px] font-medium text-[#56718A]">
          Minh họa
        </span>
      </div>

      <div className="relative flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
        {steps.map((step, idx) => {
          const isCurrent = !shouldReduceMotion && activeStep === idx;
          return (
            <div key={step} className="relative flex items-center gap-2 flex-1 min-w-[78px]">
              <div
                className={`relative w-full text-center px-2 py-2 rounded-[8px] border text-[13px] font-medium transition-colors duration-300 ${
                  isCurrent
                    ? 'bg-[#DDF2FA] border-[#83C5E8] text-[#123B5D]'
                    : 'bg-white border-[#DDF2FA] text-[#56718A]'
                }`}
              >
                {/* Glowing droplet hopping step-by-step */}
                {isCurrent && (
                  <motion.span
                    layoutId="pipeline-droplet"
                    transition={{duration: 0.45, ease: WATER_EASE}}
                    aria-hidden="true"
                    className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#256D9C] shadow-[0_0_10px_rgba(37,109,156,0.55)]"
                  />
                )}
                <span className="whitespace-nowrap">{step}</span>
              </div>
              {idx < steps.length - 1 && (
                <ArrowRight
                  className="hidden sm:block w-3.5 h-3.5 text-[#83C5E8] shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StockScannerFunnel({layers}: {layers: string[]}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const {scrollYProgress} = useScroll({
    target: ref,
    offset: ['start 90%', 'end 30%'],
  });

  // Layers separate by 16px then converge into a unified funnel on scroll
  const gapOffset0 = useTransform(scrollYProgress, [0, 0.45, 0.9], [0, -16, 0]);
  const gapOffset1 = useTransform(scrollYProgress, [0, 0.45, 0.9], [0, -5, 0]);
  const gapOffset2 = useTransform(scrollYProgress, [0, 0.45, 0.9], [0, 5, 0]);
  const gapOffset3 = useTransform(scrollYProgress, [0, 0.45, 0.9], [0, 16, 0]);
  const offsets = [gapOffset0, gapOffset1, gapOffset2, gapOffset3];
  const widths = ['w-full', 'w-[88%]', 'w-[76%]', 'w-[64%]'];

  return (
    <div ref={ref} className="mt-5 rounded-[16px] bg-[#F5FAFC] border border-[#DDF2FA] p-4">
      <div className="flex items-center justify-between mb-4">
        <span className="text-[13px] font-semibold uppercase tracking-[0.12em] text-[#256D9C]">
          Phễu 4 lớp tiêu chí
        </span>
        <span className="text-[13px] font-medium text-[#56718A]">
          Minh họa
        </span>
      </div>

      <div className="flex flex-col items-center gap-2 py-2">
        {layers.map((layer, idx) => (
          <motion.div
            key={layer}
            style={shouldReduceMotion ? undefined : {y: offsets[idx]}}
            className={`${widths[idx]} text-center py-2 px-3 rounded-[8px] border border-[#83C5E8]/60 ${
              idx === layers.length - 1
                ? 'bg-[#256D9C] text-white border-[#256D9C]'
                : idx === 0
                  ? 'bg-white text-[#123B5D]'
                  : 'bg-[#DDF2FA] text-[#123B5D]'
            } text-[13px] font-medium`}
          >
            {layer}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function PortfolioSection() {
  const shouldReduceMotion = useReducedMotion();
  const [academicTab, setAcademicTab] = useState<'churn' | 'bnpl'>('churn');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const openDrawer = (project: ProjectItem, trigger: HTMLButtonElement) => {
    lastTriggerRef.current = trigger;
    setSelectedProject(project);
  };

  const closeDrawer = () => {
    setSelectedProject(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 30);
  };

  // Lock body scroll & close on Escape while drawer is open
  useEffect(() => {
    if (!selectedProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  const videoStudio = PROJECTS_DATA.items[0];
  const academic = PROJECTS_DATA.items[1];
  const stockScanner = PROJECTS_DATA.items[2];
  const spendAi = PROJECTS_DATA.items[3];
  const activeSubProject =
    academic.subProjects?.find((s) => s.id === academicTab) ||
    academic.subProjects?.[0];

  const imageMaskInitial = shouldReduceMotion
    ? false
    : {opacity: 0};
  const imageMaskVisible = {opacity: 1};

  return (
    <section id="du-an" className="section-serenity bg-white overflow-x-clip">
      <div className="container-serenity">
        {/* Section Heading */}
        <div className="max-w-[720px] mb-14 lg:mb-20">
          <motion.p
            initial={shouldReduceMotion ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, ease: WATER_EASE}}
            className="text-[13px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#256D9C] mb-3"
          >
            Dự án
          </motion.p>
          <motion.h2
            initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.08, ease: WATER_EASE}}
            className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[1.2] text-[#123B5D] mb-4 py-[0.1em]"
          >
            Những gì mình đã làm
          </motion.h2>
          <motion.p
            initial={shouldReduceMotion ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.16, ease: WATER_EASE}}
            className="font-serif italic text-[20px] lg:text-[20px] text-[#56718A] leading-[1.5]"
          >
            {PROJECTS_DATA.intro}
          </motion.p>
        </div>

        {/* Four distinct "vessels" */}
        <div className="space-y-16 lg:space-y-24">
          {/* 1. VIDEO STUDIO — Full row, 16:10 media cols 1-7, text cols 8-12 */}
          <article className="rounded-[28px] bg-[#F5FAFC] border border-[#DDF2FA] p-5 sm:p-8 lg:p-10 transition-[border-color,box-shadow,transform] duration-300 hover:border-[#83C5E8] hover:shadow-[0_12px_32px_rgba(18,59,93,0.08)] hover:-translate-y-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
              <div className="lg:col-span-7">
                <motion.div
                  initial={imageMaskInitial}
                  whileInView={imageMaskVisible}
                  viewport={{once: true, amount: 0.25}}
                  transition={{duration: 0.9, ease: WATER_EASE}}
                  className="aspect-[16/10] rounded-[16px] overflow-hidden bg-white border border-[#DDF2FA] group"
                >
                  <ResilientImage
                    src={videoStudio.imageUrl}
                    alt={videoStudio.imageAlt}
                    loading="lazy"
                    className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                    placeholderLabel="video-studio.webp · Ảnh đang cập nhật"
                  />
                </motion.div>

                {videoStudio.pipelineSteps && (
                  <VideoStudioPipeline steps={videoStudio.pipelineSteps} />
                )}
              </div>

              <motion.div
                initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.2, ease: WATER_EASE}}
                className="lg:col-span-5"
              >
                <span className="inline-block rounded-full bg-[#DDF2FA] text-[#256D9C] px-3 py-1 text-[13px] font-semibold mb-4">
                  {videoStudio.status}
                </span>
                <h3 className="font-display font-semibold text-[28px] lg:text-[32px] leading-[1.25] text-[#123B5D] mb-2">
                  {videoStudio.title}
                </h3>
                {videoStudio.subtitle && (
                  <p className="text-[16px] font-medium text-[#256D9C] mb-4">
                    {videoStudio.subtitle}
                  </p>
                )}
                <p className="text-[16px] lg:text-[16px] leading-[1.75] text-[#29465C] mb-6">
                  {videoStudio.description}
                </p>
                <button
                  type="button"
                  onClick={(e) => openDrawer(videoStudio, e.currentTarget)}
                  className="inline-flex items-center gap-2 rounded-[8px] border border-[#256D9C]/25 bg-white px-5 py-2.5 text-[16px] font-semibold text-[#123B5D] transition-all duration-200 hover:border-[#256D9C] hover:bg-[#DDF2FA] active:scale-[0.98] cursor-pointer"
                >
                  <span>Xem chi tiết</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          </article>

          {/* 2. DỰ ÁN HỌC THUẬT — Text left, media right, Churn & BNPL tabs */}
          <article className="py-4 lg:py-8 border-y border-[#DDF2FA]">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <motion.div
                initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.2, ease: WATER_EASE}}
                className="lg:col-span-5 order-2 lg:order-1"
              >
                <span className="inline-block rounded-full bg-[#DDF2FA] text-[#256D9C] px-3 py-1 text-[13px] font-semibold mb-4">
                  {academic.status}
                </span>
                <h3 className="font-display font-semibold text-[28px] lg:text-[28px] leading-[1.3] text-[#123B5D] mb-2">
                  {academic.title}
                </h3>
                <p className="text-[16px] text-[#56718A] mb-6">
                  {academic.description}
                </p>

                {/* Two Tabs: Churn / BNPL with layoutId underline */}
                <div
                  role="tablist"
                  aria-label="Chọn dự án học thuật"
                  className="flex items-center gap-6 border-b border-[#DDF2FA] mb-5"
                >
                  {academic.subProjects?.map((sub) => {
                    const isActive = academicTab === sub.id;
                    return (
                      <button
                        key={sub.id}
                        role="tab"
                        type="button"
                        aria-selected={isActive}
                        onClick={() => setAcademicTab(sub.id)}
                        className={`relative pb-3 text-[16px] font-semibold transition-colors cursor-pointer ${
                          isActive ? 'text-[#123B5D]' : 'text-[#56718A] hover:text-[#123B5D]'
                        }`}
                      >
                        {sub.tabLabel}
                        {isActive && (
                          <motion.span
                            layoutId="academic-tab-underline"
                            transition={{type: 'spring', stiffness: 380, damping: 32}}
                            className="absolute bottom-[-1px] left-0 right-0 h-[2px] bg-[#256D9C]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Active sub-project text */}
                <AnimatePresence mode="wait">
                  {activeSubProject && (
                    <motion.div
                      key={activeSubProject.id}
                      initial={shouldReduceMotion ? false : {opacity: 0, y: 8}}
                      animate={{opacity: 1, y: 0}}
                      exit={shouldReduceMotion ? {opacity: 0} : {opacity: 0, y: -8}}
                      transition={{duration: 0.35, ease: WATER_EASE}}
                      className="mb-6"
                    >
                      <h4 className="font-display font-semibold text-[20px] text-[#123B5D] mb-2">
                        {activeSubProject.title}
                      </h4>
                      <p className="text-[16px] lg:text-[16px] leading-[1.7] text-[#29465C]">
                        {activeSubProject.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <button
                  type="button"
                  onClick={(e) => openDrawer(academic, e.currentTarget)}
                  className="inline-flex items-center gap-2 rounded-[8px] border border-[#256D9C]/25 bg-white px-5 py-2.5 text-[16px] font-semibold text-[#123B5D] transition-all duration-200 hover:border-[#256D9C] hover:bg-[#DDF2FA] active:scale-[0.98] cursor-pointer"
                >
                  <span>Xem chi tiết</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>

              <div className="lg:col-span-7 order-1 lg:order-2">
                <motion.div
                  initial={imageMaskInitial}
                  whileInView={imageMaskVisible}
                  viewport={{once: true, amount: 0.25}}
                  transition={{duration: 0.9, ease: WATER_EASE}}
                  className="aspect-[16/10] rounded-[16px] overflow-hidden bg-[#F5FAFC] border border-[#DDF2FA] relative"
                >
                  <AnimatePresence mode="wait">
                    {activeSubProject && (
                      <motion.div
                        key={activeSubProject.id}
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        exit={{opacity: 0}}
                        transition={{duration: 0.4, ease: WATER_EASE}}
                        className="w-full h-full"
                      >
                        <ResilientImage
                          src={activeSubProject.imageUrl}
                          alt={activeSubProject.imageAlt}
                          loading="lazy"
                          fit={activeSubProject.imageUrl ? 'cover' : 'contain'}
                          className="w-full h-full"
                          containerClassName="w-full h-full rounded-[16px]"
                          placeholderLabel={
                            activeSubProject.placeholderLabel
                              ? `${activeSubProject.placeholderLabel} · Ảnh đang cập nhật`
                              : 'Ảnh đang cập nhật'
                          }
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            </div>
          </article>

          {/* 3. VN STOCK SCANNER — Image left + 4-layer funnel, text right */}
          <article className="rounded-[28px] bg-white border border-[#DDF2FA] p-5 sm:p-8 lg:p-10 transition-[border-color,box-shadow,transform] duration-300 hover:border-[#83C5E8] hover:shadow-[0_12px_32px_rgba(18,59,93,0.08)] hover:-translate-y-1">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-6">
                <figure>
                  <motion.div
                    initial={imageMaskInitial}
                    whileInView={imageMaskVisible}
                    viewport={{once: true, amount: 0.25}}
                    transition={{duration: 0.9, ease: WATER_EASE}}
                    className="aspect-[16/10] rounded-[16px] overflow-hidden bg-[#F5FAFC] group"
                  >
                    <ResilientImage
                      src={stockScanner.imageUrl}
                      alt={stockScanner.imageAlt}
                      loading="lazy"
                      className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      placeholderLabel="scanner.webp · Ảnh đang cập nhật"
                    />
                  </motion.div>
                  {stockScanner.isIllustration && (
                    <figcaption className="mt-2 text-[13px] text-[#56718A] text-right">
                      Minh họa
                    </figcaption>
                  )}
                </figure>

                {stockScanner.scannerLayers && (
                  <StockScannerFunnel layers={stockScanner.scannerLayers} />
                )}
              </div>

              <motion.div
                initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.2, ease: WATER_EASE}}
                className="lg:col-span-6"
              >
                <span className="inline-block rounded-full bg-[#DDF2FA] text-[#256D9C] px-3 py-1 text-[13px] font-semibold mb-4">
                  {stockScanner.status}
                </span>
                <h3 className="font-display font-semibold text-[28px] lg:text-[28px] leading-[1.3] text-[#123B5D] mb-2">
                  {stockScanner.title}
                </h3>
                {stockScanner.subtitle && (
                  <p className="text-[16px] font-medium text-[#256D9C] mb-4">
                    {stockScanner.subtitle}
                  </p>
                )}
                <p className="text-[16px] lg:text-[16px] leading-[1.75] text-[#29465C] mb-6">
                  {stockScanner.description}
                </p>
                <button
                  type="button"
                  onClick={(e) => openDrawer(stockScanner, e.currentTarget)}
                  className="inline-flex items-center gap-2 rounded-[8px] border border-[#256D9C]/25 bg-white px-5 py-2.5 text-[16px] font-semibold text-[#123B5D] transition-all duration-200 hover:border-[#256D9C] hover:bg-[#DDF2FA] active:scale-[0.98] cursor-pointer"
                >
                  <span>Xem chi tiết</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          </article>

          {/* 4. SPENDAI — Narrower ice card, phone mockup offset right, floating tags */}
          <article className="max-w-[960px] mx-auto rounded-[28px] bg-[#DDF2FA] p-6 sm:p-10 lg:p-12 transition-[box-shadow,transform] duration-300 hover:shadow-[0_12px_32px_rgba(18,59,93,0.08)] hover:-translate-y-1">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <motion.div
                initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true, amount: 0.25}}
                transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.2, ease: WATER_EASE}}
                className="md:col-span-6"
              >
                <span className="inline-block rounded-full bg-white/85 text-[#256D9C] px-3 py-1 text-[13px] font-semibold mb-4">
                  {spendAi.status}
                </span>
                <h3 className="font-display font-semibold text-[28px] lg:text-[28px] leading-[1.3] text-[#123B5D] mb-4">
                  {spendAi.title}
                </h3>
                <p className="text-[16px] lg:text-[16px] leading-[1.75] text-[#29465C] mb-6">
                  {spendAi.description}
                </p>
                <button
                  type="button"
                  onClick={(e) => openDrawer(spendAi, e.currentTarget)}
                  className="inline-flex items-center gap-2 rounded-[8px] bg-[#256D9C] px-5 py-2.5 text-[16px] font-semibold text-white transition-all duration-200 hover:bg-[#123B5D] active:scale-[0.98] cursor-pointer"
                >
                  <span>Xem chi tiết</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>

              <div className="md:col-span-6 relative">
                <figure className="relative md:ml-6">
                  <motion.div
                    initial={imageMaskInitial}
                    whileInView={imageMaskVisible}
                    viewport={{once: true, amount: 0.25}}
                    transition={{duration: 0.9, ease: WATER_EASE}}
                    className="aspect-[16/10] rounded-[20px] overflow-hidden bg-white shadow-[0_12px_28px_rgba(18,59,93,0.1)] group"
                  >
                    <ResilientImage
                      src={spendAi.imageUrl}
                      alt={spendAi.imageAlt}
                      loading="lazy"
                      className="w-full h-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      placeholderLabel="spendai.webp · Ảnh đang cập nhật"
                    />
                  </motion.div>

                  {/* Floating feature tags around phone mockup (bob 6px, 5s cycle) */}
                  {spendAi.spendAiTags && (
                    <div className="flex flex-wrap gap-2 mt-4">
                      {spendAi.spendAiTags.map((tag, idx) => (
                        <span
                          key={tag}
                          className={`rounded-full bg-white px-3 py-1 text-[13px] font-medium text-[#123B5D] shadow-[0_6px_16px_rgba(18,59,93,0.06)] ${
                            shouldReduceMotion ? '' : 'animate-float-gentle'
                          }`}
                          style={
                            shouldReduceMotion
                              ? undefined
                              : {animationDelay: `${idx * 0.8}s`}
                          }
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {spendAi.isIllustration && (
                    <figcaption className="mt-2 text-[13px] text-[#56718A] text-right">
                      Minh họa
                    </figcaption>
                  )}
                </figure>
              </div>
            </div>
          </article>
        </div>
      </div>

      {/* Slide-over Detail Drawer */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-labelledby="drawer-project-title">
            {/* 30% dark backdrop */}
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              transition={{duration: 0.3}}
              onClick={closeDrawer}
              className="absolute inset-0 bg-[#123B5D]/30 backdrop-blur-[2px]"
            />

            {/* Desktop: right slide 560px; Mobile: bottom sheet 92svh */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? {opacity: 0}
                  : typeof window !== 'undefined' && window.innerWidth >= 1024
                    ? {x: '100%'}
                    : {y: '100%'}
              }
              animate={{x: 0, y: 0, opacity: 1}}
              exit={
                shouldReduceMotion
                  ? {opacity: 0}
                  : typeof window !== 'undefined' && window.innerWidth >= 1024
                    ? {x: '100%'}
                    : {y: '100%'}
              }
              transition={{duration: shouldReduceMotion ? 0.2 : 0.45, ease: WATER_EASE}}
              className="absolute bottom-0 inset-x-0 h-[92svh] rounded-t-[28px] lg:rounded-t-none lg:rounded-l-[28px] lg:top-0 lg:right-0 lg:left-auto lg:h-full lg:w-[560px] bg-white shadow-[-16px_0_48px_rgba(18,59,93,0.14)] flex flex-col"
            >
              {/* Drawer header */}
              <div className="flex items-start justify-between gap-4 px-6 sm:px-8 pt-6 pb-4 border-b border-[#DDF2FA]">
                <div>
                  <span className="inline-block rounded-full bg-[#DDF2FA] text-[#256D9C] px-3 py-1 text-[13px] font-semibold mb-2">
                    {selectedProject.status}
                  </span>
                  <h3
                    id="drawer-project-title"
                    className="font-display font-bold text-[28px] sm:text-[28px] text-[#123B5D] leading-[1.2]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeDrawer}
                  aria-label="Đóng chi tiết dự án"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DDF2FA] text-[#123B5D] hover:bg-[#F5FAFC] active:scale-[0.96] transition-all shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Drawer scrollable content */}
              <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
                {selectedProject.subtitle && (
                  <p className="text-[16px] font-medium text-[#256D9C]">
                    {selectedProject.subtitle}
                  </p>
                )}

                <p className="text-[16px] leading-[1.75] text-[#29465C]">
                  {selectedProject.description}
                </p>

                {/* Sub-projects for Dự án học thuật */}
                {selectedProject.subProjects && (
                  <div className="space-y-4">
                    {selectedProject.subProjects.map((sub) => (
                      <div
                        key={sub.id}
                        className="rounded-[16px] bg-[#F5FAFC] border border-[#DDF2FA] p-4"
                      >
                        <h4 className="font-display font-semibold text-[16px] text-[#123B5D] mb-2">
                          {sub.title}
                        </h4>
                        <p className="text-[16px] leading-[1.7] text-[#29465C]">
                          {sub.description}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Verbatim detail bullets */}
                <ul className="space-y-4">
                  {selectedProject.bullets.map((bullet) => (
                    <li
                      key={bullet.label}
                      className="border-l-2 border-[#83C5E8] pl-4"
                    >
                      <span className="block text-[13px] font-semibold text-[#123B5D] mb-1">
                        {bullet.label}:
                      </span>
                      <span className="text-[16px] leading-[1.7] text-[#29465C]">
                        {bullet.value}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Lesson quote */}
                {selectedProject.lesson && (
                  <div className="rounded-[16px] bg-[#DDF2FA]/65 p-5">
                    <p className="font-serif italic text-[16px] leading-[1.6] text-[#123B5D]">
                      {selectedProject.lesson}
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
