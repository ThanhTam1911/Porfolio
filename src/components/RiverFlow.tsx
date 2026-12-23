import {motion, useReducedMotion, useScroll, useSpring, useTransform} from 'motion/react';

// Two streams (finance, technology) that join and widen as the reader scrolls
export function RiverFlow() {
  const reduce = useReducedMotion();
  const {scrollYProgress} = useScroll();
  const flow = useSpring(scrollYProgress, {stiffness: 90, damping: 24});
  const width = useTransform(flow, [0.2, 1], [2, 9]);
  const main = 'M30,250 C52,400 8,520 30,660 C52,800 14,900 30,1000';

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 1000"
      preserveAspectRatio="none"
      className="hidden xl:block fixed left-3 top-0 h-screen w-[60px] z-40 pointer-events-none"
    >
      {['M8,0 C8,120 30,150 30,250', 'M52,0 C52,120 30,150 30,250', main].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke={i === 1 ? '#83C5E8' : '#2E8FB8'}
          strokeLinecap="round"
          strokeOpacity={0.75}
          style={{
            strokeWidth: i === 2 ? width : 2,
            pathLength: reduce ? undefined : flow,
          }}
        />
      ))}
    </svg>
  );
}
