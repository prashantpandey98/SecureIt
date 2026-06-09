import { useState } from 'react';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import LockScreen from './components/LockScreen';
import VaultView from './components/VaultView';
import { deriveKey, encrypt, decrypt } from './utils/crypto';
import { getEncryptedVault, saveEncryptedVault, getVerifier, saveVerifier } from './utils/storage';
import { generateId } from './utils/helpers';

const theme = createTheme({
  palette: { primary: { main: '#1976d2' } },
  shape: { borderRadius: 8 },
});

const VERIFY_TOKEN = 'secureit_verified';

export default function App() {
  const [cryptoKey, setCryptoKey] = useState(null);
  const [secrets, setSecrets] = useState([]);

  const isNewVault = !getVerifier();

  const handleUnlock = async (masterPassword) => {
    const key = await deriveKey(masterPassword);

    if (isNewVault) {

      const verifier = await encrypt(key, VERIFY_TOKEN);
      saveVerifier(verifier);
      saveEncryptedVault(await encrypt(key, []));
      setCryptoKey(key);
      setSecrets([]);
    } else {

      const verifier = getVerifier();
      const token = await decrypt(key, verifier);
      if (token !== VERIFY_TOKEN) throw new Error('Invalid password');
      // Decrypt vault
      const vault = getEncryptedVault();
      const decrypted = vault ? await decrypt(key, vault) : [];
      setCryptoKey(key);
      setSecrets(decrypted);
    }
  };

  const handleLock = () => {
    setCryptoKey(null);
    setSecrets([]);
  };

  const handleAdd = async (secretData) => {
    const updated = [...secrets, { ...secretData, id: generateId() }];
    setSecrets(updated);
    saveEncryptedVault(await encrypt(cryptoKey, updated));
  };

  const handleDelete = async (id) => {
    const updated = secrets.filter((s) => s.id !== id);
    setSecrets(updated);
    saveEncryptedVault(await encrypt(cryptoKey, updated));
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {!cryptoKey ? (
        <LockScreen onUnlock={handleUnlock} isNewVault={isNewVault} />
      ) : (
        <VaultView secrets={secrets} onAdd={handleAdd} onDelete={handleDelete} onLock={handleLock} />
      )}
    </ThemeProvider>
  );
}
