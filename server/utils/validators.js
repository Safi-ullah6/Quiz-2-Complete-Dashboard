/**
 * Simple synchronous validators used by routes.
 */
export function isValidEmail(email) {
  if (!email || typeof email !== "string") return false;
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function isStrongPassword(password) {
  if (!password || typeof password !== "string") return false;
  return password.length >= 6;
}
