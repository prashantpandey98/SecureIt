import { useState } from 'react';
import { Box, Typography, Button, TextField, AppBar, Toolbar, InputAdornment } from '@mui/material';
import { Add, Lock, Search } from '@mui/icons-material';
import SecretForm from './SecretForm';
import SecretItem from './SecretItem';

export default function VaultView({ secrets, onAdd, onDelete, onLock }) {
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState('');

  const filtered = secrets.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.username.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: '#f5f5f5' }}>
      <AppBar position="static" elevation={1}>
        <Toolbar>
          <Typography variant="h6" fontWeight={700} sx={{ flexGrow: 1 }}>
            SecureIt Vault
          </Typography>
          <Button color="inherit" startIcon={<Lock />} onClick={onLock}>
            Lock
          </Button>
        </Toolbar>
      </AppBar>
      <Box sx={{ maxWidth: 700, mx: 'auto', p: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, mb: 3, alignItems: 'center' }}>
          <TextField
            size="small"
            placeholder="Search secrets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ flex: 1 }}
            slotProps={{
              input: {
                startAdornment: <InputAdornment position="start"><Search /></InputAdornment>,
              },
            }}
          />
          {!showForm && (
            <Button variant="contained" startIcon={<Add />} onClick={() => setShowForm(true)}>
              Add
            </Button>
          )}
        </Box>
        {showForm && (
          <SecretForm
            onSave={(data) => { onAdd(data); setShowForm(false); }}
            onCancel={() => setShowForm(false)}
          />
        )}
        {filtered.length === 0 ? (
          <Typography color="text.secondary" textAlign="center" mt={4}>
            {secrets.length === 0 ? 'No secrets yet. Add your first secret!' : 'No matching secrets found.'}
          </Typography>
        ) : (
          filtered.map((secret) => (
            <SecretItem key={secret.id} secret={secret} onDelete={onDelete} />
          ))
        )}
      </Box>
    </Box>
  );
}
