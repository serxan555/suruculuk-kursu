import { describe, expect, it } from 'vitest';
import type { RegistrationValues } from '../types';
import { EMPTY_REGISTRATION, buildRegistrationMessage, validateRegistration } from './validation';

const validValues: RegistrationValues = {
  fullName: 'Aysel Məmmədova',
  phone: '+994 50 123 45 67',
  course: 'praktiki-surus',
  format: 'ferdi',
  message: 'Axşam saatlarında dərslərlə maraqlanıram.',
  consent: true,
};

describe('Qeydiyyat formasının validasiyası', () => {
  it('düzgün doldurulmuş formu qəbul edir', () => {
    expect(validateRegistration(validValues)).toEqual({});
  });

  it('boş form üçün bütün məcburi sahələrdə xəta qaytarır', () => {
    const errors = validateRegistration(EMPTY_REGISTRATION);
    expect(Object.keys(errors).sort()).toEqual(['consent', 'course', 'format', 'fullName', 'phone']);
  });

  it('yanlış ad, telefon və uzun mesajı rədd edir', () => {
    const errors = validateRegistration({
      ...validValues,
      fullName: 'A1',
      phone: '12345',
      message: 'a'.repeat(601),
      consent: false,
    });
    expect(errors.fullName).toBeTruthy();
    expect(errors.phone).toBeTruthy();
    expect(errors.message).toBeTruthy();
    expect(errors.consent).toBeTruthy();
  });

  it('Azərbaycan hərfləri ilə adı qəbul edir', () => {
    const errors = validateRegistration({ ...validValues, fullName: 'Şəhla Quliyeva' });
    expect(errors.fullName).toBeUndefined();
  });

  it('WhatsApp mesajında bütün daxil edilmiş məlumatları göstərir', () => {
    const message = buildRegistrationMessage(validValues);
    expect(message).toContain('Aysel Məmmədova');
    expect(message).toContain('+994 50 123 45 67');
    expect(message).toContain('Praktiki sürücülük');
    expect(message).toContain('Fərdi dərslər');
    expect(message).toContain('Axşam saatlarında');
  });
});
