import React from 'react';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import { IAppItem } from '../interfaces';
import HotelIcon from '@mui/icons-material/Hotel';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import PeopleIcon from '@mui/icons-material/People';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PaymentsIcon from '@mui/icons-material/Payments';
import InventoryIcon from '@mui/icons-material/Inventory';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import PublicIcon from '@mui/icons-material/Public';
import CelebrationIcon from '@mui/icons-material/Celebration';
import { ArrowRight, Lock } from 'lucide-react';

interface AppTileProps {
  app: IAppItem;
  index?: number;
  onSelect: (app: IAppItem) => void;
}

export const AppTile: React.FC<AppTileProps> = ({ app, index = 0, onSelect }) => {
  const renderNavbarIcon = () => {
    switch (app.id) {
      case 'stay-os':
        return <HotelIcon sx={{ fontSize: 20 }} />;
      case 'dine-os':
        return <RestaurantIcon sx={{ fontSize: 20 }} />;
      case 'event-os':
        return <CelebrationIcon sx={{ fontSize: 20 }} />;
      case 'people-os':
        return <PeopleIcon sx={{ fontSize: 20 }} />;
      case 'super-admin':
        return <AdminPanelSettingsIcon sx={{ fontSize: 20 }} />;
      case 'payments-os':
        return <PaymentsIcon sx={{ fontSize: 20 }} />;
      case 'inventory-os':
        return <InventoryIcon sx={{ fontSize: 20 }} />;
      case 'nami-ai':
        return <AutoAwesomeIcon sx={{ fontSize: 20 }} />;
      case 'public-web':
        return <PublicIcon sx={{ fontSize: 20 }} />;
      default:
        return <AutoAwesomeIcon sx={{ fontSize: 20 }} />;
    }
  };

  const hasAccess = Boolean(app.isAvailable && (app.hasAdminAccess || app.isLicensed));
  const isFeatured = index === 0;
  const licenseLabel = !app.isAvailable
    ? 'Unavailable'
    : app.hasAdminAccess
      ? 'Admin'
      : app.isLicensed
        ? 'Licensed'
        : 'No license';
  const showLock = !hasAccess && Boolean(app.isAvailable);

  const licenseColors = isFeatured
    ? { bgcolor: 'rgba(255,255,255,0.16)', color: '#FFFFFF' }
    : !app.isAvailable
      ? { bgcolor: '#E8ECE9', color: '#5D6A62' }
      : hasAccess
        ? { bgcolor: '#DCF0E3', color: '#0A384D' }
        : { bgcolor: '#FEF3C7', color: '#92400E' };

  const baseBg = isFeatured
    ? '#0A384D'
    : index % 2 === 1
      ? '#EFF3F0'
      : '#FFFFFF';

  const iconBg = isFeatured
    ? 'rgba(255,255,255,0.14)'
    : hasAccess
      ? '#DCF0E3'
      : '#E8ECE9';

  const iconColor = isFeatured
    ? '#FFFFFF'
    : hasAccess
      ? '#0A384D'
      : '#425249';

  return (
    <ButtonBase
      component={motion.button}
      type="button"
      whileTap={{ scale: 0.995 }}
      transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(app)}
      aria-label={`${app.name}: ${licenseLabel}. View license and availability.`}
      className="launchpad-app-tile"
      sx={{
        position: 'relative',
        width: '100%',
        minHeight: { xs: 136, sm: 164 },
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        justifyContent: 'space-between',
        textAlign: 'left',
        p: { xs: 2.25, sm: 3 },
        borderRadius: 0,
        border: 0,
        cursor: 'pointer',
        userSelect: 'none',
        bgcolor: baseBg,
        transition: 'background-color 160ms cubic-bezier(0.16, 1, 0.3, 1)',
        '&:hover': {
          bgcolor: isFeatured ? '#072C3D' : '#0A384D',
          zIndex: 1,
        },
        '&:hover .app-tile-icon': {
          bgcolor: 'rgba(255,255,255,0.16)',
          color: '#FFFFFF',
        },
        '&:hover .app-tile-name, &:hover .app-tile-arrow': {
          color: '#FFFFFF',
        },
        '&:hover .app-tile-arrow': {
          transform: 'translateX(3px)',
        },
        '&:hover .app-tile-caption': {
          color: 'rgba(255,255,255,0.78)',
        },
        '&:hover .app-tile-license': {
          bgcolor: 'rgba(255,255,255,0.16)',
          color: '#FFFFFF',
        },
        '&:hover .app-tile-license .MuiChip-icon': {
          color: '#FFFFFF',
        },
        '&:focus-visible': {
          outline: '2px solid #0A384D',
          outlineOffset: -3,
          zIndex: 2,
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
        <Box
          className="app-tile-icon"
          sx={{
            width: 40,
            height: 40,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '10px',
            bgcolor: iconBg,
            color: iconColor,
            flexShrink: 0,
            transition: 'background-color 160ms ease, color 160ms ease',
          }}
        >
          {renderNavbarIcon()}
        </Box>
        <Chip
          className="app-tile-license"
          icon={showLock ? <Lock size={11} style={{ marginLeft: 8, marginRight: -2 }} /> : undefined}
          label={licenseLabel}
          size="small"
          sx={{
            bgcolor: licenseColors.bgcolor,
            color: licenseColors.color,
            height: 22,
            fontSize: '0.66rem',
            fontWeight: 700,
            letterSpacing: '0.01em',
            border: 0,
            '& .MuiChip-icon': {
              color: licenseColors.color,
            },
            transition: 'background-color 160ms ease, color 160ms ease',
          }}
        />
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 1.5, mt: 3 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            className="app-tile-name"
            component="span"
            sx={{
              display: 'block',
              fontWeight: 750,
              color: isFeatured ? '#FFFFFF' : '#11251D',
              fontSize: { xs: '0.95rem', sm: '1rem' },
              letterSpacing: '-0.015em',
              lineHeight: 1.25,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              transition: 'color 160ms ease',
            }}
          >
            {app.name}
          </Typography>
          <Typography
            className="app-tile-caption"
            variant="caption"
            sx={{
              display: 'block',
              color: isFeatured ? 'rgba(255,255,255,0.78)' : '#5B6D62',
              fontSize: '0.75rem',
              lineHeight: 1.35,
              mt: 0.35,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              transition: 'color 160ms ease',
            }}
          >
            {app.shortName}
          </Typography>
        </Box>
        <Box
          className="app-tile-arrow"
          sx={{
            color: isFeatured ? '#FFFFFF' : '#0A384D',
            flexShrink: 0,
            display: 'flex',
            transition: 'color 160ms ease, transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <ArrowRight size={17} />
        </Box>
      </Box>
    </ButtonBase>
  );
};
