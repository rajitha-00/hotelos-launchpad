import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { IAppItem } from '../interfaces';
import { AppTile } from './AppTile';
import { SearchX } from 'lucide-react';

interface AppGridProps {
  apps: IAppItem[];
  favoriteApps: IAppItem[];
  searchQuery: string;
  onToggleFavorite: (id: string) => void;
  onInspectApp: (app: IAppItem) => void;
}

export const AppGrid: React.FC<AppGridProps> = ({
  apps,
  searchQuery,
  onInspectApp,
}) => {
  if (apps.length === 0) {
    return (
      <Paper
        elevation={0}
        sx={{
          borderRadius: 4,
          p: 6,
          textAlign: 'center',
          border: '1px solid #E2E8F0',
          my: 4,
          maxWidth: 480,
          mx: 'auto',
          bgcolor: '#FFFFFF',
        }}
      >
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 3,
            bgcolor: '#F1F5F9',
            color: '#94A3B8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mx: 'auto',
            mb: 2,
          }}
        >
          <SearchX size={24} />
        </Box>
        <Typography variant="subtitle1" sx={{ fontWeight: 800, color: 'text.primary', mb: 0.5 }}>
          No Applications Found
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', maxWidth: 320, mx: 'auto', lineHeight: 1.5 }}>
          No matches for &quot;{searchQuery}&quot;. Try searching for &quot;PMS&quot;, &quot;POS&quot;, &quot;Admin&quot;, or port numbers like &quot;5174&quot;.
        </Typography>
      </Paper>
    );
  }

  return (
    <Box sx={{ width: '100%', py: 2 }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, 1fr)',
            sm: 'repeat(3, 1fr)',
            md: 'repeat(4, 1fr)',
            lg: 'repeat(5, 1fr)',
          },
          rowGap: 4,
          columnGap: { xs: 2, sm: 4 },
          justifyItems: 'center',
        }}
      >
        {apps.map((app) => (
          <AppTile
            key={app.id}
            app={app}
            onSelect={onInspectApp}
          />
        ))}
      </Box>
    </Box>
  );
};
