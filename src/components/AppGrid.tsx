import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { IAppItem } from '../interfaces';
import { AppTile } from './AppTile';
import { SearchX } from 'lucide-react';

interface AppGridProps {
  apps: IAppItem[];
  searchQuery: string;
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
          borderRadius: 3,
          p: { xs: 4, sm: 6 },
          textAlign: 'center',
          border: '1px solid #DCE7DF',
          my: 4,
          maxWidth: 560,
          mx: 'auto',
          bgcolor: '#FFFFFF',
        }}
      >
        <Box
          sx={{
            width: 48,
            height: 48,
            borderRadius: 3,
            bgcolor: '#E8F1EB',
            color: '#0A384D',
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
          No applications found
        </Typography>
        <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', maxWidth: 320, mx: 'auto', lineHeight: 1.5 }}>
          No matches for &quot;{searchQuery}&quot;. Try another app name or category.
        </Typography>
      </Paper>
    );
  }

  return (
    <Box sx={{ width: '100%' }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(2, minmax(0, 1fr))',
            sm: 'repeat(3, minmax(0, 1fr))',
          },
          gap: { xs: 1, sm: 1.25 },
          '@media (min-width: 500px)': {
            gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          },
          '@media (max-width: 379px)': {
            gridTemplateColumns: '1fr',
          },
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
