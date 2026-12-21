import { useI18n } from '../../i18n';

export function PageLoader() {
  const { t } = useI18n();
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-[58vh] items-center justify-center bg-surface"
    >
      <span className="size-8 animate-spin rounded-full border-[3px] border-line-strong border-t-navy-900" />
      <span className="sr-only">{t.common.loading}</span>
    </div>
  );
}
