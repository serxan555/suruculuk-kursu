import { Check, ChevronDown, CircleAlert, CircleCheck, Send } from 'lucide-react';
import {
  useEffect,
  useId,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
} from 'react';
import { courseOptions, formatOptions } from '../../data/registration';
import type { RegistrationErrors, RegistrationValues } from '../../types';
import { cn } from '../../utils/cn';
import { formatAzPhone } from '../../utils/phone';
import {
  EMPTY_REGISTRATION,
  MESSAGE_MAX_LENGTH,
  buildRegistrationMessage,
  hasErrors,
  validateRegistration,
} from '../../utils/validation';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import { PrimaryButton } from '../common/PrimaryButton';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

interface RegistrationFormProps {
  initialCourse?: string;
}

type FieldName = keyof RegistrationValues;

const FIELD_ORDER: FieldName[] = ['fullName', 'phone', 'course', 'format', 'message', 'consent'];

const fieldId = (field: FieldName, prefix: string) => `${prefix}-${field}`;

function FieldError({
  id,
  message,
}: {
  id: string;
  message: string | undefined;
}) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-2 flex items-start gap-1.5 text-[0.78rem] font-semibold leading-5 text-danger"
    >
      <CircleAlert className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export function RegistrationForm({ initialCourse = '' }: RegistrationFormProps) {
  const prefix = useId().replace(/:/g, '');
  const [values, setValues] = useState<RegistrationValues>(() => ({
    ...EMPTY_REGISTRATION,
    course: initialCourse,
  }));
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const errors: RegistrationErrors = validateRegistration(values);

  useEffect(() => {
    if (!initialCourse) return;
    if (courseOptions.some((option) => option.value === initialCourse)) {
      setValues((previous) => ({ ...previous, course: initialCourse }));
    }
  }, [initialCourse]);

  const updateField = <K extends FieldName>(field: K, value: RegistrationValues[K]) => {
    setValues((previous) => ({ ...previous, [field]: value }));
    setSubmittedUrl(null);
  };

  const markTouched = (field: FieldName) => {
    setTouched((previous) => ({ ...previous, [field]: true }));
  };

  const errorFor = (field: FieldName): string | undefined =>
    submitAttempted || touched[field] ? errors[field] : undefined;

  const describedBy = (...ids: Array<string | false | undefined>) =>
    ids.filter(Boolean).join(' ') || undefined;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitAttempted(true);

    if (hasErrors(errors)) {
      setSubmittedUrl(null);
      const firstInvalid = FIELD_ORDER.find((field) => errors[field]);
      if (firstInvalid) {
        const target = document.getElementById(fieldId(firstInvalid, prefix));
        target?.focus();
      }
      return;
    }

    const message = buildRegistrationMessage(values);
    const url = buildWhatsAppUrl(message);
    setSubmittedUrl(url);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handlePhoneBlur = (event: FocusEvent<HTMLInputElement>) => {
    markTouched('phone');
    const formatted = formatAzPhone(event.target.value);
    if (formatted !== event.target.value) updateField('phone', formatted);
  };

  const handleTextChange =
    (field: 'fullName' | 'phone' | 'message') => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      updateField(field, event.target.value);
    };

  return (
    <form className="mt-8" onSubmit={handleSubmit} noValidate>
      {submittedUrl && (
        <div
          role="status"
          aria-live="polite"
          className="mb-7 rounded-2xl border border-neon-600/20 bg-neon-50 p-4 sm:p-5"
        >
          <div className="flex items-start gap-3.5">
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
              <CircleCheck className="size-[19px]" strokeWidth={2.2} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[0.96rem] font-extrabold text-navy-950">
                Müraciətiniz WhatsApp üçün hazırdır.
              </p>
              <p className="mt-1.5 text-[0.85rem] leading-6 text-navy-800">
                Açılan pəncərədə mesajı yoxlayın və göndərməni təsdiqləyin. Məlumatlarınız
                serverdə saxlanmır.
              </p>
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 rounded-sm font-display text-[0.83rem] font-extrabold text-navy-950 underline decoration-navy-900/30 underline-offset-4 transition hover:decoration-navy-900"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp açılmadı? Yenidən cəhd edin
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-5">
        <div>
          <label
            htmlFor={fieldId('fullName', prefix)}
            className="mb-2 flex items-center gap-1 text-[0.83rem] font-extrabold text-navy-950"
          >
            Ad, soyad <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId('fullName', prefix)}
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Məsələn: Aysel Məmmədova"
            value={values.fullName}
            onChange={handleTextChange('fullName')}
            onBlur={() => markTouched('fullName')}
            required
            maxLength={80}
            aria-required="true"
            aria-invalid={errorFor('fullName') ? true : undefined}
            aria-describedby={describedBy(
              errorFor('fullName') && `${fieldId('fullName', prefix)}-error`,
            )}
            className="field"
          />
          <FieldError
            id={`${fieldId('fullName', prefix)}-error`}
            message={errorFor('fullName')}
          />
        </div>

        <div>
          <label
            htmlFor={fieldId('phone', prefix)}
            className="mb-2 flex items-center gap-1 text-[0.83rem] font-extrabold text-navy-950"
          >
            Telefon nömrəsi <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <input
            id={fieldId('phone', prefix)}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+994 50 123 45 67"
            value={values.phone}
            onChange={handleTextChange('phone')}
            onBlur={handlePhoneBlur}
            required
            maxLength={24}
            aria-required="true"
            aria-invalid={errorFor('phone') ? true : undefined}
            aria-describedby={describedBy(
              `${fieldId('phone', prefix)}-hint`,
              errorFor('phone') && `${fieldId('phone', prefix)}-error`,
            )}
            className="field"
          />
          <p id={`${fieldId('phone', prefix)}-hint`} className="mt-2 text-[0.75rem] leading-5 text-muted">
            Azərbaycan nömrəsi: +994 XX XXX XX XX və ya 0XX XXX XX XX.
          </p>
          <FieldError
            id={`${fieldId('phone', prefix)}-error`}
            message={errorFor('phone')}
          />
        </div>

        <div>
          <label
            htmlFor={fieldId('course', prefix)}
            className="mb-2 flex items-center gap-1 text-[0.83rem] font-extrabold text-navy-950"
          >
            Maraqlandığınız kurs <span className="text-danger" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id={fieldId('course', prefix)}
              name="course"
              value={values.course}
              onChange={(event) => updateField('course', event.target.value)}
              onBlur={() => markTouched('course')}
              required
              aria-required="true"
              aria-invalid={errorFor('course') ? true : undefined}
              aria-describedby={describedBy(
                errorFor('course') && `${fieldId('course', prefix)}-error`,
              )}
              className={cn('field appearance-none pr-11', !values.course && 'text-navy-500')}
            >
              <option value="" disabled>
                Kursu seçin
              </option>
              {courseOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
          <FieldError
            id={`${fieldId('course', prefix)}-error`}
            message={errorFor('course')}
          />
        </div>

        <fieldset
          aria-describedby={describedBy(
            errorFor('format') && `${fieldId('format', prefix)}-error`,
          )}
        >
          <legend className="mb-2 flex items-center gap-1 text-[0.83rem] font-extrabold text-navy-950">
            Üstünlük verdiyiniz dərs formatı{' '}
            <span className="text-danger" aria-hidden="true">*</span>
          </legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {formatOptions.map((option) => {
              const inputId = `${fieldId('format', prefix)}-${option.value}`;
              const selected = values.format === option.value;
              return (
                <label
                  key={option.value}
                  htmlFor={inputId}
                  className={cn(
                    'group relative flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-[0.84rem] font-semibold transition',
                    selected
                      ? 'border-navy-900 bg-navy-50 text-navy-950 shadow-[inset_0_0_0_1px_var(--color-navy-900)]'
                      : 'border-navy-900/12 bg-white text-navy-800 hover:border-navy-900/30 hover:bg-surface',
                  )}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name="format"
                    value={option.value}
                    checked={selected}
                    onChange={(event) => updateField('format', event.target.value)}
                    onBlur={() => markTouched('format')}
                    aria-invalid={errorFor('format') ? true : undefined}
                    aria-describedby={describedBy(
                      errorFor('format') && `${fieldId('format', prefix)}-error`,
                    )}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex size-4 shrink-0 items-center justify-center rounded-full border transition',
                      selected
                        ? 'border-neon-500 bg-neon-500 text-navy-950'
                        : 'border-navy-900/25 bg-white text-transparent',
                    )}
                  >
                    <span className="size-1.5 rounded-full bg-current" />
                  </span>
                  <span>{option.label}</span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-xl outline-3 outline-offset-2 outline-transparent peer-focus-visible:outline-navy-900"
                  />
                </label>
              );
            })}
          </div>
          <FieldError
            id={`${fieldId('format', prefix)}-error`}
            message={errorFor('format')}
          />
        </fieldset>

        <div>
          <label
            htmlFor={fieldId('message', prefix)}
            className="mb-2 flex items-center justify-between gap-3 text-[0.83rem] font-extrabold text-navy-950"
          >
            <span>Əlavə mesaj</span>
            <span className="text-[0.7rem] font-semibold tabular-nums text-muted">
              {values.message.length} / {MESSAGE_MAX_LENGTH}
            </span>
          </label>
          <textarea
            id={fieldId('message', prefix)}
            name="message"
            rows={4}
            placeholder="Dərs vaxtı ilə bağlı istəyiniz və ya əlavə sualınız varsa, burada yaza bilərsiniz."
            value={values.message}
            onChange={handleTextChange('message')}
            onBlur={() => markTouched('message')}
            maxLength={MESSAGE_MAX_LENGTH}
            aria-invalid={errorFor('message') ? true : undefined}
            aria-describedby={describedBy(
              `${fieldId('message', prefix)}-hint`,
              errorFor('message') && `${fieldId('message', prefix)}-error`,
            )}
            className="field"
          />
          <p id={`${fieldId('message', prefix)}-hint`} className="mt-2 text-[0.75rem] leading-5 text-muted">
            Bu sahə məcburi deyil.
          </p>
          <FieldError
            id={`${fieldId('message', prefix)}-error`}
            message={errorFor('message')}
          />
        </div>

        <div>
          <label
            htmlFor={fieldId('consent', prefix)}
            className="group flex cursor-pointer items-start gap-3"
          >
            <input
              id={fieldId('consent', prefix)}
              name="consent"
              type="checkbox"
              checked={values.consent}
              onChange={(event) => updateField('consent', event.target.checked)}
              onBlur={() => markTouched('consent')}
              required
              aria-required="true"
              aria-invalid={errorFor('consent') ? true : undefined}
              aria-describedby={describedBy(
                errorFor('consent') && `${fieldId('consent', prefix)}-error`,
              )}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md border border-navy-900/25 bg-white text-transparent transition peer-checked:border-navy-950 peer-checked:bg-navy-950 peer-checked:text-neon-400 peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy-900"
            >
              <Check className="size-3.5" strokeWidth={3} />
            </span>
            <span className="text-[0.81rem] leading-6 text-muted">
              Məlumatlarımın yalnız bu müraciət üçün WhatsApp mesajında istifadəsinə razıyam.
              Məlumatlar serverdə saxlanmır.{' '}
              <span className="text-danger" aria-hidden="true">*</span>
            </span>
          </label>
          <FieldError
            id={`${fieldId('consent', prefix)}-error`}
            message={errorFor('consent')}
          />
        </div>
      </div>

      <div className="mt-7">
        <PrimaryButton
          type="submit"
          fullWidth
          size="lg"
          icon={<Send className="size-[18px]" strokeWidth={2.1} aria-hidden="true" />}
          iconAfter={false}
        >
          WhatsApp ilə göndər
        </PrimaryButton>
        <p className="mt-3 text-center text-[0.78rem] leading-6 text-muted">
          Düyməyə basdıqda WhatsApp açılır və məlumatlarınız hazır mesaj kimi göstərilir.
          Göndərməni siz təsdiqləyirsiniz.
        </p>
      </div>
    </form>
  );
}
