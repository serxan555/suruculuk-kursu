import { useEffect, useLayoutEffect, useRef, useState } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#%&@+*=';
const DURATION_MS = 520;
const REVEAL_PORTION = 0.76;
const INTERACTIVE_ANCESTOR_SELECTOR = 'a, button, label, summary, [role="button"]';

function applyTextTransform(character: string, textTransform: string): string {
  if (textTransform === 'uppercase' || textTransform === 'capitalize') {
    return character.toUpperCase();
  }
  if (textTransform === 'lowercase') return character.toLowerCase();
  return character;
}

interface DecodeTextProps {
  text: string;
  /** Nəzarətli rejim üçün. Verilmədikdə ən yaxın interaktiv elementin hover/focus halı izlənir. */
  active?: boolean;
}

/**
 * Video referansındakı "decode" effekti: hover/focus zamanı hərflər
 * soldan sağa təsadüfi simvollardan həqiqi mətə çevrilir.
 * Görünən mətn ölçüsü sabit qalır; ekran oxuyucusu üçün həqiqi mətn saxlanılır.
 *
 * `active` verilmədikdə komponent ən yaxın link/düymə/label elementinin
 * üzərinə gələndə və ya klaviatura fokusu ona keçəndə avtomatik işə düşür.
 */
export function DecodeText({ text, active }: DecodeTextProps) {
  const [output, setOutput] = useState(text);
  const [characterWidths, setCharacterWidths] = useState<number[]>([]);
  const [pointerActive, setPointerActive] = useState(false);
  const [focusActive, setFocusActive] = useState(false);
  const [activationCount, setActivationCount] = useState(0);
  const rootRef = useRef<HTMLSpanElement>(null);
  const placeholderRef = useRef<HTMLSpanElement>(null);
  const glyphPoolsRef = useRef<string[][]>([]);
  const isControlled = active !== undefined;
  const isActive = isControlled ? active : pointerActive || focusActive;

  useEffect(() => {
    if (isControlled) return;

    const root = rootRef.current;
    const trigger = root?.closest<HTMLElement>(INTERACTIVE_ANCESTOR_SELECTOR);
    if (!trigger) return;

    const handlePointerEnter = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;
      setPointerActive(true);
      setActivationCount((count) => count + 1);
    };
    const handlePointerLeave = () => setPointerActive(false);
    const handleFocusIn = () => {
      setFocusActive(true);
      setActivationCount((count) => count + 1);
    };
    const handleFocusOut = (event: FocusEvent) => {
      const next = event.relatedTarget;
      if (!(next instanceof Node) || !trigger.contains(next)) {
        setFocusActive(false);
      }
    };

    trigger.addEventListener('pointerenter', handlePointerEnter);
    trigger.addEventListener('pointerleave', handlePointerLeave);
    trigger.addEventListener('focusin', handleFocusIn);
    trigger.addEventListener('focusout', handleFocusOut);

    return () => {
      trigger.removeEventListener('pointerenter', handlePointerEnter);
      trigger.removeEventListener('pointerleave', handlePointerLeave);
      trigger.removeEventListener('focusin', handleFocusIn);
      trigger.removeEventListener('focusout', handleFocusOut);
    };
  }, [isControlled]);

  // Hər simvolu öz orijinal enində ayrıca xanada göstəririk: təsadüfi simvollar
  // mətni genişlətməsin, düymənin ölçüsü və sətir bölgüsü sabit qalsın.
  useLayoutEffect(() => {
    if (!isActive) return;

    const root = rootRef.current;
    const placeholder = placeholderRef.current;
    const context = document.createElement('canvas').getContext('2d');
    if (!root || !placeholder || !context) return;

    const style = window.getComputedStyle(root);
    context.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const letterSpacing = Number.parseFloat(style.letterSpacing) || 0;
    const widths = Array.from(
      text,
      (character) =>
        context.measureText(applyTextTransform(character, style.textTransform)).width +
        letterSpacing,
    );
    const measuredWidth = widths.reduce((total, width) => total + width, 0);
    const targetWidth = placeholder.getBoundingClientRect().width;
    const scale = measuredWidth > 0 && targetWidth > 0 ? targetWidth / measuredWidth : 1;
    const cellWidths = widths.map((width) => width * scale);

    glyphPoolsRef.current = Array.from(text, (character, index) => {
      if (character === ' ') return [' '];
      const fittingGlyphs = Array.from(GLYPHS).filter(
        (glyph) => {
          const renderedGlyph = applyTextTransform(glyph, style.textTransform);
          return (
            (context.measureText(renderedGlyph).width + letterSpacing) * scale <=
            cellWidths[index] - 0.6
          );
        },
      );
      return fittingGlyphs.length > 0 ? fittingGlyphs : [character];
    });
    setCharacterWidths(cellWidths);
  }, [isActive, text, activationCount]);

  useEffect(() => {
    if (!isActive) {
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
          const pool = glyphPoolsRef.current[index] ?? GLYPHS;
          return pool[Math.floor(Math.random() * pool.length)];
        })
        .join('');

      setOutput(next);
      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isActive, text]);

  const characters = Array.from(text);
  const outputCharacters = Array.from(output);
  const isDecoding =
    isActive && output !== text && characterWidths.length === characters.length;

  return (
    // Animasiya qatı heç vaxt klik hədəfi olmamalıdır: hərflər dəyişərkən mousedown/mouseup
    // hədəfi sabit qalmalıdır ki, istifadəçi animasiya bitməmiş düyməyə klik edə bilsin.
    <span
      ref={rootRef}
      className="pointer-events-none relative inline-grid max-w-full items-center whitespace-nowrap select-none"
    >
      <span ref={placeholderRef} className="invisible col-start-1 row-start-1" aria-hidden="true">
        {text}
      </span>
      <span
        className="absolute inset-0 flex items-center"
        aria-hidden="true"
        data-decode-output
      >
        {isDecoding ? (
          characters.map((character, index) => (
            <span
              key={index}
              className="inline-block shrink-0 text-center whitespace-pre"
              style={{ width: `${characterWidths[index]}px` }}
            >
              {outputCharacters[index] ?? character}
            </span>
          ))
        ) : isActive ? (
          output
        ) : (
          text
        )}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}
