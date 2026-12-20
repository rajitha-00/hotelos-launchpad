import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Avatar from '@mui/material/Avatar';
import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { ITenantInfo } from '../interfaces';
import { useAuth } from '../features/auth/AuthContext';
import { NamiOsLogo } from './NamiOsLogo';
import {
  Building2,
  ChevronDown,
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
  const { user, logout } = useAuth();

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
        bgcolor: 'rgba(245, 248, 243, 0.94)',
        backdropFilter: 'blur(16px)',
        borderBottom: '1px solid',
        borderColor: '#E1E9E2',
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          height: 56,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <NamiOsLogo size="icon" variant="master" showText={false} />

        {/* Tenant Switcher & User */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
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
                bgcolor: '#FFFFFF',
                border: '1px solid #DCE7DF',
                color: 'text.primary',
                fontSize: '0.75rem',
                fontWeight: 600,
                transition: 'background-color 150ms ease, border-color 150ms ease',
                '&:hover': {
                  bgcolor: '#F0F6F1',
                  borderColor: '#B9CFC0',
                },
              }}
            >
              <Building2 size={15} color="#0A384D" />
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
              <ChevronDown size={14} color="#718278" />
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
                  border: '1px solid #DCE7DF',
                  p: 0.5,
                },
              }}
            >
              <Box sx={{ px: 2, py: 1, borderBottom: '1px solid #F1F5F9', mb: 0.5 }}>
                <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', color: '#718278', letterSpacing: '0.05em', display: 'block' }}>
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
                      {[tenant.city, tenant.country].filter(Boolean).join(', ')}
                    </Typography>
                  </Box>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pl: 1, borderLeft: '1px solid #DCE7DF' }}>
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
