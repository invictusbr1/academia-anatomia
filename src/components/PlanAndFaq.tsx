import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  Flame,
  Instagram,
  MapPin,
  MessageCircle,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { FAQ_ITEMS, GYM, buildWhatsAppUrl } from '../data/gymData';
import { KineticText, MagneticButton } from './MotionPrimitives';

const GOAL_OPTIONS = [
  '🎄 Plano Especial de Natal',
  'Musculação & Hipertrofia',
  'Emagrecimento & Saúde',
  'Aulas Coletivas Gratuitas',
  'Karatê',
] as const;

const SHIFT_OPTIONS = ['Manhã', 'Tarde', 'Noite'] as const;
const EASE = [0.22, 1, 0.36, 1] as const;

export function PlanAndFaq() {
  const prefersReducedMotion = useReducedMotion();
  const [goal, setGoal] = useState<(typeof GOAL_OPTIONS)[number]>('🎄 Plano Especial de Natal');
  const [shift, setShift] = useState<(typeof SHIFT_OPTIONS)[number]>('Manhã');
  const [studentName, setStudentName] = useState('');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const customMessage = [
    `Olá! Vim pelo site de Natal da Academia Anatomia e quero começar a treinar!`,
    `• Interesse: ${goal}`,
    `• Turno preferido: ${shift}`,
    studentName.trim() ? `• Nome: ${studentName.trim()}` : null,
    `Podem me passar os planos, horários e condições de matrícula?`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <>
      {/* Montador de Matrícula / Aula Experimental no WhatsApp */}
      <section
        id="matricula"
        className="border-y border-graphite-border bg-carbon px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-gold-light uppercase">
              🎄 Comece ainda este ano
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-extrabold text-snow sm:text-5xl">
              <KineticText text="Dê o primeiro passo" stagger={0.022} />{' '}
              <KineticText
                text="hoje mesmo."
                delay={0.32}
                stagger={0.025}
                className="text-flame-shimmer"
              />
            </h2>
            <p className="mt-3 text-base text-muted">
              Escolha seu objetivo e turno abaixo para abrir o WhatsApp com sua mensagem
              pronta. Nossa equipe responde com planos, horários e grade das coletivas
              gratuitas.
            </p>
          </div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="mt-10 rounded-3xl border border-graphite-border bg-obsidian p-6 shadow-xl sm:p-8 lg:p-10"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                {/* Interesse */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-snow uppercase">
                    <Flame className="h-3.5 w-3.5 text-flame" aria-hidden="true" />
                    Qual o seu objetivo?
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {GOAL_OPTIONS.map((option) => {
                      const active = goal === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setGoal(option)}
                          aria-pressed={active}
                          className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${
                            active
                              ? 'bg-flame text-obsidian shadow-sm'
                              : 'border border-graphite-border bg-carbon text-snow/85 hover:border-flame/60'
                          }`}
                        >
                          {option}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Turno e Nome */}
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <span className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-snow uppercase">
                      <Clock className="h-3.5 w-3.5 text-flame" aria-hidden="true" />
                      Turno preferido
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {SHIFT_OPTIONS.map((opt) => {
                        const active = shift === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() => setShift(opt)}
                            aria-pressed={active}
                            className={`rounded-full px-4 py-2 text-xs font-bold transition-all ${
                              active
                                ? 'bg-crimson text-snow shadow-sm'
                                : 'border border-graphite-border bg-carbon text-snow/85 hover:border-gold/50'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <label className="block">
                    <span className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-snow uppercase">
                      <User className="h-3.5 w-3.5 text-flame" aria-hidden="true" />
                      Seu nome (opcional)
                    </span>
                    <input
                      type="text"
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Como podemos te chamar?"
                      className="mt-2 w-full rounded-xl border border-graphite-border bg-carbon px-4 py-2.5 text-sm text-snow placeholder:text-muted/60 focus:border-flame"
                    />
                  </label>
                </div>
              </div>

              {/* Prévia e Botão WhatsApp */}
              <div className="flex flex-col justify-between rounded-2xl border border-graphite-border bg-carbon p-6 lg:col-span-5">
                <div>
                  <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-flame uppercase">
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Prévia da mensagem
                  </div>
                  <p className="mt-3 whitespace-pre-line rounded-xl border border-graphite-border/80 bg-obsidian p-4 text-xs leading-relaxed text-snow/90 sm:text-sm">
                    {customMessage}
                  </p>
                </div>

                <div className="mt-5">
                  <MagneticButton className="w-full" strength={0.14}>
                    <a
                      href={buildWhatsAppUrl(customMessage)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-shine inline-flex w-full items-center justify-center gap-2 rounded-full bg-flame px-6 py-3.5 text-sm font-bold text-obsidian shadow-md transition-colors hover:bg-flame-bright"
                    >
                      Enviar no WhatsApp ({GYM.whatsappDisplay})
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </MagneticButton>
                  <p className="mt-3 text-center text-xs text-muted">
                    Nenhum dado é salvo pelo site — atendimento direto no WhatsApp.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Localização e FAQ */}
      <section id="localizacao" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-bold tracking-[0.22em] text-flame uppercase">
              Onde estamos &amp; dúvidas
            </p>
            <h2 className="mt-2 font-display text-3xl leading-tight font-extrabold text-snow sm:text-4xl">
              <KineticText text="Venha treinar em" stagger={0.022} />{' '}
              <KineticText
                text="Mantiquira."
                delay={0.28}
                stagger={0.025}
                className="text-flame-shimmer"
              />
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Fácil acesso ao lado da Drogaria Pacheco em Mantiquira, Xerém — Duque de
              Caxias, RJ.
            </p>

            <div className="mt-6 space-y-4 rounded-2xl border border-graphite-border bg-carbon p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-flame" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-snow">Endereço</p>
                  <p className="mt-0.5 text-sm text-muted">{GYM.address}</p>
                  <a
                    href={GYM.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-flame hover:text-gold-light"
                  >
                    Abrir rota no Google Maps
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="h-px bg-graphite-border" />

              <div className="flex items-center gap-3">
                <MessageCircle className="h-5 w-5 shrink-0 text-flame" aria-hidden="true" />
                <div>
                  <p className="text-xs text-muted">WhatsApp Oficial</p>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-snow hover:text-flame"
                  >
                    {GYM.whatsappDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Instagram className="h-5 w-5 shrink-0 text-flame" aria-hidden="true" />
                <div>
                  <p className="text-xs text-muted">Instagram</p>
                  <a
                    href={GYM.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-bold text-snow hover:text-flame"
                  >
                    {GYM.instagramHandle}{' '}
                    <span className="font-normal text-muted">· {GYM.followersBadge}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3 lg:col-span-7">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={item.question}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: EASE }}
                  className="overflow-hidden rounded-2xl border border-graphite-border bg-carbon transition-colors hover:border-flame/50"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="font-display text-lg font-bold text-snow sm:text-xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`h-5 w-5 shrink-0 text-flame transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-graphite-border px-6 pt-4 pb-6 text-sm leading-relaxed text-muted sm:text-base">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Banner Final Natalino */}
      <section className="px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-gold/30 bg-gradient-to-br from-crimson-dark via-carbon to-pine px-6 py-16 text-center text-snow shadow-2xl sm:px-12"
        >
          <svg
            viewBox="0 0 600 600"
            aria-hidden="true"
            className="animate-slow-spin pointer-events-none absolute -top-40 left-1/2 h-[540px] w-[540px] -translate-x-1/2 opacity-20"
          >
            <g transform="translate(300,300)" stroke="#fae0a5" strokeLinecap="round">
              {Array.from({ length: 16 }).map((_, i) => (
                <line
                  key={i}
                  x1="0"
                  y1="-35"
                  x2="0"
                  y2={i % 2 === 0 ? '-240' : '-170'}
                  strokeWidth={i % 2 === 0 ? '2' : '1'}
                  strokeOpacity={i % 2 === 0 ? '0.7' : '0.35'}
                  transform={`rotate(${i * 22.5})`}
                />
              ))}
            </g>
          </svg>

          <p className="relative z-10 text-xs font-bold tracking-[0.26em] text-gold-light uppercase">
            🎄 Especial de Natal · 27 Anos
          </p>
          <h2 className="relative z-10 mx-auto mt-3 max-w-2xl font-display text-3xl leading-tight font-extrabold text-snow sm:text-5xl">
            <KineticText text="O melhor presente é" stagger={0.022} />{' '}
            <KineticText
              text="cuidar de você."
              delay={0.34}
              stagger={0.025}
              className="text-flame-shimmer"
            />
          </h2>
          <p className="relative z-10 mx-auto mt-4 max-w-lg text-sm leading-relaxed text-snow/85 sm:text-base">
            {GYM.motto} Venha conhecer a Academia Anatomia em Mantiquira e aproveite
            nossas aulas coletivas gratuitas.
          </p>

          <div className="relative z-10 mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <MagneticButton>
              <a
                href={buildWhatsAppUrl(
                  'Olá! Quero aproveitar o Especial de Natal da Academia Anatomia e consultar os planos!'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-flame px-7 py-3.5 text-sm font-bold text-obsidian shadow-md transition-colors hover:bg-flame-bright"
              >
                Garantir minha vaga no WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>
            <MagneticButton>
              <a
                href={GYM.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-snow/30 bg-snow/10 px-6 py-3.5 text-sm font-semibold text-snow backdrop-blur-sm transition-all hover:border-gold hover:bg-snow/15"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                Seguir {GYM.instagramHandle}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>
          </div>
        </motion.div>
      </section>

      {/* Rodapé */}
      <footer className="border-t border-graphite-border bg-carbon px-4 pt-12 pb-24 sm:px-6 md:pb-20 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-2xl font-extrabold text-snow uppercase">
              Academia <span className="text-flame">Anatomia</span>
            </p>
            <p className="mt-1 text-sm text-muted">
              27 anos promovendo saúde e qualidade de vida · Academia Escola
            </p>
            <p className="mt-2 text-xs text-muted/90">{GYM.address}</p>
          </div>

          <div className="flex flex-col items-start gap-2 text-xs text-muted md:items-end">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="inline-flex items-center gap-1.5 font-semibold text-snow underline decoration-graphite-border underline-offset-4 transition-colors hover:text-flame"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-flame" aria-hidden="true" />
              Aviso de Privacidade
            </button>
            <p>© 2026 {GYM.name}. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Modal de Privacidade */}
      <AnimatePresence>
        {privacyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPrivacyOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="anatomia-privacy-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg rounded-2xl border border-graphite-border bg-carbon p-6 text-snow shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Fechar aviso de privacidade"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-graphite text-snow hover:bg-flame hover:text-obsidian"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 id="anatomia-privacy-title" className="font-display text-2xl font-bold">
                Aviso de Privacidade
              </h3>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-muted">
                <p>
                  Este site institucional apresenta a{' '}
                  <strong className="text-snow">{GYM.name}</strong>. Não coletamos nem
                  armazenamos dados pessoais ou cookies de rastreamento.
                </p>
                <p>
                  O contato é feito diretamente pelo WhatsApp oficial{' '}
                  <strong className="text-snow">{GYM.whatsappDisplay}</strong> ou pelo
                  Instagram <strong className="text-snow">{GYM.instagramHandle}</strong>.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
