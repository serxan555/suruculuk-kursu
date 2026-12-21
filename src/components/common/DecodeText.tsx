import { useEffect, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&@+*=';
const DURATION_MS = 520;
const REVEAL_PORTION = 0.76;

interface DecodeTextProps {
  text: string;
  active: boolean;
}

/**
 * Video referansındakı "decode" effekti: hover/focus zamanı hərflər
 * soldan sağa təsadüfi simvollardan həqiqi mətə çevrilir.
 * Görünən mətn ölçüsü sabit qalır; ekran oxuyucusu üçün həqiqi mətn saxlanılır.
 */
export function DecodeText({ text, active }: DecodeTextProps) {
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!active) {
      setOutput(text);
      return;
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setOutput(text);
      return;
    }

    const characters = Array.from(text);
    const startedAt = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / DURATION_MS);
      if (progress >= 0.92) {
        setOutput(text);
        return;
      }

      const next = characters
        .map((character, index) => {
          if (character === ' ') return ' ';
          const threshold =
            characters.length === 1
              ? REVEAL_PORTION
              : REVEAL_PORTION * (index / (characters.length - 1));
          if (progress >= threshold) return character;
          return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        })
        .join('');

      setOutput(next);
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, text]);

  return (
    <span className="relative inline-grid items-center">
      <span className="invisible col-start-1 row-start-1 whitespace-pre" aria-hidden="true">
        {text}
      </span>
      <span
        className="absolute inset-0 flex items-center whitespace-pre"
        aria-hidden="true"
      >
        {output}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
