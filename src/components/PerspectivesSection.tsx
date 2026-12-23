import {useEffect, useRef, useState} from 'react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {ArrowRight, X} from 'lucide-react';
import {PERSPECTIVE_POSTS, PerspectivePost} from '../data/portfolioData';
import {WATER_EASE} from './WaterElements';

export function PerspectivesSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedPost, setSelectedPost] = useState<PerspectivePost | null>(null);
  const [readProgress, setReadProgress] = useState(0);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!selectedPost) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedPost]);

  // Per specification: hide entire section when no authentic essays exist yet.
  if (PERSPECTIVE_POSTS.length === 0) {
    return null;
  }

  const featured = PERSPECTIVE_POSTS[0];
  const secondary = PERSPECTIVE_POSTS.slice(1, 3);

  const handleOverlayScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = Math.max(el.scrollHeight - el.clientHeight, 1);
    setReadProgress(Math.min(el.scrollTop / max, 1));
  };

  return (
    <section id="goc-nhin" className="section-serenity bg-white overflow-x-clip">
      <div className="container-serenity">
        <motion.p
          initial={shouldReduceMotion ? false : {opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.7, ease: WATER_EASE}}
          className="text-[13px] lg:text-[13px] font-semibold uppercase tracking-[0.14em] text-[#256D9C] mb-3"
        >
          Góc nhìn
        </motion.p>

        <motion.h2
          initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.08, ease: WATER_EASE}}
          className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[1.2] text-[#123B5D] mb-10 py-[0.1em]"
        >
          Góc nhìn
        </motion.h2>

        <motion.div
          aria-hidden="true"
          initial={shouldReduceMotion ? false : {scaleX: 0}}
          whileInView={{scaleX: 1}}
          viewport={{once: true, amount: 0.3}}
          transition={{duration: 0.7, ease: WATER_EASE}}
          className="h-px w-full bg-[#DDF2FA] origin-left mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Featured Article cols 1-7 */}
          <article className="lg:col-span-7">
            <p className="text-[13px] font-medium text-[#56718A] mb-3">
              {featured.date}
            </p>
            <button
              type="button"
              onClick={() => {
                setReadProgress(0);
                setSelectedPost(featured);
              }}
              className="group text-left cursor-pointer"
            >
              <motion.h3
                layoutId={`post-title-${featured.id}`}
                className="font-display font-bold text-[28px] lg:text-[32px] leading-[1.22] text-[#123B5D] mb-4"
              >
                {featured.title}
              </motion.h3>
              <svg
                viewBox="0 0 180 6"
                className="w-[140px] h-[6px] text-[#256D9C] mb-4 overflow-visible"
                aria-hidden="true"
              >
                <path
                  d="M0,3 Q22.5,0 45,3 T90,3 T135,3 T180,3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeDasharray="190"
                  strokeDashoffset="190"
                  className="transition-[stroke-dashoffset] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[stroke-dashoffset:0]"
                />
              </svg>
              <p className="text-[16px] lg:text-[16px] leading-[1.75] text-[#29465C] mb-5">
                {featured.excerpt}
              </p>
              <span className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#256D9C]">
                <span>Đọc bài</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-[6px]" />
              </span>
            </button>
          </article>

          {/* Secondary Articles cols 8-12 */}
          {secondary.length > 0 && (
            <div className="lg:col-span-5 lg:border-l lg:border-[#DDF2FA] lg:pl-10 space-y-8">
              {secondary.map((post) => (
                <article key={post.id} className="pb-8 border-b border-[#DDF2FA] last:border-b-0 last:pb-0">
                  <p className="text-[13px] font-medium text-[#56718A] mb-2">
                    {post.date}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setReadProgress(0);
                      setSelectedPost(post);
                    }}
                    className="group text-left cursor-pointer"
                  >
                    <motion.h3
                      layoutId={`post-title-${post.id}`}
                      className="font-display font-semibold text-[20px] lg:text-[20px] leading-[1.35] text-[#123B5D] mb-2"
                    >
                      {post.title}
                    </motion.h3>
                    <p className="text-[16px] leading-[1.65] text-[#29465C] mb-3">
                      {post.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#256D9C]">
                      <span>Đọc bài</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-[6px]" />
                    </span>
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Reading overlay (680px column, 2px reading progress bar) */}
      <AnimatePresence>
        {selectedPost && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="perspective-reader-title"
            initial={{opacity: 0}}
            animate={{opacity: 1}}
            exit={{opacity: 0}}
            className="fixed inset-0 z-50 bg-[#F5FAFC] flex flex-col"
          >
            <div className="h-[2px] w-full bg-[#DDF2FA]">
              <div
                className="h-full bg-[#256D9C] origin-left transition-transform duration-75"
                style={{transform: `scaleX(${readProgress})`}}
              />
            </div>

            <div className="container-serenity flex items-center justify-between py-4 border-b border-[#DDF2FA]">
              <span className="text-[13px] font-medium text-[#56718A]">
                {selectedPost.date}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPost(null)}
                aria-label="Đóng bài viết"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#DDF2FA] text-[#123B5D] hover:bg-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              ref={overlayRef}
              onScroll={handleOverlayScroll}
              className="flex-1 overflow-y-auto px-5 py-12"
            >
              <article className="mx-auto max-w-[680px]">
                <motion.h2
                  id="perspective-reader-title"
                  layoutId={`post-title-${selectedPost.id}`}
                  className="font-display font-bold text-[32px] sm:text-[38px] leading-[1.2] text-[#123B5D] mb-8"
                >
                  {selectedPost.title}
                </motion.h2>
                <motion.div
                  initial={{opacity: 0, y: 12}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.45, delay: 0.2, ease: WATER_EASE}}
                  className="space-y-6 text-[16px] leading-[1.85] text-[#29465C]"
                >
                  {selectedPost.content.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </motion.div>
              </article>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
