import { MARQUEE_ROW_1, MARQUEE_ROW_2 } from '../data/gymData';

export function MarqueeBand() {
  const row1 = [...MARQUEE_ROW_1, ...MARQUEE_ROW_1];
  const row2 = [...MARQUEE_ROW_2, ...MARQUEE_ROW_2];

  return (
    <div
      aria-label="Destaques da Academia Anatomia"
      className="marquee-wrapper space-y-2 overflow-hidden border-y border-graphite-border bg-carbon py-3.5"
    >
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {row1.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="text-xs font-bold tracking-[0.22em] text-snow uppercase sm:text-[13px]">
              {item}
            </span>
            <span aria-hidden="true" className="text-sm text-flame">
              ✦
            </span>
          </div>
        ))}
      </div>

      <div className="animate-marquee-reverse flex items-center gap-8 whitespace-nowrap opacity-80">
        {row2.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-8">
            <span className="font-display text-xs font-semibold tracking-[0.18em] text-gold-light uppercase sm:text-sm">
              {item}
            </span>
            <span aria-hidden="true" className="text-xs text-crimson">
              ✳
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
