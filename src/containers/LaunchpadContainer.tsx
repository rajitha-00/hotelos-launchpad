import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { InstallApp } from '../components/InstallApp';
import { AnimatePresence } from 'framer-motion';
import { useLaunchpad } from '../hooks';
import {
  LaunchpadHeader,
  SearchBar,
  CategoryFilterBar,
  AppGrid,
  AppStoreModal,
} from '../components';

export const LaunchpadContainer: React.FC = () => {
  const {
    filteredApps,
    categories,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    activeTenant,
    tenants,
    setActiveTenant,
    inspectApp,
    setInspectApp,
  } = useLaunchpad();

  return (
    <Box
      className="nami-launchpad"
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        color: 'text.primary',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top sticky header */}
      <LaunchpadHeader
        activeTenant={activeTenant}
        tenants={tenants}
        onSelectTenant={setActiveTenant}
      />

      <Box component="main" sx={{ flex: 1, width: '100%' }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, py: { xs: 2.5, sm: 4 } }}>
          <Paper
            elevation={0}
            sx={{
              bgcolor: '#FFFFFF',
              borderRadius: { xs: '18px', sm: '22px' },
              border: '1px solid #E3EAE5',
              boxShadow: '0 2px 8px rgba(10, 56, 77, 0.04)',
              p: { xs: 2.5, sm: 3.75 },
              display: 'flex',
              flexDirection: 'column',
              gap: { xs: 2, sm: 2.5 },
            }}
          >
            <Box
              className="nami-launchpad-heading"
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
              }}
            >
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  variant="caption"
                  sx={{ color: '#5F7166', fontWeight: 600, fontSize: '0.78rem', display: 'block', mb: 0.25 }}
                >
                  Your workspace
                </Typography>
                <Typography
                  variant="h4"
                  sx={{
                    fontWeight: 750,
                    color: '#0D1F18',
                    fontSize: { xs: '1.5rem', sm: '1.75rem' },
                    letterSpacing: '-0.03em',
                    lineHeight: 1.15,
                  }}
                >
                  Applications
                </Typography>
              </Box>
              <InstallApp />
            </Box>

            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />

            <CategoryFilterBar
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            <AppGrid
              apps={filteredApps}
              searchQuery={searchQuery}
              onInspectApp={setInspectApp}
            />

            <Box
              component="footer"
              sx={{
                pt: 0.5,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 1,
                color: '#5F7166',
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#0A384D' }}>
                NamiOS Suite
              </Typography>
              <Typography variant="caption" sx={{ color: '#5F7166' }}>
                Select a tile to launch or inspect documentation
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Box>
      <AnimatePresence>
        {inspectApp && (
          <AppStoreModal
            app={inspectApp}
            onClose={() => setInspectApp(null)}
          />
        )}
      </AnimatePresence>
    </Box>
  );
};
