import {motion, useReducedMotion} from 'motion/react';

export const WATER_EASE = [0.22, 1, 0.36, 1] as const;

interface WaveSectionDividerProps {
  topColor?: string;
  bottomColor?: string;
  strokeColor?: string;
  variant?: 'gentle' | 'deep' | 'reverse';
  className?: string;
}

/**
 * Curved SVG section divider (80px tall) that draws its path stroke once in 1.1s on view.
 */
export function WaveSectionDivider({
  topColor = 'transparent',
  bottomColor = 'transparent',
  strokeColor = '#83C5E8',
  variant = 'gentle',
  className = '',
}: WaveSectionDividerProps) {
  const shouldReduceMotion = useReducedMotion();

  const linePath =
    variant === 'deep'
      ? 'M0,42 C240,78 480,8 760,40 C1040,72 1260,16 1440,46'
      : variant === 'reverse'
        ? 'M0,50 C320,10 620,76 960,36 C1180,10 1340,38 1440,30'
        : 'M0,36 C360,78 720,4 1080,46 C1260,68 1360,42 1440,34';

  const fillPath = `${linePath} L1440,80 L0,80 Z`;

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none -mt-px -mb-px select-none ${className}`}
      style={{backgroundColor: topColor}}
    >
      <svg
        viewBox="0 0 1440 80"
        preserveAspectRatio="none"
        className="block w-full h-[56px] sm:h-[72px] lg:h-[80px]"
      >
        {bottomColor !== 'transparent' && (
          <path d={fillPath} fill={bottomColor} />
        )}
        <motion.path
          d={linePath}
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeOpacity="0.65"
          vectorEffect="non-scaling-stroke"
          initial={shouldReduceMotion ? {pathLength: 1, opacity: 1} : {pathLength: 0, opacity: 0.4}}
          whileInView={{pathLength: 1, opacity: 1}}
          viewport={{once: true, amount: 0.25}}
          transition={{duration: 1.1, ease: WATER_EASE}}
        />
      </svg>
    </div>
  );
}

interface WaterRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function WaterReveal({children, className = '', delay = 0}: WaterRevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{opacity: 0, y: 24}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.25}}
      transition={{duration: 0.7, delay, ease: WATER_EASE}}
      className={className}
    >
      {children}
    </motion.div>
  );
}
