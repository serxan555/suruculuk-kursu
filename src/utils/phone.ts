const COUNTRY_CODE = '994';
const NATIONAL_LENGTH = 9;

/** Azərbaycan nömrəsindən 9 rəqəmli milli hissəni çıxarır. Uyğun deyilsə null qaytarır. */
export function extractAzNational(input: string): string | null {
  const digits = input.replace(/\D/g, '');
  let national = digits;

  if (digits.startsWith(COUNTRY_CODE) && digits.length === COUNTRY_CODE.length + NATIONAL_LENGTH) {
    national = digits.slice(COUNTRY_CODE.length);
  } else if (digits.startsWith('0') && digits.length === NATIONAL_LENGTH + 1) {
    national = digits.slice(1);
  }

  if (national.length !== NATIONAL_LENGTH || !/^[1-9]\d{8}$/.test(national)) {
    return null;
  }
  return national;
}

export function isValidAzPhone(input: string): boolean {
  return extractAzNational(input) !== null;
}

/** Nömrəni +994 XX XXX XX XX formatına gətirir; uyğunsuz dəyəri olduğu kimi qaytarır. */
export function formatAzPhone(input: string): string {
  const national = extractAzNational(input);
  if (!national) return input;
  return `+994 ${national.slice(0, 2)} ${national.slice(2, 5)} ${national.slice(5, 7)} ${national.slice(7, 9)}`;
}

/** Nömrəni E.164 formatına (+994XXXXXXXXX) gətirir; uyğunsuz dəyər üçün null qaytarır. */
export function normalizeAzPhone(input: string): string | null {
  const national = extractAzNational(input);
  return national ? `+${COUNTRY_CODE}${national}` : null;
}
