import { courseOptions, formatOptions } from '../data/registration';
import { formatMessage, getMessages, type Locale } from '../i18n';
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

export function validateRegistration(
  values: RegistrationValues,
  locale: Locale = 'az',
): RegistrationErrors {
  const errors: RegistrationErrors = {};
  const text = getMessages(locale).validation;
  const name = values.fullName.trim().replace(/\s+/g, ' ');

  if (!name) {
    errors.fullName = text.fullNameRequired;
  } else if (name.length < 3 || name.length > 80 || !NAME_PATTERN.test(name)) {
    errors.fullName = text.fullNameInvalid;
  }

  if (!values.phone.trim()) {
    errors.phone = text.phoneRequired;
  } else if (!isValidAzPhone(values.phone)) {
    errors.phone = text.phoneInvalid;
  }

  if (!courseOptions[locale].some((option) => option.value === values.course)) {
    errors.course = text.courseRequired;
  }

  if (!formatOptions[locale].some((option) => option.value === values.format)) {
    errors.format = text.formatRequired;
  }

  if (values.message.length > MESSAGE_MAX_LENGTH) {
    errors.message = formatMessage(text.messageTooLong, { max: MESSAGE_MAX_LENGTH });
  }

  if (!values.consent) {
    errors.consent = text.consentRequired;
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

export function buildRegistrationMessage(
  values: RegistrationValues,
  locale: Locale = 'az',
): string {
  const course = getOptionLabel(courseOptions[locale], values.course);
  const format = getOptionLabel(formatOptions[locale], values.format);
  const fullName = values.fullName.trim().replace(/\s+/g, ' ');
  const phone = isValidAzPhone(values.phone) ? formatAzPhone(values.phone) : values.phone.trim();
  const note = values.message.trim();
  const labels = getMessages(locale).registrationMessage;
  const lines = [
    labels.greeting,
    labels.intro,
    '',
    `${labels.fullName} ${fullName}`,
    `${labels.phone} ${phone}`,
    `${labels.course} ${course}`,
    `${labels.format} ${format}`,
  ];

  if (note) {
    lines.push(`${labels.note} ${note}`);
  }

  lines.push('', labels.closing);
  return lines.join('\n');
}
