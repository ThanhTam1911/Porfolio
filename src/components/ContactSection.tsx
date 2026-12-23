import {useState} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {Check, Copy, Download, Mail} from 'lucide-react';
import {CONTACT_DATA, SITE_META} from '../data/portfolioData';
import {WATER_EASE} from './WaterElements';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

export function ContactSection() {
  const shouldReduceMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [copyRippleKey, setCopyRippleKey] = useState(0);
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleCopyEmail = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
    } catch {
      // Fallback textarea copy
      const temp = document.createElement('textarea');
      temp.value = CONTACT_DATA.email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    setCopied(true);
    setCopyRippleKey((k) => k + 1);
    window.setTimeout(() => setCopied(false), 2000);
  };

  const handleBackgroundClick = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    // Do not spawn background ripple if user clicked an interactive link/button
    if ((e.target as HTMLElement).closest('a, button')) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setRipples((prev) => [...prev.slice(-4), {id, x, y}]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 1250);
  };

  return (
    <section
      id="lien-he"
      onClick={handleBackgroundClick}
      className="relative bg-[#123B5D] text-white overflow-hidden pt-20 pb-28 sm:pt-28 sm:pb-36 lg:pt-[128px] lg:pb-[160px]"
    >
      {/* Click-anywhere expanding water ripples (1.2s) */}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="pointer-events-none absolute w-[220px] h-[220px] rounded-full border border-[#83C5E8]/60 animate-ripple-expand"
          style={{left: r.x, top: r.y}}
        />
      ))}

      {/* Centered content column (680px) */}
      <div className="container-serenity relative z-10">
        <div className="mx-auto max-w-[680px] text-center">
          <motion.h2
            initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, ease: WATER_EASE}}
            className="font-display font-bold text-[28px] sm:text-[32px] lg:text-[40px] leading-[1.2] text-white mb-6 py-[0.1em]"
          >
            {CONTACT_DATA.heading}
          </motion.h2>

          <motion.p
            initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.12, ease: WATER_EASE}}
            className="text-[16px] lg:text-[16px] leading-[1.75] text-white/85 mb-10"
          >
            {CONTACT_DATA.body}
          </motion.p>

          {/* Action buttons */}
          <motion.div
            initial={shouldReduceMotion ? false : {opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.24, ease: WATER_EASE}}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-8"
          >
            {/* Primary button: sky-accent layer rises from bottom (scaleY 450ms) */}
            <a
              href={`mailto:${CONTACT_DATA.email}`}
              className="group relative overflow-hidden inline-flex items-center gap-2 rounded-full border border-[#83C5E8] bg-transparent px-7 py-3 text-[16px] font-semibold text-white transition-colors duration-300 hover:text-[#123B5D] active:scale-[0.98]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#83C5E8] origin-bottom scale-y-0 group-hover:scale-y-100 transition-transform duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <Mail className="relative z-10 w-4 h-4" />
              <span className="relative z-10">{CONTACT_DATA.emailLabel}</span>
            </a>

            {/* Secondary button: copy email with 2s "Đã chép" + ripple */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="relative overflow-hidden inline-flex items-center gap-2 rounded-[8px] border border-white/30 bg-white/10 px-5 py-3 text-[16px] font-medium text-white hover:bg-white/20 active:scale-[0.98] transition-all cursor-pointer"
            >
              {copyRippleKey > 0 && !shouldReduceMotion && (
                <span
                  key={copyRippleKey}
                  aria-hidden="true"
                  className="pointer-events-none absolute left-1/2 top-1/2 w-[140px] h-[140px] rounded-full border border-[#83C5E8]/70 animate-ripple-expand"
                />
              )}
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#83C5E8]" />
                  <span>{CONTACT_DATA.copiedLabel}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>{CONTACT_DATA.copyLabel}</span>
                </>
              )}
            </button>

            {/* Optional Download CV button (hidden while cvUrl is null) */}
            {SITE_META.cvUrl && (
              <a
                href={SITE_META.cvUrl}
                download
                className="inline-flex items-center gap-2 rounded-[8px] border border-white/30 bg-white/10 px-5 py-3 text-[16px] font-medium text-white hover:bg-white/20 active:scale-[0.98] transition-all"
              >
                <Download className="w-4 h-4" />
                <span>{CONTACT_DATA.cvLabel}</span>
              </a>
            )}
          </motion.div>

          {/* Zalo · Facebook (no plain-text phone number!) */}
          <motion.div
            initial={shouldReduceMotion ? false : {opacity: 0, y: 18}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.25}}
            transition={{duration: 0.7, delay: shouldReduceMotion ? 0 : 0.36, ease: WATER_EASE}}
            className="flex items-center justify-center gap-4 text-[16px] font-medium text-[#DDF2FA]"
          >
            {CONTACT_DATA.socialLinks.map((link, idx) => (
              <span key={link.id} className="inline-flex items-center gap-4">
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline-offset-4 hover:underline hover:text-[#83C5E8] transition-colors"
                >
                  {link.label}
                </a>
                {idx < CONTACT_DATA.socialLinks.length - 1 && (
                  <span aria-hidden="true" className="text-white/40">
                    ·
                  </span>
                )}
              </span>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Three drifting SVG wave layers along bottom edge (18s / 24s / 30s, opacity 8–16%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[96px] sm:h-[120px] overflow-hidden"
      >
        {/* Wave 1: 30s, opacity 8% */}
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className={`absolute bottom-0 left-0 w-[200%] h-full ${
            shouldReduceMotion ? '' : 'animate-wave-30'
          }`}
        >
          <path
            d="M0,62 C240,18 480,104 720,62 C960,18 1200,104 1440,62 C1680,18 1920,104 2160,62 C2400,18 2640,104 2880,62 L2880,120 L0,120 Z"
            fill="#83C5E8"
            fillOpacity="0.08"
          />
        </svg>

        {/* Wave 2: 24s, opacity 12% */}
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className={`absolute bottom-0 left-0 w-[200%] h-full ${
            shouldReduceMotion ? '' : 'animate-wave-24'
          }`}
        >
          <path
            d="M0,74 C280,110 520,28 720,74 C920,110 1240,28 1440,74 C1640,110 1960,28 2160,74 C2360,110 2680,28 2880,74 L2880,120 L0,120 Z"
            fill="#83C5E8"
            fillOpacity="0.12"
          />
        </svg>

        {/* Wave 3: 18s, opacity 16% */}
        <svg
          viewBox="0 0 2880 120"
          preserveAspectRatio="none"
          className={`absolute bottom-0 left-0 w-[200%] h-full ${
            shouldReduceMotion ? '' : 'animate-wave-18'
          }`}
        >
          <path
            d="M0,84 C200,52 460,112 720,84 C980,52 1220,112 1440,84 C1660,52 1900,112 2160,84 C2420,52 2660,112 2880,84 L2880,120 L0,120 Z"
            fill="#DDF2FA"
            fillOpacity="0.16"
          />
        </svg>
      </div>
    </section>
  );
}
