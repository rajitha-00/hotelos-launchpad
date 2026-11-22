import React from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import { ShieldAlert, ArrowLeft, Lock } from 'lucide-react';

export const UnauthorizedPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        p: 2,
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: '100%',
          maxWidth: 440,
          p: { xs: 3, sm: 4 },
          borderRadius: 4,
          textAlign: 'center',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.08)',
        }}
      >
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 2.5,
            bgcolor: 'error.light',
            color: 'error.dark',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
          }}
        >
          <ShieldAlert size={24} />
        </Box>

        <Box sx={{ mb: 2.5 }}>
          <Chip
            label="403 Access Denied"
            size="small"
            sx={{
              fontWeight: 700,
              fontSize: '0.7rem',
              bgcolor: 'error.light',
              color: 'error.dark',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              mb: 1.5,
            }}
          />
          <Typography variant="h6" sx={{ fontWeight: 800, color: 'text.primary' }}>
            Unauthorized Access
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', mt: 0.5, lineHeight: 1.5 }}>
            You do not have the required role permissions to open this application module. Please contact your Super Admin.
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: 1.75,
            borderRadius: 2,
            bgcolor: '#F8FAFC',
            border: '1px solid #E2E8F0',
            textAlign: 'left',
            mb: 3,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.primary', mb: 0.5 }}>
            <Lock size={14} color="#64748B" />
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              Required Role:
            </Typography>
          </Box>
          <Typography variant="caption" sx={{ fontFamily: 'monospace', color: 'text.secondary', fontSize: '0.75rem' }}>
            SUPER_ADMIN or PLATFORM_OWNER
          </Typography>
        </Paper>

        <Button
          onClick={() => navigate('/')}
          variant="contained"
          fullWidth
          startIcon={<ArrowLeft size={16} />}
          sx={{
            py: 1.2,
            bgcolor: '#0F172A',
            color: '#FFFFFF',
            fontWeight: 700,
            borderRadius: 2.5,
            '&:hover': { bgcolor: 'primary.main' },
          }}
        >
          Return to Launchpad
        </Button>
      </Paper>
    </Box>
  );
};
