import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { supabase } from '../../app/supabase';
import { ILaunchpadData, IAppItem, ITenantInfo } from '../../interfaces';

const rawApiUrl = (import.meta.env.VITE_API_URL || import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const baseUrl =
  !rawApiUrl || rawApiUrl.endsWith('/api/v1') || rawApiUrl.includes('/functions/v1/')
    ? rawApiUrl
    : `${rawApiUrl}/api/v1`;

export const launchpadApi = createApi({
  reducerPath: 'launchpadApi',
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: async (headers, { getState }) => {
      try {
        const {
          data: { session },
        } = await supabase.auth.getSession();
        if (session?.access_token) {
          headers.set('authorization', `Bearer ${session.access_token}`);
        }
      } catch {
        // Fallback if auth token resolution fails
      }

      const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
      if (publishableKey) {
        headers.set('apikey', publishableKey);
      }

      const state = getState() as any;
      const activeTenantId =
        state?.launchpad?.activeTenantId || localStorage.getItem('hotelos.org_id');
      if (activeTenantId) {
        headers.set('x-organization-id', activeTenantId);
      }

      return headers;
    },
  }),
  tagTypes: ['LaunchpadData', 'Tenants', 'AppDetails'],
  endpoints: (builder) => ({
    getLaunchpadData: builder.query<ILaunchpadData, { tenantId?: string } | void>({
      query: (arg) => {
        const tenantId = arg?.tenantId;
        return tenantId ? `/portal/launchpad?tenantId=${tenantId}` : '/portal/launchpad';
      },
      transformResponse: (response: { status: string; data: ILaunchpadData }) => response.data,
      providesTags: ['LaunchpadData'],
    }),

    getAppDetails: builder.query<IAppItem, string>({
      query: (appId) => `/portal/launchpad/apps/${appId}`,
      transformResponse: (response: { status: string; data: { app: IAppItem } }) => response.data.app,
      providesTags: (_result, _error, id) => [{ type: 'AppDetails', id }],
    }),

    getTenants: builder.query<ITenantInfo[], void>({
      query: () => '/portal/launchpad/tenants',
      transformResponse: (response: { status: string; data: { tenants: ITenantInfo[] } }) => response.data.tenants,
      providesTags: ['Tenants'],
    }),
  }),
});

export const {
  useGetLaunchpadDataQuery,
  useGetAppDetailsQuery,
  useGetTenantsQuery,
} = launchpadApi;
