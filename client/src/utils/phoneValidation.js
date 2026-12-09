/**
 * Sanitizes a phone input value to digits only, capped at 10 digits.
 * @param {string} value
 * @returns {string}
 */
export function sanitizePhoneInput(value) {
  return String(value || '').replace(/\D/g, '').slice(0, 10);
}

/**
 * Validates a 10-digit phone number (empty allowed when not required).
 * @param {string} phone
 * @param {{ required?: boolean }} [options]
 * @returns {boolean}
 */
export function isValidTenDigitPhone(phone, { required = false } = {}) {
  const digits = sanitizePhoneInput(phone);
  if (!digits) return !required;
  return digits.length === 10;
}

export const TEN_DIGIT_PHONE_ATTRS = {
  type: 'tel',
  inputMode: 'numeric',
  maxLength: 10,
  minLength: 10,
  pattern: '[0-9]{10}',
  title: 'Please enter a valid 10-digit phone number',
};
