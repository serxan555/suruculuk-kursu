import { Timer } from 'lucide-react';
import { useId } from 'react';
import { useModal } from '../../hooks/useModal';
import { PrimaryButton } from '../common/PrimaryButton';
import { SecondaryButton } from '../common/SecondaryButton';

interface ExamFinishDialogProps {
  open: boolean;
  unansweredCount: number;
  onConfirm: () => void;
  onResume: () => void;
}

export function ExamFinishDialog({
  open,
  unansweredCount,
  onConfirm,
  onResume,
}: ExamFinishDialogProps) {
  const titleId = useId();
  const dialogRef = useModal<HTMLDivElement>(open, onResume);

  if (!open) return null;

  return (
    <div
      className="backdrop-enter fixed inset-0 z-[95] flex items-center justify-center bg-navy-950/75 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onResume();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="modal-enter w-full max-w-[460px] rounded-[2rem] bg-white p-6 shadow-lift outline-none sm:p-8"
      >
        <span className="flex size-12 items-center justify-center rounded-2xl bg-neon-100 text-navy-950">
          <Timer className="size-6" strokeWidth={1.9} aria-hidden="true" />
        </span>
        <h2
          id={titleId}
          className="mt-5 font-display text-[1.55rem] font-extrabold leading-tight tracking-[-0.035em] text-navy-950"
        >
          Testi bitirmək istəyirsiniz?
        </h2>
        <p className="mt-3 text-[0.93rem] leading-7 text-muted">
          {unansweredCount > 0
            ? `${unansweredCount} sual cavabsız qalıb. Cavabsız suallar nəticədə səhv kimi qiymətləndiriləcək.`
            : 'Bütün sualları cavablandırmısınız. Nəticəni görmək üçün testi bitirə bilərsiniz.'}
        </p>
        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <SecondaryButton onClick={onResume}>Davam et</SecondaryButton>
          <PrimaryButton onClick={onConfirm}>Testi bitir</PrimaryButton>
        </div>
      </div>
    </div>
  );
}
