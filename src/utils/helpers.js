export function generatePassword(length = 16) {
  const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=';
  const array = crypto.getRandomValues(new Uint8Array(length));
  return Array.from(array, (byte) => chars[byte % chars.length]).join('');
}

export async function copyToClipboard(text, timeout = 10000) {
  await navigator.clipboard.writeText(text);
  setTimeout(() => navigator.clipboard.writeText(''), timeout);
}

export function generateId() {
  return crypto.randomUUID();
}
