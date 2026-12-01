import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  ChevronLeft,
  ChevronRight,
  Dumbbell,
  Expand,
  Flame,
  GraduationCap,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  GALLERY_CARDS,
  MODALITIES,
  buildWhatsAppUrl,
  type GalleryCard,
  type GymModality,
  type ModalityCategory,
} from '../data/gymData';
import { KineticText, TiltCard3D } from './MotionPrimitives';

const TABS: readonly { id: ModalityCategory; label: string }[] = [
  { id: 'todos', label: 'Tudo (6)' },
  { id: 'treinos', label: 'Treinos & Aulas' },
  { id: 'escola', label: 'Academia Escola' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

function ModalityIcon({ iconKey }: { iconKey: GymModality['iconKey'] }) {
  const cls = 'h-5 w-5';
  switch (iconKey) {
    case 'dumbbell':
      return <Dumbbell className={cls} aria-hidden="true" />;
    case 'users':
      return <Users className={cls} aria-hidden="true" />;
    case 'flame':
      return <Flame className={cls} aria-hidden="true" />;
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'award':
      return <Award className={cls} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={cls} aria-hidden="true" />;
  }
}

export function ModalitiesAndGallery() {
  const [activeTab, setActiveTab] = useState<ModalityCategory>('todos');
  const [activePhoto, setActivePhoto] = useState<GalleryCard | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    activeTab === 'todos'
      ? MODALITIES
      : MODALITIES.filter((m) => m.category === activeTab);

  const photoIndex = activePhoto
    ? GALLERY_CARDS.findIndex((p) => p.id === activePhoto.id)
    : -1;

  useEffect(() => {
    if (!activePhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePhoto(null);
      if (e.key === 'ArrowRight' && photoIndex >= 0) {
        const next = GALLERY_CARDS[(photoIndex + 1) % GALLERY_CARDS.length];
        if (next) setActivePhoto(next);
      }
      if (e.key === 'ArrowLeft' && photoIndex >= 0) {
        const prev =
          GALLERY_CARDS[(photoIndex - 1 + GALLERY_CARDS.length) % GALLERY_CARDS.length];
        if (prev) setActivePhoto(prev);
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activePhoto, photoIndex]);

  return (
    <>
      {/* Modalidades & Diferenciais */}
      <section id="modalidades" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold tracking-[0.22em] text-flame uppercase">
                Modalidades &amp; Academia Escola
              </p>
              <h2 className="mt-2 font-display text-3xl leading-tight font-extrabold text-snow sm:text-5xl">
                <KineticText text="Treino sério," stagger={0.022} />{' '}
                <KineticText
                  text="energia real."
                  delay={0.28}
                  stagger={0.024}
                  className="text-flame-shimmer"
                />
              </h2>
              <p className="mt-3 text-base text-muted">
                Conheça o que faz da Academia Anatomia referência em Mantiquira e Xerém há
                27 anos.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filtrar modalidades"
              className="inline-flex shrink-0 flex-wrap gap-1.5 rounded-2xl border border-graphite-border bg-carbon p-1.5 lg:flex-nowrap lg:rounded-full"
            >
              {TABS.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
                      isActive ? 'text-obsidian' : 'text-snow/80 hover:text-snow'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="anatomia-tab-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-full bg-flame shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.55, delay: idx * 0.06, ease: EASE }}
              >
                <TiltCard3D intensity={7} className="h-full rounded-2xl">
                  <article className="group flex h-full flex-col justify-between rounded-2xl border border-graphite-border bg-carbon p-6 shadow-sm transition-colors hover:border-flame/60">
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-flame/15 text-flame transition-colors duration-300 group-hover:bg-flame group-hover:text-obsidian">
                          <ModalityIcon iconKey={item.iconKey} />
                        </div>
                        <span className="rounded-full border border-graphite-border bg-graphite px-3 py-1 text-[11px] font-semibold text-gold-light">
                          {item.badge}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-xl font-bold text-snow">
                        {item.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-graphite-border/80 pt-4">
                      <a
                        href={buildWhatsAppUrl(
                          `Olá! Gostaria de saber mais sobre "${item.name}" na Academia Anatomia (horários e condições).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-flame transition-colors group-hover:text-gold-light"
                      >
                        Consultar no WhatsApp
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria Visual em 3D */}
      <section
        id="estrutura"
        className="border-t border-graphite-border bg-carbon/60 px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-gold-light uppercase">
              Viva a experiência Anatomia
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-extrabold text-snow sm:text-5xl">
              <KineticText text="Um lugar feito para" stagger={0.022} />{' '}
              <KineticText
                text="você não desistir."
                delay={0.32}
                stagger={0.024}
                className="text-flame-shimmer"
              />
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {GALLERY_CARDS.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={
                  prefersReducedMotion
                    ? false
                    : {
                        opacity: 0,
                        y: 30,
                        clipPath: 'inset(10% 0% 10% 0% round 24px)',
                      }
                }
                whileInView={{
                  opacity: 1,
                  y: 0,
                  clipPath: 'inset(0% 0% 0% 0% round 20px)',
                }}
                viewport={{ once: true, amount: 0.16 }}
                transition={{ duration: 0.8, delay: idx * 0.08, ease: EASE }}
                className={card.span}
              >
                <TiltCard3D intensity={6} className="h-full rounded-3xl">
                  <figure className="group h-full overflow-hidden rounded-3xl border border-graphite-border bg-obsidian shadow-lg">
                    <button
                      type="button"
                      onClick={() => setActivePhoto(card)}
                      aria-label={`Ampliar foto: ${card.title}`}
                      className="relative block w-full overflow-hidden text-left"
                    >
                      <div
                        className={`w-full overflow-hidden ${
                          idx === 0 ? 'aspect-[16/9] sm:aspect-[21/9]' : 'aspect-[16/11]'
                        }`}
                      >
                        <img
                          src={card.src}
                          alt={card.alt}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                        />
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/20 to-transparent"
                      />

                      <span className="absolute top-4 left-4 rounded-full bg-flame px-3.5 py-1 text-[11px] font-bold tracking-wide text-obsidian shadow">
                        {card.tag}
                      </span>

                      <span
                        aria-hidden="true"
                        className="absolute top-4 right-4 flex h-9 w-9 scale-90 items-center justify-center rounded-full bg-obsidian/80 text-snow opacity-0 backdrop-blur-sm transition-all duration-200 group-hover:scale-100 group-hover:opacity-100"
                      >
                        <Expand className="h-4 w-4" />
                      </span>

                      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
                        <h3 className="font-display text-2xl font-bold text-snow sm:text-3xl">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-snow/80 sm:text-sm">
                          {card.caption}
                        </p>
                      </div>
                    </button>
                  </figure>
                </TiltCard3D>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePhoto(null)}
            role="dialog"
            aria-modal="true"
            aria-label={`Foto ampliada: ${activePhoto.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              aria-label="Fechar foto"
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-snow hover:bg-white/25 sm:top-6 sm:right-6"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (photoIndex < 0) return;
                const prev =
                  GALLERY_CARDS[
                    (photoIndex - 1 + GALLERY_CARDS.length) % GALLERY_CARDS.length
                  ];
                if (prev) setActivePhoto(prev);
              }}
              aria-label="Foto anterior"
              className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-snow hover:bg-white/25 sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                if (photoIndex < 0) return;
                const next = GALLERY_CARDS[(photoIndex + 1) % GALLERY_CARDS.length];
                if (next) setActivePhoto(next);
              }}
              aria-label="Próxima foto"
              className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-snow hover:bg-white/25 sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activePhoto.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] max-w-4xl flex-col items-center text-center"
            >
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[74vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <p className="mt-4 font-display text-xl font-bold text-snow">
                {activePhoto.title}
              </p>
              <p className="mt-1 max-w-xl text-sm text-muted">{activePhoto.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
