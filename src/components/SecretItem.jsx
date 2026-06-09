import { useState } from 'react';
import { Paper, Typography, Box, IconButton, Chip } from '@mui/material';
import { Delete, ContentCopy, Visibility, VisibilityOff } from '@mui/icons-material';
import { copyToClipboard } from '../utils/helpers';

export default function SecretItem({ secret, onDelete }) {
  const [showPassword, setShowPassword] = useState(false);
  const [copied, setCopied] = useState('');

  const handleCopy = async (text, field) => {
    await copyToClipboard(text);
    setCopied(field);
    setTimeout(() => setCopied(''), 2000);
  };

  return (
    <Paper elevation={1} sx={{ p: 2, mb: 1.5, '&:hover': { elevation: 3, bgcolor: '#fafafa' } }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" fontWeight={600}>{secret.name}</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
            <Typography variant="body2" color="text.secondary">{secret.username}</Typography>
            <IconButton size="small" onClick={() => handleCopy(secret.username, 'user')}>
              <ContentCopy fontSize="small" />
            </IconButton>
            {copied === 'user' && <Chip label="Copied!" size="small" color="success" />}
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 0.5 }}>
            <Typography variant="body2" fontFamily="monospace">
              {showPassword ? secret.password : '••••••••'}
            </Typography>
            <IconButton size="small" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
            </IconButton>
            <IconButton size="small" onClick={() => handleCopy(secret.password, 'pass')}>
              <ContentCopy fontSize="small" />
            </IconButton>
            {copied === 'pass' && <Chip label="Copied! (clears in 10s)" size="small" color="success" />}
          </Box>
          {secret.notes && (
            <Typography variant="body2" color="text.secondary" mt={1}>{secret.notes}</Typography>
          )}
        </Box>
        <IconButton color="error" onClick={() => onDelete(secret.id)} title="Delete">
          <Delete />
        </IconButton>
      </Box>
    </Paper>
  );
}
