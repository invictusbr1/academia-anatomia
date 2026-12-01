import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Flame, MapPin, Sparkles } from 'lucide-react';
import { GYM, STATS, buildWhatsAppUrl } from '../data/gymData';
import { KineticText, MagneticButton, TiltCard3D } from './MotionPrimitives';

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const photoY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -28]
  );

  const introDelay = prefersReducedMotion ? 0 : 1.55;

  return (
    <section
      id="inicio"
      ref={heroRef}
      className="relative overflow-hidden bg-gradient-to-b from-obsidian via-[#13141a] to-carbon px-4 pt-12 pb-20 sm:px-6 sm:pt-16 sm:pb-28 lg:px-8"
    >
      {/* Brilhos ambientais quentes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-flame/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-80 w-80 rounded-full bg-crimson/20 blur-3xl"
      />

      {/* Raios vetoriais SVG (100% GPU, zero flicker) */}
      <svg
        viewBox="0 0 600 600"
        aria-hidden="true"
        className="animate-slow-spin pointer-events-none absolute -top-44 -right-32 z-0 h-[660px] w-[660px] opacity-15"
      >
        <g transform="translate(300,300)" stroke="#f97316" strokeLinecap="round">
          {Array.from({ length: 16 }).map((_, i) => (
            <line
              key={i}
              x1="0"
              y1="-40"
              x2="0"
              y2={i % 2 === 0 ? '-265' : '-185'}
              strokeWidth={i % 2 === 0 ? '2' : '1'}
              strokeOpacity={i % 2 === 0 ? '0.65' : '0.35'}
              transform={`rotate(${i * 22.5})`}
            />
          ))}
        </g>
      </svg>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Coluna Editorial */}
        <div className="lg:col-span-6">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: introDelay, ease: EASE }}
            className="mb-5 inline-flex flex-wrap items-center gap-2"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/40 bg-crimson/90 px-3.5 py-1.5 text-xs font-bold text-gold-light shadow-sm">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              🎄 Especial Natal &amp; 27 Anos
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-graphite-border bg-carbon px-3.5 py-1.5 text-xs font-medium text-snow/90">
              <MapPin className="h-3.5 w-3.5 text-flame" aria-hidden="true" />
              {GYM.locationShort}
            </span>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, letterSpacing: '0.38em' }}
            animate={{ opacity: 1, letterSpacing: '0.24em' }}
            transition={{ duration: 0.75, delay: introDelay + 0.08, ease: EASE }}
            className="text-xs font-bold text-flame uppercase"
          >
            Academia Escola · Mantiquira, Xerém
          </motion.p>

          {/* Título com Letras 3D Cinéticas + Shimmer Laranja/Ouro */}
          <h1 className="mt-3 font-display text-4xl leading-[1.04] font-extrabold tracking-tight text-snow sm:text-5xl lg:text-[62px]">
            <span className="block">
              <KineticText
                text="27 anos promovendo"
                delay={introDelay + 0.12}
                stagger={0.022}
                inView={false}
              />
            </span>
            <span className="mt-1 block">
              <KineticText
                text="saúde e evolução."
                delay={introDelay + 0.45}
                stagger={0.024}
                inView={false}
                className="text-flame-shimmer"
              />
            </span>
          </h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: introDelay + 0.62, ease: EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
          >
            <strong className="font-semibold text-snow">{GYM.motto}</strong> Treine em uma{' '}
            <strong className="font-semibold text-snow">Academia Escola</strong> referência
            em Xerém — com musculação,{' '}
            <strong className="font-semibold text-flame">aulas coletivas gratuitas</strong>{' '}
            e <strong className="font-semibold text-snow">karatê</strong>.
          </motion.p>

          {/* Botões Magnéticos */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: introDelay + 0.74, ease: EASE }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Vim pelo site de Natal da Academia Anatomia e quero saber os planos e horários disponíveis!'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine group inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-bold text-obsidian shadow-lg transition-colors hover:bg-flame-bright"
              >
                <Flame className="h-4 w-4" aria-hidden="true" />
                Consultar planos no WhatsApp
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#modalidades"
                className="inline-flex items-center gap-2 rounded-full border border-graphite-border bg-carbon/90 px-6 py-3.5 text-sm font-semibold text-snow transition-colors hover:border-flame hover:text-flame"
              >
                Ver modalidades
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>
          </motion.div>

          {/* Métricas Reais */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: introDelay + 0.86, ease: EASE }}
            className="mt-9 grid grid-cols-3 gap-4 border-t border-graphite-border pt-6"
          >
            {STATS.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-extrabold text-snow sm:text-3xl">
                  {stat.value}
                  <span className="ml-1 text-base font-bold text-flame">{stat.suffix}</span>
                </p>
                <p className="mt-1 text-[11px] leading-snug text-muted sm:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Coluna Visual 3D */}
        <motion.div
          style={{ y: photoY }}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 30, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: introDelay + 0.2, ease: EASE }}
          className="lg:col-span-6"
        >
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-gradient-to-tr from-flame/30 via-transparent to-crimson/30 blur-2xl"
            />

            <TiltCard3D intensity={8} className="rounded-3xl">
              <div className="overflow-hidden rounded-3xl border border-graphite-border bg-carbon shadow-[0_28px_72px_rgba(0,0,0,0.65)]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="./fotos/hero-academia.jpg"
                    alt="Interior moderno da Academia Anatomia com musculação e iluminação quente"
                    loading="eager"
                    fetchPriority="high"
                    className="h-full w-full object-cover brightness-[1.04] contrast-[1.06]"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-graphite-border bg-obsidian/95 px-5 py-4 sm:px-6">
                  <div>
                    <p className="text-xs font-bold tracking-wide text-gold-light uppercase">
                      Ao lado da Drogaria Pacheco · Mantiquira
                    </p>
                    <p className="mt-0.5 text-xs text-muted">
                      WhatsApp oficial: <strong className="text-snow">{GYM.whatsappDisplay}</strong>
                    </p>
                  </div>
                  <span className="rounded-full bg-flame/15 px-3.5 py-1 text-xs font-bold text-flame">
                    Coletivas Gratuitas
                  </span>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
