import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EASE_SMOOTH = [0.22, 1, 0.36, 1] as const;

function shouldSkipIntro(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function IntroCurtain() {
  // Inicialização síncrona — 0% flicker garantido
  const [visible, setVisible] = useState<boolean>(() => !shouldSkipIntro());

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => setVisible(false), 1700);
    return () => window.clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="anatomia-christmas-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-obsidian px-6 text-snow"
        >
          {/* Halo laranja + bordô natalino estático (zero flicker) */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 48%, rgba(249,115,22,0.34) 0%, rgba(159,28,43,0.22) 38%, rgba(11,12,16,0.98) 76%)',
            }}
          />

          {/* Raios em SVG vetorial puro com rotação GPU suave */}
          <svg
            viewBox="0 0 600 600"
            className="animate-slow-spin pointer-events-none absolute h-[760px] w-[760px] max-w-none opacity-28"
          >
            <g transform="translate(300,300)" stroke="#f97316" strokeLinecap="round">
              {Array.from({ length: 16 }).map((_, i) => (
                <line
                  key={i}
                  x1="0"
                  y1="-42"
                  x2="0"
                  y2={i % 2 === 0 ? '-270' : '-190'}
                  strokeWidth={i % 2 === 0 ? '2' : '1'}
                  strokeOpacity={i % 2 === 0 ? '0.7' : '0.35'}
                  transform={`rotate(${i * 22.5})`}
                />
              ))}
            </g>
          </svg>

          {/* Apresentação da Marca */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.72, ease: EASE_SMOOTH }}
            className="relative z-10 flex flex-col items-center text-center"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-crimson/90 px-4 py-1 text-[11px] font-bold tracking-[0.22em] text-gold-light uppercase shadow-md">
              🎄 Especial de Natal · 27 Anos 🎄
            </span>

            <p className="mt-5 font-display text-4xl font-extrabold tracking-tight text-snow uppercase sm:text-6xl md:text-7xl">
              Academia <span className="text-flame">Anatomia</span>
            </p>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.78, delay: 0.22, ease: EASE_SMOOTH }}
              className="mt-5 h-[2px] w-40 origin-center bg-gradient-to-r from-transparent via-flame to-transparent"
            />

            <p className="mt-3 text-xs font-medium tracking-[0.24em] text-gold-light/90 uppercase">
              Mantiquira · Xerém, RJ · Academia Escola
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
