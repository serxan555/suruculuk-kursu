import { Moon, Sun } from 'lucide-react';
import {
  useRef,
  type MouseEvent as ReactMouseEvent,
  type PointerEvent as ReactPointerEvent,
} from 'react';
import { flushSync } from 'react-dom';
import { useI18n } from '../../i18n';
import { cn } from '../../utils/cn';
import { useThemeMode, type ThemeMode } from '../../utils/themeMode';
import { revealNewTheme, type ThemeRevealOrigin } from '../../utils/themeReveal';

interface ThemeToggleProps {
  className?: string;
}

/**
 * Gündüz / gecə rejimi açarı.
 * DemoGastro-dakı kimi iki ikonlu seqmentlidir; tema dəyişəndə yeni görünüş klik edilən
 * nöqtədən böyüyən dairə ilə açılır. Klaviatura ilə işlədildikdə mərkəz nöqtə kimi götürülür.
 */
export function ThemeToggle({ className }: ThemeToggleProps) {
  const [mode, setMode] = useThemeMode();
  const { t } = useI18n();
  const groupRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<ThemeRevealOrigin | null>(null);

  const rememberPointer = (event: ReactPointerEvent<HTMLDivElement>) => {
    pointerRef.current = { x: event.clientX, y: event.clientY };
  };

  const centerOrigin = (): ThemeRevealOrigin => {
    const rect = groupRef.current?.getBoundingClientRect();
    if (!rect) return { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  };

  const changeMode = (next: ThemeMode, event: ReactMouseEvent<HTMLButtonElement>) => {
    const pointerOrigin = event.detail > 0 ? pointerRef.current : null;
    pointerRef.current = null;
    if (next === mode) return;
    revealNewTheme(pointerOrigin ?? centerOrigin(), () => {
      flushSync(() => setMode(next));
    });
  };

  return (
    <div
      ref={groupRef}
      role="group"
      aria-label={t.theme.groupLabel}
      onPointerDownCapture={rememberPointer}
      onPointerCancel={() => {
        pointerRef.current = null;
      }}
      className={cn(
        'relative inline-flex shrink-0 items-center rounded-full border border-white/15 bg-white/[0.055] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-sm',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute left-1 top-1 size-9 rounded-full bg-amber-500 shadow-[0_0_18px_-4px_rgba(233,154,69,0.7)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          mode === 'dark' ? 'translate-x-9' : 'translate-x-0',
        )}
      />
      <button
        type="button"
        aria-label={t.theme.light}
        aria-pressed={mode === 'light'}
        title={t.theme.light}
        onClick={(event) => changeMode('light', event)}
        className={cn(
          'relative z-10 inline-flex size-9 items-center justify-center rounded-full transition-colors duration-300 focus-visible:outline-offset-2',
          mode === 'light' ? 'text-ink' : 'text-white/65 hover:text-white',
        )}
      >
        <Sun
          className={cn(
            'size-[17px] transition-transform duration-300',
            mode === 'light' && 'scale-105',
          )}
          strokeWidth={2.3}
          aria-hidden="true"
        />
      </button>
      <button
        type="button"
        aria-label={t.theme.dark}
        aria-pressed={mode === 'dark'}
        title={t.theme.dark}
        onClick={(event) => changeMode('dark', event)}
        className={cn(
          'relative z-10 inline-flex size-9 items-center justify-center rounded-full transition-colors duration-300 focus-visible:outline-offset-2',
          mode === 'dark' ? 'text-ink' : 'text-white/65 hover:text-white',
        )}
      >
        <Moon
          className={cn(
            'size-[16px] transition-transform duration-300',
            mode === 'dark' && 'scale-105',
          )}
          strokeWidth={2.3}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}
