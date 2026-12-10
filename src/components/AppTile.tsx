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
import LockIcon from '@mui/icons-material/Lock';

interface AppTileProps {
  app: IAppItem;
  onSelect: (app: IAppItem) => void;
}

export const AppTile: React.FC<AppTileProps> = ({ app, onSelect }) => {
  const renderNavbarIcon = () => {
    switch (app.id) {
      case 'stay-os':
        return <HotelIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
      case 'dine-os':
        return <RestaurantIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
      case 'event-os':
        return <CelebrationIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
      case 'people-os':
        return <PeopleIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
      case 'super-admin':
        return <AdminPanelSettingsIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
      case 'payments-os':
        return <PaymentsIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
      case 'inventory-os':
        return <InventoryIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
      case 'nami-ai':
        return <AutoAwesomeIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
      case 'public-web':
        return <PublicIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
      default:
        return <AutoAwesomeIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />;
    }
  };

  return (
    <ButtonBase
      component={motion.button}
      type="button"
      layoutId={`card-container-${app.id}`}
      whileHover={{ scale: 1.08, y: -4 }}
      whileTap={{ scale: 0.94 }}
      transition={{
        type: 'spring',
        stiffness: 380,
        damping: 24,
      }}
      onClick={() => onSelect(app)}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        p: 1.5,
        borderRadius: 4,
        cursor: 'pointer',
        userSelect: 'none',
        outline: 'none',
        '&:focus-visible': {
          boxShadow: '0 0 0 3px rgba(0, 122, 255, 0.4)',
        },
      }}
    >
      {/* SQUIRCLE APP ICON (iOS App Launcher Design) */}
      <Box
        component={motion.div}
        layoutId={`card-image-container-${app.id}`}
        sx={{
          position: 'relative',
          width: 72,
          height: 72,
          borderRadius: '22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#FFFFFF',
          flexShrink: 0,
          overflow: 'hidden',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          background: app.iconBg || 'linear-gradient(135deg, #007AFF 0%, #00C6FF 100%)',
          boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12), 0 2px 4px rgba(0, 0, 0, 0.06)',
          transition: 'box-shadow 0.2s ease',
          '&:hover': {
            boxShadow: '0 12px 28px rgba(0, 0, 0, 0.18)',
          },
        }}
      >
        {/* Gloss reflection overlay at top */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '45%',
            pointerEvents: 'none',
            background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 100%)',
          }}
        />

        {/* Center Vector Icon */}
        <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {renderNavbarIcon()}
        </Box>
      </Box>

      {/* APP NAME */}
      <Typography
        component={motion.span}
        layoutId={`title-container-${app.id}`}
        sx={{
          fontWeight: 700,
          color: 'text.primary',
          fontSize: { xs: '0.75rem', sm: '0.8125rem' },
          mt: 1,
          letterSpacing: '-0.01em',
          maxWidth: 96,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
          transition: 'color 0.15s ease',
        }}
      >
        {app.name}
      </Typography>

      {/* BADGE OR LOCK PILL */}
      {app.isLocked ? (
        <Chip
          icon={<LockIcon sx={{ fontSize: '10px !important', color: '#B45309 !important' }} />}
          label={app.monthlyPrice ? `LKR ${app.monthlyPrice.toLocaleString()}` : 'Upgrade'}
          size="small"
          sx={{
            mt: 0.5,
            height: 18,
            fontSize: '0.625rem',
            fontWeight: 700,
            bgcolor: '#FEF3C7',
            color: '#B45309',
            border: '1px solid #FDE68A',
            '& .MuiChip-label': { px: 0.75 },
          }}
        />
      ) : app.badge ? (
        <Chip
          label={app.badge}
          size="small"
          sx={{
            mt: 0.5,
            height: 18,
            fontSize: '0.625rem',
            fontWeight: 800,
            letterSpacing: '0.04em',
            bgcolor: '#000000',
            color: '#FFFFFF',
          }}
        />
      ) : null}
    </ButtonBase>
  );
};
