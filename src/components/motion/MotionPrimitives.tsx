import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { cn } from '@/lib/utils';

export const EDV_EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const EDV_SPRING_SNAPPY = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 32,
  mass: 0.8,
};

export const EDV_SPRING_GENTLE = {
  type: 'spring' as const,
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

/**
 * Word-level blur & lift text reveal adapted from React Bits BlurText.
 * Keeps an accessible sr-only full string and respects prefers-reduced-motion.
 */
export function BlurText({
  text,
  className,
  as = 'h1',
  delayMs = 45,
}: {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'p' | 'span';
  delayMs?: number;
}) {
  const prefersReduced = useReducedMotion();
  const words = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  const Tag = as;

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag aria-label={text} className={className}>
      <span aria-hidden="true" className="inline">
        {words.map((word, idx) => (
          <React.Fragment key={`${word}-${idx}`}>
            <motion.span
              className="inline-block will-change-[transform,opacity,filter]"
              initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.45,
                delay: idx * (delayMs / 1000),
                ease: EDV_EASE_OUT,
              }}
            >
              {word}
            </motion.span>
            {idx < words.length - 1 ? ' ' : null}
          </React.Fragment>
        ))}
      </span>
    </Tag>
  );
}

/**
 * Spring-interpolated tabular numeric counter adapted from Motion-Primitives AnimatedNumber.
 */
export function SlidingNumber({
  value,
  prefix = '',
  suffix = '',
  locale = 'en-IN',
  className,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  locale?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const spring = useSpring(value, {
    stiffness: 180,
    damping: 24,
    mass: 0.7,
  });
  const [display, setDisplay] = useState(() =>
    `${prefix}${Math.round(value).toLocaleString(locale)}${suffix}`
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(`${prefix}${Math.round(value).toLocaleString(locale)}${suffix}`);
      return;
    }
    spring.set(value);
  }, [value, prefix, suffix, locale, spring, prefersReduced]);

  useEffect(() => {
    if (prefersReduced) return;
    const unsubscribe = spring.on('change', (latest) => {
      setDisplay(`${prefix}${Math.round(latest).toLocaleString(locale)}${suffix}`);
    });
    return unsubscribe;
  }, [spring, prefix, suffix, locale, prefersReduced]);

  return <span className={cn('font-mono tabular-nums', className)}>{display}</span>;
}

/**
 * GPU-composited text shimmer adapted from Motion-Primitives TextShimmer.
 */
export function TextShimmer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <span className={cn('edv-text-shimmer font-medium', className)}>{children}</span>;
}

/**
 * Light-mode calibrated SpotlightCard adapted from React Bits SpotlightCard.
 * Uses radial CSS background + pointer tracking without causing React re-renders.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(29, 78, 216, 0.075)',
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
}) {
  const prefersReduced = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);
  const [hovered, setHovered] = useState(false);

  const background = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, ${spotlightColor}, transparent 75%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'touch') setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      className={cn(
        'relative rounded-xl bg-white border border-[#E3E8F0] transition-[border-color,box-shadow] duration-200 hover:border-[#CBD5E1]',
        className
      )}
    >
      {!prefersReduced ? (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-200"
          style={{
            background,
            opacity: hovered ? 1 : 0,
          }}
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

/**
 * Subtle CSS Motion Path border runner adapted from Magic UI BorderBeam.
 */
export function BorderBeam({ className }: { className?: string }) {
  return (
    <div aria-hidden="true" className={cn('edv-border-beam-track', className)}>
      <div className="edv-border-beam-runner" />
    </div>
  );
}

/**
 * Subtle 3D tilt frame adapted from Motion-Primitives Tilt.
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function TiltStage({
  children,
  className,
  maxTilt = 2.2,
}: {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(useTransform(rawY, [-0.5, 0.5], [maxTilt, -maxTilt]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(rawX, [-0.5, 0.5], [-maxTilt, maxTilt]), {
    stiffness: 180,
    damping: 22,
  });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType === 'touch') return;
        const rect = ref.current?.getBoundingClientRect();
        if (!rect || rect.width === 0 || rect.height === 0) return;
        rawX.set((e.clientX - rect.left) / rect.width - 0.5);
        rawY.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onPointerLeave={() => {
        rawX.set(0);
        rawY.set(0);
      }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1400,
      }}
      className={cn('will-change-transform', className)}
    >
      {children}
    </motion.div>
  );
}

/**
 * IntersectionObserver + ResizeObserver gated 2D canvas background grid adapted from Magic UI FlickeringGrid.
 */
