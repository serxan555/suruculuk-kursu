/** Point in viewport coordinates from which the new theme opens. */
export interface ThemeRevealOrigin {
  x: number;
  y: number;
}

/** Slow start, quick sweep, soft finish — the same reveal as the DemoGastro theme switch. */
export const THEME_REVEAL_DURATION_MS = 1500;
export const THEME_REVEAL_EASING = 'cubic-bezier(0.65, 0, 0.35, 1)';

/** Radius of a circle centred at origin that covers the whole width × height viewport. */
export function revealRadius(origin: ThemeRevealOrigin, width: number, height: number): number {
  const radius = Math.hypot(
    Math.max(origin.x, width - origin.x),
    Math.max(origin.y, height - origin.y),
  );
  return Math.ceil(radius);
}

/** clip-path for the growing circle: the new theme is visible only inside it. */
export function revealClipPath(origin: ThemeRevealOrigin, radius: number): string {
  return `circle(${radius}px at ${origin.x}px ${origin.y}px)`;
}

/**
 * Switches the theme like a View Transition: a snapshot of the newly themed page grows as a
 * circle from the clicked point on top of the old page. Without View Transitions, or when the
 * visitor prefers reduced motion, the theme changes immediately.
 */
export function revealNewTheme(origin: ThemeRevealOrigin, update: () => void): void {
  const reducedMotion =
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  if (typeof document.startViewTransition !== 'function' || reducedMotion) {
    update();
    return;
  }

  const width = window.innerWidth;
  const height = window.innerHeight;
  const start: ThemeRevealOrigin = {
    x: Math.min(Math.max(origin.x, 0), width),
    y: Math.min(Math.max(origin.y, 0), height),
  };
  const transition = document.startViewTransition(update);

  // ready rejects when the browser skips the transition (hidden tab or another theme change in flight).
  void transition.ready
    .then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            revealClipPath(start, 0),
            revealClipPath(start, revealRadius(start, width, height)),
          ],
        },
        {
          duration: THEME_REVEAL_DURATION_MS,
          easing: THEME_REVEAL_EASING,
          pseudoElement: '::view-transition-new(root)',
        },
      );
    })
    .catch(() => undefined);
}
