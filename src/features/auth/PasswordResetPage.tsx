import { useState, type FormEvent } from 'react';
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { NamiOsLogo } from '../../components/NamiOsLogo';
import { useAuth } from './AuthContext';

export const PasswordResetPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const isReset = location.pathname === '/reset-password';
  const { requestPasswordReset, updatePassword } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [isError, setIsError] = useState(false);

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    setMessage('');
    setIsError(false);
    if (isReset && password !== confirmPassword) {
      setMessage('Passwords do not match.');
      setIsError(true);
      return;
    }

    setIsLoading(true);
    const result = isReset
      ? await updatePassword(password)
      : await requestPasswordReset(email);
    setIsLoading(false);
    if (result.success) {
      setMessage(isReset
        ? 'Password updated. Redirecting to sign in...'
        : 'If an account exists, reset instructions have been sent.');
      if (isReset) window.setTimeout(() => navigate('/login', { replace: true }), 1200);
    } else {
      setMessage(result.message || 'Unable to complete password reset.');
      setIsError(true);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'grid', placeItems: 'center', p: 2, bgcolor: 'background.default' }}>
      <Paper component="form" onSubmit={submit} sx={{ width: '100%', maxWidth: 440, p: { xs: 3, sm: 4.5 }, borderRadius: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <NamiOsLogo size="full" variant="master" sx={{ justifyContent: 'center', mb: 2 }} />
          <Typography variant="h5" fontWeight={800}>
            {isReset ? 'Choose a new password' : 'Reset your password'}
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            {isReset ? 'Use at least 8 characters.' : 'We will send a secure reset link to your work email.'}
          </Typography>
        </Box>
        {message ? <Alert severity={isError ? 'error' : 'success'} sx={{ mb: 2 }}>{message}</Alert> : null}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {isReset ? (
            <>
              <TextField label="New password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" required fullWidth />
              <TextField label="Confirm new password" type="password" value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} autoComplete="new-password" required fullWidth />
              <Button type="submit" variant="contained" disabled={isLoading || password.length < 8 || !confirmPassword}>
                {isLoading ? 'Updating...' : 'Update password'}
              </Button>
            </>
          ) : (
            <>
              <TextField label="Work email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" required fullWidth />
              <Button type="submit" variant="contained" disabled={isLoading || !email}>
                {isLoading ? 'Sending...' : 'Send reset link'}
              </Button>
            </>
          )}
          <Typography component={RouterLink} to="/login" variant="body2" color="primary.main" textAlign="center">
            Back to sign in
          </Typography>
        </Box>
      </Paper>
    </Box>
  );
};
