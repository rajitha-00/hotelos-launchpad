import React from 'react';
import { motion } from 'framer-motion';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import { IAppItem } from '../interfaces';
import {
  ExternalLink,
  Star,
  Sparkles,
  Hotel,
  UtensilsCrossed,
  ShieldAlert,
  Globe,
  Wallet,
  Package,
  ArrowUpRight,
  Lock,
} from 'lucide-react';
import { LordIconWrapper } from './icons';

interface AppCardProps {
  app: IAppItem;
  onToggleFavorite: (id: string) => void;
  onInspectApp: (app: IAppItem) => void;
}

export const AppCard: React.FC<AppCardProps> = ({
  app,
  onToggleFavorite,
  onInspectApp,
}) => {
  const renderFallbackIcon = () => {
    switch (app.id) {
      case 'stay-os':
        return <Hotel size={28} color="#FFFFFF" />;
      case 'dine-os':
        return <UtensilsCrossed size={28} color="#FFFFFF" />;
      case 'super-admin':
        return <ShieldAlert size={28} color="#FFFFFF" />;
      case 'payments-os':
        return <Wallet size={28} color="#FFFFFF" />;
      case 'inventory-os':
        return <Package size={28} color="#FFFFFF" />;
      case 'public-web':
        return <Globe size={28} color="#FFFFFF" />;
      default:
        return <Sparkles size={28} color="#FFFFFF" />;
    }
  };

  const getStatusBadge = () => {
    if (app.isLocked) {
      return (
        <Chip
          size="small"
          icon={<Lock size={11} />}
          label={app.monthlyPrice ? `LKR ${app.monthlyPrice.toLocaleString()}/mo` : 'Locked'}
          sx={{
            height: 22,
            fontSize: '0.65rem',
            fontWeight: 700,
            bgcolor: '#FEF3C7',
            color: '#B45309',
            border: '1px solid #FDE68A',
            '& .MuiChip-icon': { color: '#B45309' },
          }}
        />
      );
    }

    switch (app.status) {
      case 'OPERATIONAL':
        return (
          <Chip
            size="small"
            label="Operational"
            sx={{
              height: 22,
              fontSize: '0.65rem',
              fontWeight: 700,
              bgcolor: 'success.light',
              color: 'success.dark',
              border: '1px solid rgba(16, 185, 129, 0.25)',
            }}
          />
        );
      case 'BETA':
        return (
          <Chip
            size="small"
            label="Beta"
            sx={{
              height: 22,
              fontSize: '0.65rem',
              fontWeight: 700,
              bgcolor: '#ECFEFF',
              color: '#0E7490',
              border: '1px solid #A5F3FC',
            }}
          />
        );
      default:
        return (
          <Chip
            size="small"
            label="Ready"
            sx={{
              height: 22,
              fontSize: '0.65rem',
              fontWeight: 700,
              bgcolor: '#F1F5F9',
              color: '#475569',
              border: '1px solid #E2E8F0',
            }}
          />
        );
    }
  };

  return (
    <Paper
      component={motion.div}
      layoutId={`card-container-${app.id}`}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      transition={{
        type: 'spring',
        stiffness: 350,
        damping: 25,
      }}
      onClick={() => onInspectApp(app)}
      elevation={0}
      sx={{
        position: 'relative',
        bgcolor: 'rgba(255, 255, 255, 0.95)',
        backdropFilter: 'blur(12px)',
        borderRadius: 3,
        p: 2,
        border: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        cursor: 'pointer',
        overflow: 'hidden',
        userSelect: 'none',
        transition: 'all 0.2s ease',
        '&:hover': {
          borderColor: '#CBD5E1',
          boxShadow: '0 12px 24px -6px rgba(15, 23, 42, 0.08), 0 4px 8px -2px rgba(15, 23, 42, 0.04)',
        },
      }}
    >
      <Box>
        {/* Top Header: Micro Icon + Favorite + Status */}
        <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5, mb: 1.5 }}>
          <Box
            component={motion.div}
            layoutId={`card-icon-${app.id}`}
            sx={{
              position: 'relative',
              width: 48,
              height: 48,
              borderRadius: 2.5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              flexShrink: 0,
              overflow: 'hidden',
              border: '1px solid rgba(255, 255, 255, 0.4)',
              background: app.iconBg || 'linear-gradient(135deg, #007AFF 0%, #00C6FF 100%)',
              boxShadow: '0 8px 20px rgba(0, 0, 0, 0.12), 0 2px 5px rgba(0, 0, 0, 0.08)',
            }}
          >
            {/* Top Gloss Reflection */}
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

            <LordIconWrapper
              src={app.lordIconSrc}
              trigger={app.lordIconTrigger}
              size={40}
              fallbackIcon={renderFallbackIcon()}
            />
          </Box>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {getStatusBadge()}
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(app.id);
              }}
              sx={{
                p: 0.5,
                borderRadius: 1.5,
                bgcolor: app.isFavorite ? '#FFFBEB' : 'transparent',
                border: '1px solid',
                borderColor: app.isFavorite ? '#FDE68A' : 'transparent',
                color: app.isFavorite ? '#F59E0B' : '#94A3B8',
                '&:hover': {
                  bgcolor: app.isFavorite ? '#FEF3C7' : '#F1F5F9',
                  color: app.isFavorite ? '#D97706' : '#64748B',
                },
              }}
            >
              <Star size={16} fill={app.isFavorite ? 'currentColor' : 'none'} />
            </IconButton>
          </Box>
        </Box>

        {/* Title & Tagline */}
        <Box component={motion.div} layoutId={`title-container-${app.id}`} sx={{ mb: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.9rem' }}>
              {app.name}
            </Typography>
            {app.badgeText && (
              <Chip
                label={app.badgeText}
                size="small"
                sx={{
                  height: 18,
                  fontSize: '0.625rem',
                  fontFamily: 'monospace',
                  fontWeight: 700,
                  bgcolor: '#F1F5F9',
                  color: '#475569',
                }}
              />
            )}
          </Box>
          <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600, display: 'block' }}>
            {app.tagline}
          </Typography>
        </Box>

        {/* Description */}
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
            fontSize: '0.75rem',
            lineHeight: 1.5,
            mb: 1.5,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}
        >
          {app.description}
        </Typography>

        {/* Metric Pill */}
        {app.metrics && (
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              px: 1,
              py: 0.25,
              borderRadius: 1,
              bgcolor: '#F8FAFC',
              border: '1px solid #E2E8F0',
              fontSize: '0.7rem',
              mb: 1.5,
            }}
          >
            <Typography variant="caption" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.7rem' }}>
              {app.metrics.value}
            </Typography>
            <Typography variant="caption" sx={{ color: '#CBD5E1', fontSize: '0.7rem' }}>
              •
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem' }}>
              {app.metrics.label}
            </Typography>
          </Box>
        )}
      </Box>

      {/* Footer Actions */}
      <Box sx={{ pt: 1.5, borderTop: '1px solid #F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
        <Typography
          variant="caption"
          sx={{
            fontWeight: 700,
            color: 'text.secondary',
            fontSize: '0.75rem',
            display: 'flex',
            alignItems: 'center',
            gap: 0.5,
            '&:hover': { color: 'primary.main' },
          }}
        >
          <span>Explore Preview</span>
          <ArrowUpRight size={14} />
        </Typography>

        {app.isLocked ? (
          <Button
            onClick={(e) => {
              e.stopPropagation();
              onInspectApp(app);
            }}
            size="small"
            variant="contained"
            startIcon={<Lock size={12} />}
            sx={{
              py: 0.4,
              px: 1.5,
              bgcolor: '#F59E0B',
              color: '#FFFFFF',
              fontSize: '0.7rem',
              fontWeight: 700,
              borderRadius: 1.5,
              '&:hover': { bgcolor: '#D97706' },
            }}
          >
            Upgrade
          </Button>
        ) : (
          <Button
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            size="small"
            variant="contained"
            endIcon={<ExternalLink size={12} />}
            sx={{
              py: 0.4,
              px: 1.5,
              bgcolor: '#0F172A',
              color: '#FFFFFF',
              fontSize: '0.7rem',
              fontWeight: 700,
              borderRadius: 1.5,
              '&:hover': { bgcolor: 'primary.main' },
            }}
          >
            Launch
          </Button>
        )}
      </Box>
    </Paper>
  );
};
