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
import { ArrowRight } from 'lucide-react';

interface AppTileProps {
  app: IAppItem;
  onSelect: (app: IAppItem) => void;
}

export const AppTile: React.FC<AppTileProps> = ({ app, onSelect }) => {
  const renderNavbarIcon = () => {
    switch (app.id) {
      case 'stay-os':
        return <HotelIcon sx={{ fontSize: 19 }} />;
      case 'dine-os':
        return <RestaurantIcon sx={{ fontSize: 19 }} />;
      case 'event-os':
        return <CelebrationIcon sx={{ fontSize: 19 }} />;
      case 'people-os':
        return <PeopleIcon sx={{ fontSize: 19 }} />;
      case 'super-admin':
        return <AdminPanelSettingsIcon sx={{ fontSize: 19 }} />;
      case 'payments-os':
        return <PaymentsIcon sx={{ fontSize: 19 }} />;
      case 'inventory-os':
        return <InventoryIcon sx={{ fontSize: 19 }} />;
      case 'nami-ai':
        return <AutoAwesomeIcon sx={{ fontSize: 19 }} />;
      case 'public-web':
        return <PublicIcon sx={{ fontSize: 19 }} />;
      default:
        return <AutoAwesomeIcon sx={{ fontSize: 19 }} />;
    }
  };

  const licenseLabel = !app.isAvailable
    ? 'Unavailable'
    : app.hasAdminAccess
      ? 'Admin access'
      : app.isLicensed
        ? 'Licensed'
        : 'No license';
  const licenseColors = !app.isAvailable
    ? { bgcolor: '#E8ECE9', color: '#5D6A62' }
    : app.hasAdminAccess || app.isLicensed
      ? { bgcolor: '#DDEFE4', color: '#0A384D' }
      : { bgcolor: '#F6EED8', color: '#765D16' };

  return (
    <ButtonBase
      component={motion.button}
      type="button"
      layoutId={`card-container-${app.id}`}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.99 }}
      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      onClick={() => onSelect(app)}
      aria-label={`${app.name}: ${licenseLabel}. View license and availability.`}
      className="launchpad-app-tile"
      sx={{
        width: '100%',
        minHeight: 116,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch',
        justifyContent: 'space-between',
        textAlign: 'left',
        p: { xs: 1.5, sm: 1.75 },
        borderRadius: 2.5,
        cursor: 'pointer',
        userSelect: 'none',
        bgcolor: '#FFFFFF',
        border: '1px solid #DCE7DF',
        transition: 'background-color 180ms ease, border-color 180ms ease, box-shadow 180ms ease',
        '&:nth-of-type(even)': { bgcolor: '#F0F6F1' },
        '&:hover': {
          bgcolor: '#0A384D',
          borderColor: '#0A384D',
          boxShadow: '0 8px 20px rgba(10, 56, 77, 0.16)',
        },
        '&:hover .app-tile-icon': {
          bgcolor: 'rgba(255,255,255,0.16)',
          color: '#FFFFFF',
        },
        '&:hover .app-tile-name, &:hover .app-tile-arrow': { color: '#FFFFFF' },
        '&:hover .app-tile-caption': { color: 'rgba(255,255,255,0.76)' },
        '&:hover .app-tile-license': {
          bgcolor: 'rgba(255,255,255,0.16)',
          color: '#FFFFFF',
          borderColor: 'rgba(255,255,255,0.18)',
        },
        '&:focus-visible': {
          outline: '3px solid rgba(10, 56, 77, 0.3)',
          outlineOffset: 2,
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1 }}>
        <Box
          className="app-tile-icon"
          sx={{
            width: 32,
            height: 32,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 1.5,
            bgcolor: '#DDEFE4',
            color: '#0A384D',
            flexShrink: 0,
            transition: 'background-color 180ms ease, color 180ms ease',
          }}
        >
          {renderNavbarIcon()}
        </Box>
        <Chip
          className="app-tile-license"
          label={licenseLabel}
          size="small"
          sx={{
            ...licenseColors,
            height: 20,
            fontSize: '0.62rem',
            fontWeight: 700,
            border: '1px solid transparent',
            transition: 'background-color 180ms ease, color 180ms ease',
          }}
        />
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 1, mt: 1.5 }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            className="app-tile-name"
            component={motion.span}
            layoutId={`title-container-${app.id}`}
            sx={{
              display: 'block',
              fontWeight: 700,
              color: '#162B23',
              fontSize: '0.82rem',
              letterSpacing: '-0.01em',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              transition: 'color 180ms ease',
            }}
          >
            {app.name}
          </Typography>
          <Typography
            className="app-tile-caption"
            variant="caption"
            sx={{
              display: 'block',
              color: '#64756A',
              fontSize: '0.68rem',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              transition: 'color 180ms ease',
            }}
          >
            {app.shortName}
          </Typography>
        </Box>
        <Box className="app-tile-arrow" sx={{ color: '#0A384D', flexShrink: 0, display: 'flex', transition: 'color 180ms ease' }}>
          <ArrowRight size={16} />
        </Box>
      </Box>
    </ButtonBase>
  );
};
