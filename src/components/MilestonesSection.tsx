import {useEffect, useRef, useState} from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from 'motion/react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import {ACHIEVEMENTS_DATA, AchievementItem} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';
import {WATER_EASE} from './WaterElements';

function CountUpValue({item}: {item: AchievementItem}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, {once: true, amount: 0.35});
  const shouldReduceMotion = useReducedMotion();
  const [text, setText] = useState(
    item.numericTarget !== undefined && !shouldReduceMotion
      ? `${(0).toFixed(item.decimals ?? 0)}${item.suffix ?? ''}`
      : item.displayValue,
  );

  useEffect(() => {
    if (item.numericTarget === undefined) {
      setText(item.displayValue);
      return;
    }

    if (shouldReduceMotion) {
      setText(item.displayValue);
      return;
    }

    if (!isInView) return;

    const target = item.numericTarget;
    const decimals = item.decimals ?? 0;
    const suffix = item.suffix ?? '';
    const duration = 1400;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setText(`${current.toFixed(decimals)}${suffix}`);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setText(item.displayValue);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [isInView, item, shouldReduceMotion]);

  return (
    <div
      ref={ref}
      className="font-display font-bold text-[32px] sm:text-[32px] leading-[1.15] tracking-[-0.02em] text-[#123B5D] tabular-nums"
    >
      {text}
    </div>
  );
}

interface MilestoneCardProps {
  item: AchievementItem;
  index: number;
  onOpen: (item: AchievementItem) => void;
}

