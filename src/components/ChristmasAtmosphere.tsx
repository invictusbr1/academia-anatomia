import type { CSSProperties } from 'react';

const SNOWFLAKES = [
  { left: '5%', size: 11, duration: '13s', delay: '-2s', drift: '26px', opacity: 0.55, char: '❄' },
  { left: '15%', size: 8, duration: '16s', delay: '-8s', drift: '-20px', opacity: 0.45, char: '✦' },
  { left: '26%', size: 12, duration: '14s', delay: '-4s', drift: '30px', opacity: 0.5, char: '❄' },
  { left: '38%', size: 8, duration: '17s', delay: '-11s', drift: '-18px', opacity: 0.45, char: '•' },
  { left: '51%', size: 11, duration: '15s', delay: '-1s', drift: '24px', opacity: 0.5, char: '❄' },
  { left: '64%', size: 9, duration: '16.5s', delay: '-6s', drift: '-22px', opacity: 0.45, char: '✦' },
  { left: '76%', size: 12, duration: '13.5s', delay: '-9s', drift: '28px', opacity: 0.55, char: '❄' },
  { left: '88%', size: 9, duration: '15.5s', delay: '-3s', drift: '-24px', opacity: 0.5, char: '✦' },
] as const;

const FAIRY_LIGHTS = [
  { color: '#f97316', glow: 'rgba(249,115,22,0.85)', duration: '2.6s', delay: '0s' },
  { color: '#fae0a5', glow: 'rgba(250,224,165,0.85)', duration: '3.0s', delay: '0.4s' },
  { color: '#ef4444', glow: 'rgba(239,68,68,0.85)', duration: '2.8s', delay: '0.8s' },
  { color: '#4ade80', glow: 'rgba(74,222,128,0.75)', duration: '3.2s', delay: '1.1s' },
  { color: '#f97316', glow: 'rgba(249,115,22,0.85)', duration: '2.5s', delay: '0.2s' },
  { color: '#fae0a5', glow: 'rgba(250,224,165,0.85)', duration: '3.1s', delay: '0.7s' },
  { color: '#ef4444', glow: 'rgba(239,68,68,0.85)', duration: '2.7s', delay: '1.3s' },
  { color: '#4ade80', glow: 'rgba(74,222,128,0.75)', duration: '3.3s', delay: '0.5s' },
  { color: '#f97316', glow: 'rgba(249,115,22,0.85)', duration: '2.9s', delay: '0.9s' },
  { color: '#fae0a5', glow: 'rgba(250,224,165,0.85)', duration: '2.6s', delay: '1.4s' },
] as const;

export function ChristmasSnowfall() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {SNOWFLAKES.map((flake, idx) => (
        <span
          key={idx}
          className="snowflake absolute top-0 select-none text-gold-light drop-shadow-[0_0_6px_rgba(250,224,165,0.6)]"
          style={
            {
              left: flake.left,
              fontSize: `${flake.size}px`,
              '--flake-duration': flake.duration,
              '--flake-delay': flake.delay,
              '--flake-drift': flake.drift,
              '--flake-opacity': flake.opacity,
            } as CSSProperties
          }
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}

export function ChristmasGarland() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex h-4 w-full items-center justify-around overflow-hidden border-b border-gold/20 bg-obsidian px-2"
    >
      <div className="absolute inset-x-0 top-1/2 h-px bg-gold/20" />
      {FAIRY_LIGHTS.map((bulb, idx) => (
        <span
          key={idx}
          className="fairy-bulb relative z-10 h-2 w-2 rounded-full"
          style={
            {
              backgroundColor: bulb.color,
              boxShadow: `0 0 8px 2px ${bulb.glow}`,
              '--bulb-duration': bulb.duration,
              '--bulb-delay': bulb.delay,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
