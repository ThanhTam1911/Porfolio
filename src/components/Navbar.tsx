import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion, useScroll, useSpring} from 'motion/react';
import {Download, Menu, X} from 'lucide-react';
import {NAV_ITEMS, SITE_META} from '../data/portfolioData';
import {WATER_EASE} from './WaterElements';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState({x: 92, y: 5});
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const {scrollYProgress} = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 36,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      if (window.scrollY < 160) {
        setActiveId('');
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleMap.delete(entry.target.id);
          }
        });

        if (window.scrollY < 160) {
          setActiveId('');
          return;
        }

        let bestId = '';
        let bestRatio = 0;
        visibleMap.forEach((ratio, id) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestId = id;
          }
        });
        if (bestId) setActiveId(bestId);
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll & close on Escape when mobile menu is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const toggleMobileMenu = () => {
    if (menuBtnRef.current) {
      const rect = menuBtnRef.current.getBoundingClientRect();
      setMenuOrigin({
        x: ((rect.left + rect.width / 2) / Math.max(window.innerWidth, 1)) * 100,
        y: ((rect.top + rect.height / 2) / Math.max(window.innerHeight, 1)) * 100,
      });
    }
    setMobileOpen((prev) => !prev);
  };

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-[60px] lg:h-[72px] transition-[background-color,border-color,backdrop-filter] duration-300 ${
          scrolled
            ? 'bg-white/75 backdrop-blur-[14px] border-b border-[#DDF2FA]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Top-edge 2px scroll progress bar */}
        <motion.div
          aria-hidden="true"
          className="absolute top-0 left-0 right-0 h-[2px] bg-[#256D9C] origin-left pointer-events-none"
          style={{scaleX: shouldReduceMotion ? scrollYProgress : scaleX}}
        />

        <div className="container-serenity h-full flex items-center justify-between gap-4">
          {/* Logo monogram */}
          <a
            href="#hero"
            onClick={() => setActiveId('')}
            className="font-display text-[20px] lg:text-[20px] font-bold tracking-[-0.02em] text-[#123B5D] shrink-0 py-1"
            aria-label={`${SITE_META.fullName} — Về đầu trang`}
          >
            {SITE_META.monogram}
          </a>

          {/* Desktop centered navigation */}
          <nav
            aria-label="Điều hướng chính"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 text-[16px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'text-[#123B5D]'
                      : 'text-[#29465C]/80 hover:text-[#123B5D]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.svg
                      layoutId="nav-wave-underline"
                      transition={{type: 'spring', stiffness: 380, damping: 32}}
                      viewBox="0 0 60 6"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[4px] w-full text-[#256D9C]"
                    >
                      <path
                        d="M0,3 Q7.5,0.5 15,3 T30,3 T45,3 T60,3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </motion.svg>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right slot: CV button only when cvUrl exists */}
          <div className="flex items-center gap-3 shrink-0">
            {SITE_META.cvUrl ? (
              <a
                href={SITE_META.cvUrl}
                download
                className="hidden lg:inline-flex items-center gap-2 rounded-full bg-[#256D9C] px-4 py-2 text-[13px] font-semibold text-white transition-transform duration-150 hover:bg-[#123B5D] active:scale-[0.98]"
              >
                <Download className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Tải CV</span>
              </a>
            ) : (
              <span className="hidden lg:inline-block w-[42px]" aria-hidden="true" />
            )}

            {/* Mobile menu toggle */}
            <button
              ref={menuBtnRef}
              type="button"
              onClick={toggleMobileMenu}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu-overlay"
              aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full text-[#123B5D] bg-white/70 border border-[#DDF2FA] active:scale-[0.96] transition-transform"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" strokeWidth={1.75} />
              ) : (
                <Menu className="w-5 h-5" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Menu with circular clip-path reveal */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Menu điều hướng"
            initial={
              shouldReduceMotion
                ? {opacity: 0}
                : {clipPath: `circle(0% at ${menuOrigin.x}% ${menuOrigin.y}%)`, opacity: 1}
            }
            animate={
              shouldReduceMotion
                ? {opacity: 1}
                : {clipPath: `circle(150% at ${menuOrigin.x}% ${menuOrigin.y}%)`, opacity: 1}
            }
            exit={
              shouldReduceMotion
                ? {opacity: 0}
                : {clipPath: `circle(0% at ${menuOrigin.x}% ${menuOrigin.y}%)`, opacity: 0.9}
            }
            transition={{duration: shouldReduceMotion ? 0.2 : 0.5, ease: WATER_EASE}}
            className="fixed inset-0 z-40 bg-[#F5FAFC] flex flex-col justify-center px-8 lg:hidden"
          >
            <nav className="flex flex-col gap-5" aria-label="Menu di động">
              {NAV_ITEMS.map((item, idx) => {
                const isActive = activeId === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => handleNavClick(item.id)}
                    initial={shouldReduceMotion ? false : {opacity: 0, y: 18}}
                    animate={{opacity: 1, y: 0}}
                    transition={{
                      duration: 0.45,
                      delay: shouldReduceMotion ? 0 : 0.1 + idx * 0.06,
                      ease: WATER_EASE,
                    }}
                    className={`font-display text-[28px] font-semibold tracking-[-0.015em] py-1 active:scale-[0.98] transition-transform ${
                      isActive ? 'text-[#256D9C]' : 'text-[#123B5D]'
                    }`}
                  >
                    {item.label}
                  </motion.a>
                );
              })}

              {SITE_META.cvUrl && (
                <motion.a
                  href={SITE_META.cvUrl}
                  download
                  initial={shouldReduceMotion ? false : {opacity: 0, y: 18}}
                  animate={{opacity: 1, y: 0}}
                  transition={{
                    duration: 0.45,
                    delay: shouldReduceMotion ? 0 : 0.1 + NAV_ITEMS.length * 0.06,
                    ease: WATER_EASE,
                  }}
                  className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-[#256D9C] px-6 py-3 text-[16px] font-semibold text-white active:scale-[0.98]"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải CV</span>
                </motion.a>
              )}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
