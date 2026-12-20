import React, { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import InputAdornment from '@mui/material/InputAdornment';
import { useAuth } from './AuthContext';
import { NamiOsLogo } from '../../components/NamiOsLogo';
import { Lock, Mail, ArrowRight, ShieldCheck } from 'lucide-react';

const GOOGLE_REDIRECT_KEY = 'launchpad.auth.redirect';

const GoogleIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path fill="#4285F4" d="M21.35 12.23c0-.72-.06-1.42-.18-2.09H12v3.95h5.24a4.48 4.48 0 0 1-1.94 2.94v2.45h3.14c1.84-1.69 2.91-4.18 2.91-7.25Z" />
    <path fill="#34A853" d="M12 21.5c2.63 0 4.84-.87 6.45-2.37l-3.14-2.45c-.87.58-1.98.92-3.31.92-2.54 0-4.69-1.72-5.46-4.03H3.29v2.53A9.74 9.74 0 0 0 12 21.5Z" />
    <path fill="#FBBC05" d="M6.54 13.57A5.86 5.86 0 0 1 6.23 12c0-.54.11-1.07.31-1.57V7.9H3.29A9.5 9.5 0 0 0 2.25 12c0 1.48.36 2.87 1.04 4.1l3.25-2.53Z" />
    <path fill="#EA4335" d="M12 6.4c1.43 0 2.71.49 3.72 1.45l2.79-2.79C16.84 3.47 14.63 2.5 12 2.5a9.74 9.74 0 0 0-8.71 5.4l3.25 2.53C7.31 8.12 9.46 6.4 12 6.4Z" />
  </svg>
);

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const {
    login,
    loginWithGoogle,
    isAuthenticated,
    isLoading,
    requestPostLoginRipple,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const requestedFrom = (location.state as { from?: { pathname: string } })?.from?.pathname || '/';
  const from = requestedFrom.startsWith('/') && !requestedFrom.startsWith('//') ? requestedFrom : '/';

  useEffect(() => {
    if (!isAuthenticated) return;
    const redirectPath = sessionStorage.getItem(GOOGLE_REDIRECT_KEY);
    if (!redirectPath) return;
    sessionStorage.removeItem(GOOGLE_REDIRECT_KEY);
    const destination =
      redirectPath.startsWith('/') && !redirectPath.startsWith('//') ? redirectPath : '/';
    navigate(destination, { replace: true });
    window.requestAnimationFrame(requestPostLoginRipple);
  }, [isAuthenticated, navigate, requestPostLoginRipple]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError('Please enter both email address and password.');
      return;
    }

    const result = await login(email.trim(), password);
    if (result.success) {
      navigate(from, { replace: true });
      window.requestAnimationFrame(requestPostLoginRipple);
    } else {
      setError(result.message || 'Authentication failed. Please check your credentials.');
    }
  };

  const handleGoogleLogin = async () => {
    setError('');
    setIsGoogleLoading(true);
    sessionStorage.setItem(GOOGLE_REDIRECT_KEY, from);
    try {
      const result = await loginWithGoogle(email);
      if (!result.success) {
        sessionStorage.removeItem(GOOGLE_REDIRECT_KEY);
        setError(result.message || 'Unable to continue with Google sign-in.');
      }
    } catch (loginError) {
      sessionStorage.removeItem(GOOGLE_REDIRECT_KEY);
      setError(
        loginError instanceof Error
          ? loginError.message
          : 'Unable to continue with Google sign-in.',
      );
    } finally {
      setIsGoogleLoading(false);
    }
  };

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
          border: '1px solid',
          borderColor: 'divider',
          boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.08), 0 0 1px rgba(15, 23, 42, 0.1)',
        }}
      >
        {/* Nami OS Brand Header */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <NamiOsLogo size="full" variant="master" sx={{ justifyContent: 'center', mb: 2 }} />
          <Typography variant="h5" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.02em' }}>
            Nami Launchpad
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary', fontSize: '0.8rem', mt: 0.5 }}>
            Sign in to the unified property & service launcher
          </Typography>
        </Box>

        {/* Error Alert */}
        {error && (
          <Alert severity="error" sx={{ mb: 3, borderRadius: 2, fontSize: '0.8rem' }}>
            {error}
          </Alert>
        )}

        {/* Login Form */}
        <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          <Box>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.75, display: 'block' }}>
              Email address
            </Typography>
            <TextField
              id="login-email"
              type="email"
              fullWidth
              size="small"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@hotelos.io"
              required
              autoFocus
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Mail size={16} color="#94A3B8" />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Box>
            <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', mb: 0.75, display: 'block' }}>
              Password
            </Typography>
            <TextField
              id="login-password"
              type="password"
              fullWidth
              size="small"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock size={16} color="#94A3B8" />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pt: 0.5 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  size="small"
                  sx={{ color: 'text.secondary', '&.Mui-checked': { color: 'primary.main' } }}
                />
              }
              label={<Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 500 }}>Remember me</Typography>}
            />
            <Typography component={RouterLink} to="/forgot-password" variant="caption" color="primary.main">
              Forgot password?
            </Typography>
          </Box>

          <Button
            id="login-submit"
            type="submit"
            variant="contained"
            disabled={isLoading || isGoogleLoading}
            fullWidth
            sx={{
              py: 1.4,
              mt: 1,
              bgcolor: '#0F172A',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: '0.875rem',
              borderRadius: 2.5,
              '&:hover': {
                bgcolor: 'primary.main',
              },
            }}
          >
            {isLoading ? (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CircularProgress size={16} color="inherit" />
                <span>Signing in...</span>
              </Box>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <span>Log in</span>
                <ArrowRight size={16} />
              </Box>
            )}
          </Button>
        </Box>

        <Divider sx={{ my: 2.5 }}>
          <Typography variant="caption" color="text.secondary">
            OR
          </Typography>
        </Divider>

        <Button
          type="button"
          variant="outlined"
          disabled={isLoading || isGoogleLoading}
          fullWidth
          startIcon={
            isGoogleLoading ? <CircularProgress size={18} /> : <GoogleIcon />
          }
          onClick={() => void handleGoogleLogin()}
          sx={{ py: 1.3, fontWeight: 700, borderRadius: 2.5 }}
        >
          {isGoogleLoading ? 'Checking Google account...' : 'Continue with Google'}
        </Button>

        <Box sx={{ mt: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <ShieldCheck size={14} color="#10B981" />
          <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.75rem' }}>
            Protected by enterprise-grade 256-bit encryption
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};
