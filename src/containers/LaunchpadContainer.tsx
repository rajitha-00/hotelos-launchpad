import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { LayoutGrid, Activity } from 'lucide-react';
import { InstallApp } from '../components/InstallApp';
import { AnimatePresence } from 'framer-motion';
import { useLaunchpad } from '../hooks';
import {
  LaunchpadHeader,
  SearchBar,
  CategoryFilterBar,
  SystemStatsBanner,
  AppGrid,
  AppStoreModal,
} from '../components';

export const LaunchpadContainer: React.FC = () => {
  const [mobileTab, setMobileTab] = useState<'apps' | 'activity'>('apps');
  const {
    filteredApps,
    favoriteApps,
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
    toggleFavorite,
    metrics,
  } = useLaunchpad();

  return (
    <Box
      className="nami-launchpad"
      data-mobile-tab={mobileTab}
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

      {/* Main portal layout container */}
      <Box component="main" sx={{ flex: 1, width: '100%', py: 4 }}>
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
          {/* Main App Launcher Card */}
          <Paper
            elevation={0}
            className="nami-launchpad-apps"
            sx={{
              p: { xs: 3, sm: 4.5 },
              borderRadius: { xs: 4, sm: 6 },
              bgcolor: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(16px)',
              border: '1px solid',
              borderColor: 'divider',
              boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.06), 0 0 1px rgba(15, 23, 42, 0.08)',
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            <Box className="nami-launchpad-heading">
              <Box>
                <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>
                  Your workspace
                </Typography>
                <Typography variant="h4" sx={{ fontWeight: 800, color: 'text.primary', letterSpacing: '-0.025em' }}>
                  Applications
                </Typography>
              </Box>
              <InstallApp />
            </Box>

            {/* Search Bar */}
            <Box sx={{ width: '100%' }}>
              <SearchBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            </Box>

            {/* Category Filter Pills */}
            <CategoryFilterBar
              categories={categories}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
            />

            {/* iOS Squircle App Grid */}
            <Box sx={{ pt: 1 }}>
              <AppGrid
                apps={filteredApps}
                favoriteApps={favoriteApps}
                searchQuery={searchQuery}
                onToggleFavorite={toggleFavorite}
                onInspectApp={setInspectApp}
              />
            </Box>

            {/* Card Footer */}
            <Box
              sx={{
                pt: 2.5,
                borderTop: '1px solid #F1F5F9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                color: 'text.secondary',
                fontSize: '0.75rem',
              }}
            >
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary' }}>
                NamiOS Suite
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Choose an app to get started
              </Typography>
            </Box>
          </Paper>

          {/* Live System Operational Metrics Banner */}
          <Box className="nami-launchpad-activity" sx={{ mt: 3 }} aria-label="System activity">
            <SystemStatsBanner metrics={metrics} />
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box
        component="footer"
        sx={{
          mt: 'auto',
          borderTop: '1px solid',
          borderColor: 'divider',
          bgcolor: '#FFFFFF',
          py: 3,
        }}
      >
        <Container maxWidth="lg" sx={{ px: { xs: 2, sm: 3, md: 4 } }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 1.5,
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary' }}>
                NamiOS Ecosystem
              </Typography>
              <Typography variant="caption" sx={{ color: '#CBD5E1' }}>
                •
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                Unified Launchpad (MUI)
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
              © 2026 NamiOS Operations Suite. All rights reserved.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* Mobile Bottom Navigation */}
      <nav className="nami-launchpad-tabs" aria-label="Launcher navigation">
        <button
          type="button"
          aria-current={mobileTab === 'apps' ? 'page' : undefined}
          onClick={() => setMobileTab('apps')}
        >
          <LayoutGrid size={22} />
          Apps
        </button>
        <button
          type="button"
          aria-current={mobileTab === 'activity' ? 'page' : undefined}
          onClick={() => setMobileTab('activity')}
        >
          <Activity size={22} />
          Activity
        </button>
      </nav>

      {/* iOS App Store Morphing Modal */}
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
