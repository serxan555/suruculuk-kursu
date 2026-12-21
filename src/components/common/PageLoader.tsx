export function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[58vh] items-center justify-center bg-surface"
    >
      <span className="size-8 animate-spin rounded-full border-[3px] border-navy-900/15 border-t-navy-900" />
      <span className="sr-only">Səhifə yüklənir...</span>
    </div>
  );
}
