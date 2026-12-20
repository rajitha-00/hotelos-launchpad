import React from 'react';
import ReactDOM from 'react-dom/client';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Launchpad root element was not found');
}

const root = ReactDOM.createRoot(rootElement);
const requiredEnvironment = [
  'VITE_SUPABASE_URL',
  'VITE_SUPABASE_PUBLISHABLE_KEY',
  'VITE_API_URL',
] as const;
const missingEnvironment = requiredEnvironment.filter((name) => !import.meta.env[name]);

if (missingEnvironment.length > 0) {
  root.render(
    <main style={{ maxWidth: 640, margin: '12vh auto', padding: 24, fontFamily: 'Arial, sans-serif', color: '#172033' }}>
      <h1>Launchpad configuration is incomplete</h1>
      <p>The deployment is missing required public environment variables:</p>
      <ul>
        {missingEnvironment.map((name) => <li key={name}><code>{name}</code></li>)}
      </ul>
      <p>Ask the deployment administrator to add them in Vercel and redeploy Launchpad.</p>
    </main>
  );
} else {
  void Promise.all([
    import('react-redux'),
    import('./app/store'),
    import('./App'),
    import('./index.css'),
    import('./mobile.css'),
    import('./pwa/register'),
  ]).then(([{ Provider }, { store }, { default: App }]) => {
    root.render(
      <React.StrictMode>
        <Provider store={store}>
          <App />
        </Provider>
      </React.StrictMode>
    );
  }).catch((error: unknown) => {
    console.error('Launchpad failed to initialize', error);
    root.render(
      <main style={{ maxWidth: 640, margin: '12vh auto', padding: 24, fontFamily: 'Arial, sans-serif', color: '#172033' }}>
        <h1>Launchpad could not start</h1>
        <p>Refresh the page. If the problem continues, contact the deployment administrator.</p>
      </main>
    );
  });
}
