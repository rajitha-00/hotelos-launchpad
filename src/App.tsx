import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { launchpadTheme } from './theme';
import { initViewportKeyboardAdapter } from './utils/viewportKeyboard';
import { AuthProvider, RequireAuth, LoginPage, PasswordResetPage, useAuth } from './features/auth';
import { LaunchpadContainer } from './containers';
import { UnauthorizedPage, NotFoundPage } from './components';
import { PostLoginRipple } from './components/PostLoginRipple/PostLoginRipple';

const PostLoginRippleHost = () => {
  const { postLoginRippleRequested, dismissPostLoginRipple } = useAuth();
  return (
    <PostLoginRipple
      active={postLoginRippleRequested}
      onComplete={dismissPostLoginRipple}
    />
  );
};

export const App: React.FC = () => {
  useEffect(() => initViewportKeyboardAdapter(), []);

  return (
    <ThemeProvider theme={launchpadTheme}>
      <CssBaseline />
      <AuthProvider>
        <PostLoginRippleHost />
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/forgot-password" element={<PasswordResetPage />} />
            <Route path="/reset-password" element={<PasswordResetPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            <Route
              path="/"
              element={
                <RequireAuth>
                  <LaunchpadContainer />
                </RequireAuth>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
