import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/** Route dəyişdikdə səhifəni yuxarı qaldırır, hash varsa hədəf bölməyə yönləndirir. */
export function ScrollManager() {
  const location = useLocation();
  const previousPathname = useRef(location.pathname);
  const isFirstRender = useRef(true);

  useEffect(() => {
    const { pathname, hash } = location;
    const pathnameChanged = previousPathname.current !== pathname;
    previousPathname.current = pathname;
    let timeoutId: number | undefined;

    if (hash) {
      let attempts = 0;
      const tryScroll = () => {
        const id = decodeURIComponent(hash.slice(1));
        const target = document.getElementById(id);
        if (target) {
          const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          target.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start',
          });
          return;
        }
        if (attempts < 50) {
          attempts += 1;
          timeoutId = window.setTimeout(tryScroll, 80);
        }
      };
      timeoutId = window.setTimeout(tryScroll, 60);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    if (pathnameChanged && !isFirstRender.current) {
      window.requestAnimationFrame(() => {
        document.getElementById('main-content')?.focus({ preventScroll: true });
      });
    }
    isFirstRender.current = false;

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [location]);

  return null;
}
