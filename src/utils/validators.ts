/**
 * Email format check (UI only – backend is authority)
 */
export function isValidEmail(email?: string) {
  if (!email) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Password strength hint (not enforcement)
 */
export function isStrongPassword(password?: string) {
  if (!password) return false;

  return (
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /\d/.test(password)
  );
}

/**
 * Non-empty string guard
 */
export function isNonEmptyString(value?: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/**
 * Safe number guard
 */
export function isNumber(value?: unknown): value is number {
  return typeof value === "number" && !Number.isNaN(value);
}

/**
 * Object existence guard
 */
export function isObject(value?: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}
