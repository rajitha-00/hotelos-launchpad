import React, { useState, useEffect } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import Chip from '@mui/material/Chip';
import { ITenantInfo } from '../interfaces';
import { useAuth } from '../features/auth/AuthContext';
import { NamiOsLogo } from './NamiOsLogo';
import {
  Building2,
  ChevronDown,
  ShieldCheck,
  Clock,
  LogOut,
} from 'lucide-react';

interface LaunchpadHeaderProps {
  activeTenant: ITenantInfo;
  tenants?: ITenantInfo[];
  onSelectTenant: (tenant: ITenantInfo) => void;
}

export const LaunchpadHeader: React.FC<LaunchpadHeaderProps> = ({
  activeTenant,
  tenants = [],
  onSelectTenant,
}) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [currentTime, setCurrentTime] = useState('');
  const { user, logout } = useAuth();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleOpenDropdown = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleCloseDropdown = () => {
    setAnchorEl(null);
  };

  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        bgcolor: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid',
        borderColor: 'divider',
        transition: 'all 0.2s ease',
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        {/* Nami OS Dynamic Brand Logo */}
        <NamiOsLogo size="compact" variant="master" />

        {/* Tenant Switcher, Time & User */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          {/* Live System Operational Badge */}
          <Box
            sx={{
              display: { xs: 'none', lg: 'flex' },
              alignItems: 'center',
              gap: 0.75,
              px: 1.25,
              py: 0.4,
              borderRadius: 1,
              bgcolor: 'success.light',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              color: 'success.dark',
              fontSize: '0.7rem',
              fontWeight: 600,
            }}
          >
            <Box
              sx={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                bgcolor: 'success.main',
              }}
              className="status-dot-active"
            />
            <ShieldCheck size={14} />
            <span>Systems Operational</span>
          </Box>

          {/* Time Clock */}
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              alignItems: 'center',
              gap: 0.75,
              fontSize: '0.75rem',
              fontFamily: 'monospace',
              fontWeight: 600,
              color: 'text.secondary',
              bgcolor: '#F1F5F9',
              px: 1.25,
              py: 0.5,
              borderRadius: 1.5,
              border: '1px solid #E2E8F0',
            }}
          >
            <Clock size={14} color="#64748B" />
            <span>{currentTime || '10:30:00 AM'}</span>
          </Box>

          {/* Tenant Switcher Dropdown */}
          <Box>
            <ButtonBase
              onClick={handleOpenDropdown}
              aria-haspopup="true"
              aria-label="Select property"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 1.5,
                py: 0.6,
                borderRadius: 1.5,
                bgcolor: '#F8FAFC',
                border: '1px solid #E2E8F0',
                color: 'text.primary',
                fontSize: '0.75rem',
                fontWeight: 600,
                transition: 'all 0.15s ease',
                '&:hover': {
                  bgcolor: '#F1F5F9',
                  borderColor: '#CBD5E1',
                },
              }}
            >
              <Building2 size={15} color="#007AFF" />
              <Typography
                variant="caption"
                noWrap
                sx={{
                  maxWidth: { xs: 110, sm: 170 },
                  fontWeight: 600,
                  color: 'text.primary',
                }}
              >
                {activeTenant?.name || 'Select Property'}
              </Typography>
              <ChevronDown size={14} color="#94A3B8" />
            </ButtonBase>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleCloseDropdown}
              PaperProps={{
                elevation: 3,
                sx: {
                  width: 300,
                  borderRadius: 2.5,
                  mt: 1,
                  border: '1px solid #E2E8F0',
                  p: 0.5,
                },
              }}
            >
              <Box sx={{ px: 2, py: 1, borderBottom: '1px solid #F1F5F9', mb: 0.5 }}>
                <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', color: '#94A3B8', letterSpacing: '0.05em', display: 'block' }}>
                  Active Property / Tenant
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Select property context
                </Typography>
              </Box>

              {tenants.length === 0 && (
                <Box sx={{ px: 2, py: 1.5, bgcolor: '#FEF3C7', borderRadius: 1.5, mx: 1 }}>
                  <Typography variant="caption" sx={{ color: '#B45309', fontWeight: 600 }}>
                    No property is assigned to this account.
                  </Typography>
                </Box>
              )}

              {tenants.map((tenant) => (
                <MenuItem
                  key={tenant.id}
                  onClick={() => {
                    onSelectTenant(tenant);
                    handleCloseDropdown();
                  }}
                  selected={activeTenant?.id === tenant.id}
                  sx={{
                    borderRadius: 1.5,
                    mx: 0.5,
                    my: 0.25,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary', fontSize: '0.8rem' }}>
                      {tenant.name}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
                      {tenant.city}, {tenant.country} • {tenant.roomsCount} Rooms
                    </Typography>
                  </Box>
                  <Chip
                    label={tenant.tier}
                    size="small"
                    sx={{
                      fontSize: '0.65rem',
                      fontWeight: 700,
                      fontFamily: 'monospace',
                      height: 20,
                    }}
                  />
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Authenticated User & Logout */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pl: 1, borderLeft: '1px solid #E2E8F0' }}>
            <Avatar
              src={user?.avatarUrl || (typeof window !== 'undefined' ? window.localStorage.getItem('hotelos.avatar') || '' : '')}
              alt={user?.name || 'User'}
              sx={{
                width: 32,
                height: 32,
                borderRadius: 1.5,
                bgcolor: 'primary.light',
                color: 'primary.dark',
                fontWeight: 700,
                fontSize: '0.75rem',
                border: '1px solid #E2E8F0',
              }}
            >
              {user?.name ? user.name.slice(0, 2).toUpperCase() : 'AD'}
            </Avatar>

            <Box sx={{ display: { xs: 'none', sm: 'block' }, textAlign: 'left' }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary', display: 'block', lineHeight: 1.2 }}>
                {user?.name || 'Admin User'}
              </Typography>
              <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.65rem', fontFamily: 'monospace', display: 'block', lineHeight: 1.2 }}>
                {user?.email || 'admin@hotelos.io'}
              </Typography>
            </Box>

            <Tooltip title="Sign Out">
              <IconButton
                onClick={logout}
                size="small"
                aria-label="Sign out"
                sx={{
                  color: 'text.secondary',
                  borderRadius: 1.5,
                  p: 0.75,
                  '&:hover': { bgcolor: '#F1F5F9', color: 'text.primary' },
                }}
              >
                <LogOut size={16} />
              </IconButton>
            </Tooltip>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
