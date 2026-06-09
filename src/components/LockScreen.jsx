import { useState } from 'react';
import { Box, TextField, Button, Typography, Paper, Alert } from '@mui/material';
import LockIcon from '@mui/icons-material/Lock';

export default function LockScreen({ onUnlock, isNewVault }) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!password) return setError('Master password is required');
    if (isNewVault && password !== confirmPassword)
      return setError('Passwords do not match');
    if (isNewVault && password.length < 8)
      return setError('Password must be at least 8 characters');
    onUnlock(password).catch(() => setError('Incorrect master password'));
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <Paper elevation={3} sx={{ p: 5, maxWidth: 400, width: '100%', textAlign: 'center' }}>
        <LockIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} gutterBottom>
          SecureIt Vault
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          {isNewVault ? 'Create a master password to secure your vault' : 'Enter your master password to unlock'}
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            type="password"
            label="Master Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            sx={{ mb: 2 }}
            autoFocus
          />
          {isNewVault && (
            <TextField
              fullWidth
              type="password"
              label="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              sx={{ mb: 2 }}
            />
          )}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          <Button fullWidth variant="contained" type="submit" size="large">
            {isNewVault ? 'Create Vault' : 'Unlock'}
          </Button>
        </form>
      </Paper>
    </Box>
  );
}
