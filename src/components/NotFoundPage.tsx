import React from 'react';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { Compass, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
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
          p: { xs: 3, sm: 4.5 },
          borderRadius: 4,
          textAlign: 'center',
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.08)',
        }}
      >
        <Box
          sx={{
            width: 56,
            height: 56,
            borderRadius: 3,
            bgcolor: 'primary.light',
            color: 'primary.main',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2.5,
          }}
        >
          <Compass size={28} />
        </Box>

        <Box sx={{ mb: 3 }}>
          <Typography variant="h3" sx={{ fontWeight: 900, color: 'text.primary', letterSpacing: '-0.03em' }}>
            404
          </Typography>
          <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary', mt: 0.5 }}>
            Application Route Not Found
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', mt: 1, lineHeight: 1.5 }}>
            The page or module URL you requested does not exist or has been moved within the NamiOS ecosystem.
          </Typography>
        </Box>

        <Button
          onClick={() => navigate('/')}
          variant="contained"
          fullWidth
          startIcon={<Home size={16} />}
          sx={{
            py: 1.25,
            bgcolor: 'primary.main',
            color: '#FFFFFF',
            fontWeight: 700,
            borderRadius: 2.5,
            '&:hover': { bgcolor: 'primary.dark' },
          }}
        >
          Back to Home Launchpad
        </Button>
      </Paper>
    </Box>
  );
};
