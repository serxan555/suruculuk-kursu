import { courseOptions, formatOptions } from '../data/registration';
import type { RegistrationErrors, RegistrationValues } from '../types';
import { formatAzPhone, isValidAzPhone } from './phone';

export const EMPTY_REGISTRATION: RegistrationValues = {
  fullName: '',
  phone: '',
  course: '',
  format: '',
  message: '',
  consent: false,
};

export const MESSAGE_MAX_LENGTH = 600;

const NAME_PATTERN = /^[\p{L}]+(?:[\s'’-][\p{L}]+)*$/u;

export function validateRegistration(values: RegistrationValues): RegistrationErrors {
  const errors: RegistrationErrors = {};
  const name = values.fullName.trim().replace(/\s+/g, ' ');

  if (!name) {
    errors.fullName = 'Ad və soyadınızı qeyd edin.';
  } else if (name.length < 3 || name.length > 80 || !NAME_PATTERN.test(name)) {
    errors.fullName = 'Ad və soyadınızı yalnız hərflərlə, ən azı 3 simvol olmaqla yazın.';
  }

  if (!values.phone.trim()) {
    errors.phone = 'Telefon nömrənizi qeyd edin.';
  } else if (!isValidAzPhone(values.phone)) {
    errors.phone = 'Nömrəni +994 XX XXX XX XX formatında daxil edin.';
  }

  if (!courseOptions.some((option) => option.value === values.course)) {
    errors.course = 'Kursu seçin.';
  }

  if (!formatOptions.some((option) => option.value === values.format)) {
    errors.format = 'Dərs formatını seçin.';
  }

  if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = `Mesaj ən çox ${MESSAGE_MAX_LENGTH} simvol ola bilər.`;
  }

  if (!values.consent) {
    errors.consent = 'Müraciətin WhatsApp ilə hazırlanması üçün razılıq lazımdır.';
  }

  return errors;
}

export function hasErrors(errors: RegistrationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function getOptionLabel(
  options: ReadonlyArray<{ value: string; label: string }>,
  value: string,
): string {
  return options.find((option) => option.value === value)?.label ?? value;
}

export function buildRegistrationMessage(values: RegistrationValues): string {
  const course = getOptionLabel(courseOptions, values.course);
  const format = getOptionLabel(formatOptions, values.format);
  const fullName = values.fullName.trim().replace(/\s+/g, ' ');
  const phone = isValidAzPhone(values.phone) ? formatAzPhone(values.phone) : values.phone.trim();
  const note = values.message.trim();
  const lines = [
    'Salam, SS.555 Sürücülük Dərsləri!',
    'Qeydiyyat üçün məlumatlarım:',
    '',
    `Ad, soyad: ${fullName}`,
    `Telefon: ${phone}`,
    `Kurs: ${course}`,
    `Dərs formatı: ${format}`,
  ];

  if (note) {
    lines.push(`Əlavə qeyd: ${note}`);
  }

  lines.push('', 'Müraciətimi nəzərdən keçirməyinizi xahiş edirəm.');
  return lines.join('\n');
}