function MilestoneCard({item, index, onOpen}: MilestoneCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const [tilt, setTilt] = useState({rx: 0, ry: 0});
  const [sheenActive, setSheenActive] = useState(false);

  const isClickable = Boolean(item.imageUrl);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({rx: -y * 8, ry: x * 8}); // max ±4°
  };

  const handleMouseEnter = () => {
    if (shouldReduceMotion || !window.matchMedia('(pointer: fine)').matches) return;
    setSheenActive(true);
  };

  const handleMouseLeave = () => {
    setTilt({rx: 0, ry: 0});
    setSheenActive(false);
  };

  const cardInner = (
    <div
      className="relative h-full rounded-[16px] bg-white p-4 overflow-hidden transition-[box-shadow,transform] duration-300"
      style={
        shouldReduceMotion
          ? undefined
          : {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }
      }
    >
      {/* Diagonal sheen gliding across on hover (700ms) */}
      {!shouldReduceMotion && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg] bg-gradient-to-r from-transparent via-[#DDF2FA]/65 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            sheenActive ? 'translate-x-[180%]' : '-translate-x-full'
          }`}
        />
      )}

      {/* 4:3 Certificate frame (contain so nothing crops) */}
      {isClickable && (
      <div className="relative aspect-[4/3] rounded-[12px] overflow-hidden mb-5 bg-[#F5FAFC]">
        {isClickable ? (
          <motion.div
            layoutId={`cert-image-${item.id}`}
            className="w-full h-full flex items-center justify-center p-2"
          >
            <ResilientImage
              src={item.imageUrl}
              alt={item.imageAlt}
              loading="lazy"
              fit="contain"
              className="w-full h-full"
            />
          </motion.div>
        ) : (
          <ResilientImage
            src={null}
            alt={item.imageAlt}
            containerClassName="w-full h-full rounded-[12px]"
            placeholderLabel={item.placeholderText}
          />
        )}
      </div>
      )}

      {/* Number 36px + Title 15px */}
      <div className="relative space-y-1.5">
        <CountUpValue item={item} />
        <p className="text-[16px] font-medium text-[#56718A] leading-[1.45]">
          {item.title}
        </p>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={
        shouldReduceMotion
          ? false
          : {opacity: 0, y: 40, filter: 'blur(6px)'}
      }
      whileInView={{opacity: 1, y: 0, filter: 'blur(0px)'}}
      viewport={{once: true, amount: 0.25}}
      transition={{
        duration: 0.9,
        delay: shouldReduceMotion ? 0 : Math.min(index, 5) * 0.1,
        ease: WATER_EASE,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative"
    >
      {isClickable ? (
        <button
          type="button"
          onClick={() => onOpen(item)}
          className="block w-full text-left rounded-[16px] cursor-pointer active:scale-[0.98] transition-transform"
          aria-label={`Phóng to ${item.title}`}
        >
          {cardInner}
        </button>
      ) : (
        <div className="block w-full text-left rounded-[16px]">
          {cardInner}
        </div>
      )}

      {/* Subtle 12% water reflection shadow underneath card */}
      <div
        aria-hidden="true"
        className="mx-6 h-4 rounded-b-[16px] bg-gradient-to-b from-[#123B5D]/[0.12] to-transparent blur-[6px] pointer-events-none"
      />
    </motion.div>
  );
}

export function MilestonesSection() {
  const shouldReduceMotion = useReducedMotion();
  const clickableItems = ACHIEVEMENTS_DATA.filter((item) => Boolean(item.imageUrl));
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const touchStartX = useRef<number | null>(null);

  const activeIndex = clickableItems.findIndex((i) => i.id === lightboxId);
  const activeItem = activeIndex >= 0 ? clickableItems[activeIndex] : null;

  const navigate = (dir: -1 | 1) => {
    if (clickableItems.length <= 1 || activeIndex < 0) return;
    const nextIdx = (activeIndex + dir + clickableItems.length) % clickableItems.length;
    setLightboxId(clickableItems[nextIdx].id);
  };

  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxId(null);
      if (e.key === 'ArrowLeft') navigate(-1);
      if (e.key === 'ArrowRight') navigate(1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  });

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (delta > 50) navigate(-1);
    if (delta < -50) navigate(1);
    touchStartX.current = null;
  };

  return (
    <section id="dau-an" className="section-serenity bg-[#DDF2FA] overflow-x-clip">
      <div className="container-serenity">
        {/* Heading */}
        <div className="max-w-[680px] mb-12 lg:mb-16">
          <motion.p
            initial={shouldReduceMotion ? false : {opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, ease: WATER_EASE}}
            className="text-[13px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#256D9C] mb-3"
          >
            Dấu ấn
          </motion.p>
          <motion.h2
            initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.08, ease: WATER_EASE}}
            className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[1.2] text-[#123B5D] py-[0.1em]"
          >
            Bằng cấp và thành tích
          </motion.h2>
        </div>

        {/* 3 × 2 grid (tablet 2, mobile 1), gap 24px */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS_DATA.map((item, idx) => (
            <MilestoneCard
              key={item.id}
              item={item}
              index={idx}
              onOpen={(selected) => setLightboxId(selected.id)}
            />
          ))}
        </div>
      </div>

      {/* Lightbox (ready for when real certificate images are uploaded) */}
      <AnimatePresence>
        {activeItem && activeItem.imageUrl && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <motion.div
              initial={{opacity: 0}}
              animate={{opacity: 1}}
              exit={{opacity: 0}}
              onClick={() => setLightboxId(null)}
              className="absolute inset-0 bg-[#123B5D]/85 backdrop-blur-sm"
            />

            <button
              type="button"
              onClick={() => setLightboxId(null)}
              aria-label="Đóng ảnh"
              className="absolute top-5 right-5 z-10 inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {clickableItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-label="Ảnh trước"
                  className="hidden sm:inline-flex absolute left-5 z-10 items-center justify-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(1)}
                  aria-label="Ảnh sau"
                  className="hidden sm:inline-flex absolute right-5 z-10 items-center justify-center w-11 h-11 rounded-full bg-white/15 text-white hover:bg-white/25 cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            <motion.div
              layoutId={`cert-image-${activeItem.id}`}
              className="relative z-10 max-w-[920px] max-h-[82svh] w-full rounded-[16px] bg-white p-4 shadow-2xl flex flex-col items-center"
            >
              <img
                src={activeItem.imageUrl}
                alt={activeItem.imageAlt}
                className="max-h-[68svh] w-auto object-contain rounded-[8px]"
              />
              <div className="mt-4 text-center">
                <p className="font-display font-bold text-[20px] text-[#123B5D]">
                  {activeItem.displayValue}
                </p>
                <p className="text-[16px] text-[#56718A]">{activeItem.title}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
