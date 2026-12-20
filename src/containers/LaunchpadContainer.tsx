import React from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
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
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 }, py: { xs: 3, sm: 4 } }}>
          <Box
            className="nami-launchpad-heading"
            sx={{ mb: 2.25 }}
          >
              <Box>
                <Typography variant="caption" sx={{ color: '#60766A', fontWeight: 700, letterSpacing: '0.02em', display: 'block' }}>
                  Your workspace
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 750, color: 'text.primary', letterSpacing: '-0.035em' }}>
                  Applications
                </Typography>
              </Box>
              <InstallApp />
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
            <Box sx={{ width: '100%' }}>
              <SearchBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            </Box>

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
          </Box>

          <Box
            component="footer"
            sx={{
              mt: 3,
              pt: 1.5,
              borderTop: '1px solid #DCE7DF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1,
              color: '#60766A',
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 700, color: '#0A384D' }}>
              NamiOS Suite
            </Typography>
            <Typography variant="caption">
              Select an app to launch or review its license
            </Typography>
          </Box>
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
