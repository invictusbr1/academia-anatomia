import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

const EASE_CINEMA = [0.22, 1, 0.36, 1] as const;

/* 1. KineticText — Letras 3D puras em GPU (zero blur/flicker) */
interface KineticTextProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  inView?: boolean;
  interactive?: boolean;
}

export function KineticText({
  text,
  className = '',
  delay = 0,
  stagger = 0.024,
  inView = true,
  interactive = true,
}: KineticTextProps) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(' ');

  if (prefersReducedMotion) {
    return <span className={className}>{text}</span>;
  }

  let charCounter = 0;

  return (
    <span className="inline-block [perspective:900px]">
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {Array.from(word).map((char, cIdx) => {
            const index = charCounter++;
            const charDelay = delay + index * stagger;

            return (
              <motion.span
                key={`${wIdx}-${cIdx}-${char}`}
                initial={{
                  opacity: 0,
                  y: 26,
                  rotateX: -62,
                  scale: 0.9,
                }}
                {...(inView
                  ? {
                      whileInView: {
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        scale: 1,
                      },
                      viewport: { once: true, amount: 0.2 },
                    }
                  : {
                      animate: {
                        opacity: 1,
                        y: 0,
                        rotateX: 0,
                        scale: 1,
                      },
                    })}
                whileHover={
                  interactive
                    ? {
                        y: -5,
                        scale: 1.14,
                        transition: { type: 'spring', stiffness: 450, damping: 15 },
                      }
                    : undefined
                }
                transition={{
                  duration: 0.56,
                  delay: charDelay,
                  ease: EASE_CINEMA,
                }}
                style={{ transformOrigin: '50% 85%' }}
                className={`inline-block will-change-transform ${className}`}
              >
                {char}
              </motion.span>
            );
          })}
          {wIdx < words.length - 1 && <span className="inline-block">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

/* 2. TiltCard3D — Inclinação 3D + reflexo quente seguindo o mouse */
interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  intensity?: number;
  glare?: boolean;
}

export function TiltCard3D({
  children,
  className = '',
  intensity = 8,
  glare = true,
}: TiltCard3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0.5);
  const rawY = useMotionValue(0.5);
  const springX = useSpring(rawX, { stiffness: 220, damping: 24 });
  const springY = useSpring(rawY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(springY, [0, 1], [intensity, -intensity]);
  const rotateY = useTransform(springX, [0, 1], [-intensity, intensity]);
  const glareBg = useTransform([springX, springY], ([x, y]: number[]) => {
    const px = Math.round((x ?? 0.5) * 100);
    const py = Math.round((y ?? 0.5) * 100);
    return `radial-gradient(circle at ${px}% ${py}%, rgba(249,115,22,0.26) 0%, rgba(244,200,106,0.12) 28%, rgba(249,115,22,0) 60%)`;
  });

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set((e.clientX - rect.left) / rect.width);
    rawY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    setHovered(false);
    rawX.set(0.5);
    rawY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className={className}>
      <motion.div
        ref={cardRef}
        onMouseEnter={() => setHovered(true)}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className="relative h-full w-full will-change-transform"
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBg }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none absolute inset-0 z-30 rounded-[inherit] mix-blend-screen"
          />
        )}
      </motion.div>
    </div>
  );
}

/* 3. MagneticButton — Atração magnética suave ao cursor */
interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticButton({
  children,
  className = '',
  strength = 0.24,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 18 });
  const springY = useSpring(y, { stiffness: 300, damping: 18 });

  if (prefersReducedMotion) {
    return <div className={`inline-block ${className}`}>{children}</div>;
  }

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}

/* 4. CursorAura — Aura laranja/ouro suave seguindo o cursor no desktop */
export function CursorAura() {
  const prefersReducedMotion = useReducedMotion();
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const x = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const y = useSpring(mouseY, { stiffness: 120, damping: 24 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX - 180);
      mouseY.set(e.clientY - 180);
    };
    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden overflow-hidden lg:block"
    >
      <motion.div
        style={{ x, y }}
        className="h-[360px] w-[360px] rounded-full opacity-25 blur-3xl will-change-transform"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(249,115,22,0.6) 0%, rgba(244,200,106,0.22) 45%, rgba(249,115,22,0) 70%)',
          }}
        />
      </motion.div>
    </div>
  );
}
