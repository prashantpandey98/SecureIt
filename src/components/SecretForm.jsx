import { useState } from 'react';
import { Box, TextField, Button, Paper, Typography, IconButton, InputAdornment } from '@mui/material';
import { Visibility, VisibilityOff, Casino } from '@mui/icons-material';
import { generatePassword } from '../utils/helpers';

export default function SecretForm({ onSave, onCancel }) {
  const [form, setForm] = useState({ name: '', username: '', password: '', notes: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.username || !form.password) return setError('Name, username, and password are required');
    onSave(form);
    setForm({ name: '', username: '', password: '', notes: '' });
    setError('');
  };

  const handleGenerate = () => setForm({ ...form, password: generatePassword() });

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" fontWeight={600} mb={2}>Add Secret</Typography>
      <form onSubmit={handleSubmit}>
        <TextField fullWidth label="Name" value={form.name} onChange={handleChange('name')} sx={{ mb: 2 }} required />
        <TextField fullWidth label="Username" value={form.username} onChange={handleChange('username')} sx={{ mb: 2 }} required />
        <TextField
          fullWidth
          label="Password"
          type={showPassword ? 'text' : 'password'}
          value={form.password}
          onChange={handleChange('password')}
          sx={{ mb: 2 }}
          required
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)} size="small">
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                  <IconButton onClick={handleGenerate} size="small" title="Generate password">
                    <Casino />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField fullWidth label="Notes (optional)" value={form.notes} onChange={handleChange('notes')} sx={{ mb: 2 }} multiline rows={2} />
        {error && <Typography color="error" variant="body2" mb={1}>{error}</Typography>}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Button variant="contained" type="submit">Save</Button>
          <Button variant="outlined" onClick={onCancel}>Cancel</Button>
        </Box>
      </form>
    </Paper>
  );
}