export function FlickeringGrid({
  className,
  squareSize = 3,
  gridGap = 14,
  color = '#1D4ED8',
  maxOpacity = 0.09,
  flickerChance = 0.08,
}: {
  className?: string;
  squareSize?: number;
  gridGap?: number;
  color?: string;
  maxOpacity?: number;
  flickerChance?: number;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.05,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let cols = 0;
    let rows = 0;
    let opacities = new Float32Array(0);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const setup = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (width === 0 || height === 0) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      cols = Math.max(1, Math.floor(width / (squareSize + gridGap)));
      rows = Math.max(1, Math.floor(height / (squareSize + gridGap)));
      opacities = new Float32Array(cols * rows);
      for (let i = 0; i < opacities.length; i++) {
        opacities[i] = Math.random() * maxOpacity;
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = color;
      for (let c = 0; c < cols; c++) {
        for (let r = 0; r < rows; r++) {
          const idx = c * rows + r;
          ctx.globalAlpha = opacities[idx];
          ctx.fillRect(
            c * (squareSize + gridGap) * dpr,
            r * (squareSize + gridGap) * dpr,
            squareSize * dpr,
            squareSize * dpr
          );
        }
      }
      ctx.globalAlpha = 1;
    };

    setup();
    draw();

    const ro = new ResizeObserver(() => {
      setup();
      draw();
    });
    ro.observe(container);

    if (prefersReduced || !inView) {
      return () => ro.disconnect();
    }

    let last = performance.now();
    const tick = (now: number) => {
      if (now - last > 120) {
        last = now;
        for (let i = 0; i < opacities.length; i++) {
          if (Math.random() < flickerChance) {
            opacities[i] = Math.random() * maxOpacity;
          }
        }
        draw();
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [squareSize, gridGap, color, maxOpacity, flickerChance, inView, prefersReduced]);

  return (
    <div ref={containerRef} aria-hidden="true" className={cn('pointer-events-none', className)}>
      <canvas ref={canvasRef} className="w-full h-full block" />
    </div>
  );
}

/**
 * Quadratic Bezier SVG connection beam adapted from Magic UI AnimatedBeam.
 */
export function AnimatedBeam({
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 4.2,
  delay = 0,
  pathColor = '#CBD5E1',
  gradientStartColor = '#3B82F6',
  gradientStopColor = '#1D4ED8',
}: {
  containerRef: React.RefObject<HTMLElement | null>;
  fromRef: React.RefObject<HTMLElement | null>;
  toRef: React.RefObject<HTMLElement | null>;
  curvature?: number;
  reverse?: boolean;
  duration?: number;
  delay?: number;
  pathColor?: string;
  gradientStartColor?: string;
  gradientStopColor?: string;
}) {
  const id = useId();
  const prefersReduced = useReducedMotion();
  const [pathD, setPathD] = useState('');
  const [svgDims, setSvgDims] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const updatePath = () => {
      const container = containerRef.current;
      const fromEl = fromRef.current;
      const toEl = toRef.current;
      if (!container || !fromEl || !toEl) return;

      const cRect = container.getBoundingClientRect();
      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();

      const startX = fRect.left - cRect.left + fRect.width / 2;
      const startY = fRect.top - cRect.top + fRect.height / 2;
      const endX = tRect.left - cRect.left + tRect.width / 2;
      const endY = tRect.top - cRect.top + tRect.height / 2;
      const controlY = (startY + endY) / 2 - curvature;

      setSvgDims({ width: cRect.width, height: cRect.height });
      setPathD(`M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`);
    };

    updatePath();
    const ro = new ResizeObserver(updatePath);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', updatePath);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', updatePath);
    };
  }, [containerRef, fromRef, toRef, curvature]);

  if (!pathD || svgDims.width === 0) return null;

  return (
    <svg
      aria-hidden="true"
      width={svgDims.width}
      height={svgDims.height}
      viewBox={`0 0 ${svgDims.width} ${svgDims.height}`}
      fill="none"
      className="pointer-events-none absolute inset-0"
    >
      <path d={pathD} stroke={pathColor} strokeWidth={1.5} strokeOpacity={0.55} strokeLinecap="round" />
      {!prefersReduced ? (
        <path
          d={pathD}
          stroke={`url(#${id})`}
          strokeWidth={2.25}
          strokeLinecap="round"
        />
      ) : null}
      <defs>
        <motion.linearGradient
          id={id}
          gradientUnits="userSpaceOnUse"
          initial={{
            x1: reverse ? '90%' : '-10%',
            x2: reverse ? '100%' : '0%',
            y1: '0%',
            y2: '0%',
          }}
          animate={{
            x1: reverse ? ['-10%', '100%'] : ['-10%', '110%'],
            x2: reverse ? ['-20%', '90%'] : ['0%', '120%'],
          }}
          transition={{
            repeat: Infinity,
            repeatDelay: 0.4,
            duration,
            delay,
            ease: 'linear',
          }}
        >
          <stop stopColor={gradientStartColor} stopOpacity="0" />
          <stop offset="35%" stopColor={gradientStartColor} stopOpacity="0.95" />
          <stop offset="65%" stopColor={gradientStopColor} stopOpacity="0.95" />
          <stop offset="100%" stopColor={gradientStopColor} stopOpacity="0" />
        </motion.linearGradient>
      </defs>
    </svg>
  );
}
