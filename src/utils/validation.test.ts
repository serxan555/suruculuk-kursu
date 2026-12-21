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

  it('rus dili üçün xəta mətnlərini və WhatsApp mesajını lokallaşdırır', () => {
    const errors = validateRegistration(EMPTY_REGISTRATION, 'ru');
    expect(errors.fullName).toBe('Укажите имя и фамилию.');
    expect(errors.phone).toBe('Укажите номер телефона.');
    expect(errors.course).toBe('Выберите курс.');
    expect(errors.format).toBe('Выберите формат обучения.');
    expect(errors.consent).toBe('Для подготовки заявки в WhatsApp необходимо согласие.');

    const message = buildRegistrationMessage(validValues, 'ru');
    expect(message).toContain('Здравствуйте, SS.555 Автошкола!');
    expect(message).toContain('Курс: Практическое вождение');
    expect(message).toContain('Формат обучения: Индивидуальные занятия');
    expect(message).toContain('Дополнительная заметка: Axşam saatlarında');
  });
});
