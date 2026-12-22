import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getMainNav } from '../../config/navigation';
import { useI18n } from '../../i18n';
import type { NavItem } from '../../types';
import { cn } from '../../utils/cn';
import { DecodeText } from '../common/DecodeText';

interface PillGeometry {
  left: number;
  top: number;
  width: number;
  height: number;
}

const PILL_PADDING_X = 3;
const PILL_PADDING_Y = 1;

function normalizePath(pathname: string): string {
  return pathname.replace(/\/+$/, '') || '/';
}

function isItemActive(currentPath: string, item: NavItem): boolean {
  if (item.end) return currentPath === item.to;
  return currentPath === item.to || currentPath.startsWith(`${item.to}/`);
}

/**
 * Masaüstü header naviqasiyası.
 * Hover/focus zamanı video referansındakı kimi:
 *   - narıncı haşiyəli “pill” hover olunan bölməyə sürüşür;
 *   - mətn decode animasiyası ilə açılır;
 *   - yumşaq dalğa (ripple) və işıq effekti yaranır.
 */
export function DesktopNav() {
  const { pathname } = useLocation();
  const { t, locale } = useI18n();
  const mainNav = getMainNav(locale);
  const currentPath = normalizePath(pathname);
  const activeIndex = mainNav.findIndex((item) => isItemActive(currentPath, item));

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [pill, setPill] = useState<PillGeometry | null>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  const updatePill = useCallback(
    (targetIndex: number | null) => {
      const index = targetIndex ?? activeIndex;
      const inner = innerRef.current;
      const link = index >= 0 ? linkRefs.current[index] : null;
      if (!inner || !link) {
        setPill(null);
        return;
      }

      const innerRect = inner.getBoundingClientRect();
      const linkRect = link.getBoundingClientRect();
      if (linkRect.width === 0) {
        setPill(null);
        return;
      }

      setPill({
        left: linkRect.left - innerRect.left - PILL_PADDING_X,
        top: linkRect.top - innerRect.top - PILL_PADDING_Y,
        width: linkRect.width + PILL_PADDING_X * 2,
        height: linkRect.height + PILL_PADDING_Y * 2,
      });
    },
    [activeIndex],
  );

  useLayoutEffect(() => {
    updatePill(hoveredIndex);
  }, [hoveredIndex, activeIndex, updatePill]);

  useEffect(() => {
    setHoveredIndex(null);
  }, [pathname]);

  useEffect(() => {
    const handleResize = () => updatePill(hoveredIndex);
    window.addEventListener('resize', handleResize);
    const observer =
      typeof ResizeObserver !== 'undefined' && innerRef.current
        ? new ResizeObserver(handleResize)
        : null;
    if (observer && innerRef.current) observer.observe(innerRef.current);
    void document.fonts?.ready.then(handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      observer?.disconnect();
    };
  }, [hoveredIndex, updatePill]);

  return (
    <nav
      aria-label={t.nav.mainLabel}
      className="hidden items-center lg:flex"
      onMouseLeave={() => setHoveredIndex(null)}
      onBlur={(event) => {
        const next = event.relatedTarget;
        if (!(next instanceof Node) || !event.currentTarget.contains(next)) {
          setHoveredIndex(null);
        }
      }}
    >
      <div
        ref={innerRef}
        className="relative flex items-center gap-x-0 rounded-full border border-white/10 bg-white/[0.035] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] min-[1280px]:gap-x-1"
      >
        <span
          data-testid="nav-pill"
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-0 rounded-full border border-amber-400/45 bg-amber-400/[0.1] opacity-0 shadow-[0_0_26px_-8px_rgba(233,154,69,0.7),inset_0_0_18px_rgba(233,154,69,0.07)] transition-[transform,width,height,opacity] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={{
            width: pill?.width ?? 0,
            height: pill?.height ?? 0,
            transform: `translate3d(${pill?.left ?? 0}px, ${pill?.top ?? 0}px, 0)`,
            opacity: pill ? 1 : 0,
          }}
        >
          {hoveredIndex !== null && (
            <span
              key={`${hoveredIndex}-${currentPath}`}
              className="nav-ripple pointer-events-none absolute inset-0 rounded-full border border-amber-400/60"
            />
          )}
        </span>

        {mainNav.map((item, index) => {
          const active = index === activeIndex;
          const hovered = hoveredIndex === index;
          return (
            <Link
              key={item.to}
              ref={(element) => {
                linkRefs.current[index] = element;
              }}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              data-nav-item={item.label}
              onMouseEnter={() => setHoveredIndex(index)}
              onFocus={() => setHoveredIndex(index)}
              className={cn(
                'relative z-10 inline-flex items-center justify-center rounded-full px-2 py-2 text-[0.78rem] leading-none font-bold whitespace-nowrap transition-colors duration-200 min-[1280px]:px-3 min-[1280px]:text-[0.86rem]',
                hovered
                  ? 'text-white'
                  : active
                    ? 'text-amber-500'
                    : 'text-white/80 hover:text-white',
              )}
            >
              <DecodeText text={item.label} active={hovered} />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
