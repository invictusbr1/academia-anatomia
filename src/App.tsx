import { MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { IntroCurtain } from './components/IntroCurtain';
import { ChristmasSnowfall } from './components/ChristmasAtmosphere';
import { CursorAura, MagneticButton } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBand } from './components/MarqueeBand';
import { ModalitiesAndGallery } from './components/ModalitiesAndGallery';
import { PlanAndFaq } from './components/PlanAndFaq';
import { buildWhatsAppUrl } from './data/gymData';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <IntroCurtain />
      <ChristmasSnowfall />
      <CursorAura />

      <div className="min-h-screen bg-obsidian text-snow">
        <Navbar />

        <main>
          <Hero />
          <MarqueeBand />
          <ModalitiesAndGallery />
          <PlanAndFaq />
        </main>

        {/* Botão flutuante magnético de WhatsApp */}
        <div className="fixed right-5 bottom-5 z-30">
          <MagneticButton strength={0.24}>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Falar no WhatsApp da Academia Anatomia"
              className="btn-shine relative inline-flex items-center gap-2 rounded-full bg-flame px-4 py-3 text-sm font-bold text-obsidian shadow-lg transition-colors hover:bg-flame-bright hover:shadow-xl sm:px-5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-obsidian opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-obsidian" />
              </span>
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </MagneticButton>
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
