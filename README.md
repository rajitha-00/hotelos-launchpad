# hotelos-launchpad

## Production environment

Set these variables for the Vercel Production environment before building:

```text
VITE_SUPABASE_URL=https://xjlywwnoztiiblfhrvhu.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<Supabase publishable key>
VITE_API_URL=https://xjlywwnoztiiblfhrvhu.supabase.co/functions/v1/api
```

Vite embeds these values at build time. After changing them in Vercel, redeploy the app.
