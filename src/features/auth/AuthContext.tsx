import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from '../../app/supabase';
import { ISystemMetrics, ITenantInfo } from '../../interfaces';
import { useDispatch } from 'react-redux';
import type { AppDispatch } from '../../app/store';
import { clearTenantSession } from '../launchpad/launchpadSlice';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
  role: string;
  tenantId: string;
  tenantName?: string;
  propertyId?: string;
  accessibleAppIds?: string[];
  availableAppIds: string[];
  licensedAppIds: string[];
  property?: {
    id: string;
    name: string;
    city?: string;
    country?: string;
    roomsCount: number;
    tier: string;
  };
  properties: ITenantInfo[];
  metrics: ISystemMetrics | null;
}

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  postLoginRippleRequested: boolean;
  login: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  loginWithGoogle: (email: string) => Promise<{ success: boolean; message?: string }>;
  requestPasswordReset: (email: string) => Promise<{ success: boolean; message?: string }>;
  updatePassword: (password: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => Promise<void>;
  refreshContext: () => Promise<void>;
  requestPostLoginRipple: () => void;
  dismissPostLoginRipple: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const dispatch = useDispatch<AppDispatch>();
  // Supabase persists the login. The tenant bootstrap is always fetched again so
  // stale local data can never expose another tenant's apps or properties.
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [postLoginRippleRequested, setPostLoginRippleRequested] = useState(false);

  // Fetch real context from backend GET /users/me
  const syncMeContext = async (session: Session): Promise<AuthUser> => {
    const token = session.access_token;
    const sbUser = session.user;
    const supabaseUrl = String(import.meta.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
    const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || '';
    if (!supabaseUrl || !supabaseKey) throw new Error('Supabase configuration is missing');
    const res = await fetch(`${supabaseUrl}/functions/v1/me`, {
      cache: 'no-store',
      headers: {
        Authorization: `Bearer ${token}`,
        apikey: supabaseKey,
      },
    });

    if (!res.ok) {
      throw new Error(`Unable to load authenticated tenant context (${res.status})`);
    }

    const json = await res.json();
    const data = json.data;
    const role = String(data?.user?.role || '').toLowerCase();
    if (!data?.user?.id || (!data?.organizationId && role !== 'super_admin')) {
      throw new Error('Authenticated user has no tenant assignment');
    }

    const tenantName = data.tenantName || data.organizationName || data.organization?.name || data.property?.name || '';
    if (data.organizationId) localStorage.setItem('hotelos.org_id', data.organizationId);
    if (data.property?.id) localStorage.setItem('hotelos.prop_id', data.property.id);
    if (tenantName) localStorage.setItem('hotelos.tenant_name', tenantName);

    return {
      id: data.user.id,
      name:
        data.user.fullName ||
        sbUser.user_metadata?.full_name ||
        sbUser.user_metadata?.name ||
        sbUser.email?.split('@')[0] ||
        'User',
      email: data.user.email || sbUser.email || '',
      avatarUrl: data.user.avatarUrl || undefined,
      role,
      tenantId: data.organizationId || '',
      tenantName,
      propertyId: data.property?.id || undefined,
      accessibleAppIds: Array.isArray(data.user.accessibleAppIds) ? data.user.accessibleAppIds : [],
      availableAppIds: Array.isArray(data.user.availableAppIds) ? data.user.availableAppIds : [],
      licensedAppIds: Array.isArray(data.user.licensedAppIds) ? data.user.licensedAppIds : [],
      property: data.property
        ? {
            ...data.property,
            name: tenantName || data.property.name,
          }
        : undefined,
      properties: Array.isArray(data.properties) ? data.properties : [],
      metrics: data.metrics || null,
    };
  };

  useEffect(() => {
    let isMounted = true;

    const handleSession = async (session: Session | null) => {
      if (!isMounted) return;
      setIsLoading(true);
      dispatch(clearTenantSession());
      localStorage.removeItem('hotelos.org_id');
      localStorage.removeItem('hotelos.prop_id');
      localStorage.removeItem('hotelos.tenant_name');
      localStorage.removeItem('hotelos.avatar');

      if (session?.access_token) {
        try {
          const authUser = await syncMeContext(session);
          if (isMounted) setUser(authUser);
        } catch {
          // Fail closed: never substitute a tenant user with super-admin/demo data.
          if (isMounted) setUser(null);
        }
      } else {
        if (isMounted) setUser(null);
      }
      if (isMounted) setIsLoading(false);
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      handleSession(session);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'INITIAL_SESSION') return;
      handleSession(session);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [dispatch]);

  const login = async (email: string, pass: string): Promise<{ success: boolean; message?: string }> => {
    setIsLoading(true);
    try {
      // Step 1: Supabase Authentication
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password: pass,
      });

      if (error) {
        setIsLoading(false);
        let errorMsg = error.message || 'Invalid email or password.';
        if (error.message?.toLowerCase().includes('invalid login credentials')) {
          errorMsg = 'Invalid login credentials. Please check your email and password.';
        } else if (error.status === 429) {
          errorMsg = 'Access disabled due to repeated failed attempts. Please try again later.';
        }
        return { success: false, message: errorMsg };
      }

      if (data.session) {
        // Step 2: Bootstrap real /users/me backend context
        const loggedUser = await syncMeContext(data.session);
        setUser(loggedUser);
        setIsLoading(false);
        return { success: true };
      }

      setIsLoading(false);
      return { success: false, message: 'Authentication failed' };
    } catch (err: unknown) {
      setIsLoading(false);
      const errorMsg = err instanceof Error && err.message ? err.message : 'Invalid email or password.';
      return { success: false, message: errorMsg };
    }
  };

  const loginWithGoogle = async (email: string): Promise<{ success: boolean; message?: string }> => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      return { success: false, message: 'Enter your work email first.' };
    }

    const supabaseUrl = String(import.meta.env.VITE_SUPABASE_URL || '').replace(/\/+$/, '');
    if (!supabaseUrl) {
      return { success: false, message: 'Supabase configuration is missing.' };
    }

    try {
      const response = await fetch(`${supabaseUrl}/functions/v1/event-google-eligibility`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: normalizedEmail }),
      });

      let payload: { eligible?: unknown; message?: unknown } = {};
      try {
        const result: unknown = await response.json();
        if (typeof result === 'object' && result !== null) {
          payload = result as { eligible?: unknown; message?: unknown };
        }
      } catch {
        return { success: false, message: 'Unable to verify Google account eligibility.' };
      }

      if (!response.ok || payload.eligible !== true) {
        return {
          success: false,
          message:
            (typeof payload.message === 'string' && payload.message) ||
            'This Google account is not an accepted NamiOS user.',
        };
      }

      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo: `${window.location.origin}/login` },
      });
      if (error) throw error;
      return { success: true };
    } catch (error) {
      return {
        success: false,
        message:
          error instanceof Error ? error.message : 'Unable to continue with Google sign-in.',
      };
    }
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
    } catch {
      // Ignore supabase signout errors
    }
    setUser(null);
    dispatch(clearTenantSession());
    setPostLoginRippleRequested(false);
    localStorage.removeItem('hotelos.org_id');
    localStorage.removeItem('hotelos.prop_id');
    localStorage.removeItem('hotelos.tenant_name');
    localStorage.removeItem('hotelos.avatar');
  };

  const requestPasswordReset = async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(
      email.trim().toLowerCase(),
      { redirectTo: `${window.location.origin}/reset-password` },
    );
    if (error) {
      return { success: false, message: 'Unable to send reset instructions. Please try again later.' };
    }
    return { success: true };
  };

  const updatePassword = async (password: string) => {
    if (password.length < 8) {
      return { success: false, message: 'Password must be at least 8 characters.' };
    }
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      return { success: false, message: error.message || 'Unable to update password.' };
    }
    return { success: true };
  };

  const refreshContext = async (): Promise<void> => {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    if (!session?.access_token) return;
    setIsLoading(true);
    try {
      setUser(await syncMeContext(session));
    } catch {
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        postLoginRippleRequested,
        login,
        loginWithGoogle,
        requestPasswordReset,
        updatePassword,
        logout,
        refreshContext,
        requestPostLoginRipple: () => setPostLoginRippleRequested(true),
        dismissPostLoginRipple: () => setPostLoginRippleRequested(false),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
