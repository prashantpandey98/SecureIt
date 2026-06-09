const VAULT_KEY = 'secureit_vault';
const VERIFY_KEY = 'secureit_verify';

export function getEncryptedVault() {
  const raw = localStorage.getItem(VAULT_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function saveEncryptedVault(encryptedData) {
  localStorage.setItem(VAULT_KEY, JSON.stringify(encryptedData));
}

export function getVerifier() {
  const raw = localStorage.getItem(VERIFY_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function saveVerifier(encryptedVerifier) {
  localStorage.setItem(VERIFY_KEY, JSON.stringify(encryptedVerifier));
}

export function clearAll() {
  localStorage.removeItem(VAULT_KEY);
  localStorage.removeItem(VERIFY_KEY);
  localStorage.removeItem('secureit_salt');
}
