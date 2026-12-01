import { useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { GYM, buildWhatsAppUrl } from '../data/gymData';
import { MagneticButton } from './MotionPrimitives';
import { ChristmasGarland } from './ChristmasAtmosphere';

const NAV_LINKS = [
  { href: '#modalidades', label: 'Modalidades' },
  { href: '#estrutura', label: 'Estrutura' },
  { href: '#matricula', label: 'Começar Agora' },
  { href: '#localizacao', label: 'Localização' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40">
      {/* Barra superior natalina */}
      <div className="bg-crimson px-4 py-2 text-center text-xs font-medium tracking-wide text-snow sm:text-[13px]">
        <p className="mx-auto max-w-6xl truncate">{GYM.topBarText}</p>
      </div>

      {/* Cordão de luzinhas de Natal */}
      <ChristmasGarland />

      {/* Navegação principal */}
      <nav
        aria-label="Navegação principal"
        className="border-b border-graphite-border/80 bg-obsidian/90 backdrop-blur-md"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#inicio"
            className="group inline-flex items-center gap-3 focus-visible:rounded-lg"
          >
            {/* Emblema circular preto e laranja fiel ao logo da Academia Anatomia */}
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-flame/50 bg-carbon font-display text-lg font-extrabold text-flame shadow-sm transition-transform duration-300 group-hover:scale-105">
              A
            </span>
            <span className="flex flex-col leading-none">
              <span className="text-[10px] font-semibold tracking-[0.26em] text-gold-light uppercase">
                Academia · 27 Anos
              </span>
              <span className="font-display text-xl font-extrabold tracking-tight text-snow uppercase sm:text-2xl">
                Anatomia<span className="text-flame">.</span>
              </span>
            </span>
          </a>

          {/* Links Desktop */}
          <div className="hidden items-center gap-7 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-sm font-medium text-snow/85 transition-colors hover:text-flame"
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-gradient-to-r from-flame to-gold transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
              </a>
            ))}

            <MagneticButton strength={0.2}>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine inline-flex items-center gap-1.5 rounded-full bg-flame px-5 py-2.5 text-sm font-bold text-obsidian shadow-sm transition-colors hover:bg-flame-bright hover:shadow-md"
              >
                Falar no WhatsApp
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticButton>
          </div>

          {/* Botão Mobile */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-graphite-border bg-carbon text-snow transition-colors hover:border-flame md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Barra de progresso natalina + energia */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="h-[3px] origin-left bg-gradient-to-r from-crimson via-flame to-gold"
        />

        {/* Menu Mobile */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="overflow-hidden border-t border-graphite-border bg-carbon md:hidden"
            >
              <div className="flex flex-col gap-3 px-5 py-5">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-2 py-2 text-base font-medium text-snow transition-colors hover:bg-graphite"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="btn-shine mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-flame px-5 py-3 text-sm font-bold text-obsidian shadow-sm"
                >
                  Consultar planos no WhatsApp
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
