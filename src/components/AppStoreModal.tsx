import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Chip from '@mui/material/Chip';
import Paper from '@mui/material/Paper';
import { IAppItem } from '../interfaces';
import {
  X,
  ExternalLink,
  Sparkles,
  Layers,
  Users,
  BookOpen,
  Hotel,
  UtensilsCrossed,
  ShieldAlert,
  Globe,
  Wallet,
  Package,
  Lock,
} from 'lucide-react';
import { LordIconWrapper } from './icons';

interface AppStoreModalProps {
  app: IAppItem | null;
  onClose: () => void;
}

export const AppStoreModal: React.FC<AppStoreModalProps> = ({
  app,
  onClose,
}) => {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!app) return null;

  const renderFallbackIcon = () => {
    switch (app.id) {
      case 'stay-os':
        return <Hotel size={32} color="#FFFFFF" />;
      case 'dine-os':
        return <UtensilsCrossed size={32} color="#FFFFFF" />;
      case 'super-admin':
        return <ShieldAlert size={32} color="#FFFFFF" />;
      case 'payments-os':
        return <Wallet size={32} color="#FFFFFF" />;
      case 'inventory-os':
        return <Package size={32} color="#FFFFFF" />;
      case 'public-web':
        return <Globe size={32} color="#FFFFFF" />;
      default:
        return <Sparkles size={32} color="#FFFFFF" />;
    }
  };

  return (
    <AnimatePresence>
      <Box
        sx={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 1.5, sm: 3 },
          overflowY: 'auto',
        }}
      >
        {/* Dark Backdrop Overlay */}
        <Box
          component={motion.div}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          sx={{
            position: 'fixed',
            inset: 0,
            bgcolor: 'rgba(15, 23, 42, 0.65)',
            backdropFilter: 'blur(8px)',
            cursor: 'pointer',
          }}
        />

        {/* Morphing App Store Modal Container */}
        <Box
          component={motion.div}
          layoutId={`card-container-${app.id}`}
          transition={{
            type: 'spring',
            stiffness: 350,
            damping: 30,
            mass: 0.8,
          }}
          sx={{
            position: 'relative',
            width: '100%',
            maxWidth: 680,
            bgcolor: '#FFFFFF',
            borderRadius: { xs: 4, sm: 6 },
            overflow: 'hidden',
            boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.25)',
            border: '1px solid #E2E8F0',
            zIndex: 10,
            my: 'auto',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top Hero Banner */}
          <Box
            component={motion.div}
            layoutId={`card-image-container-${app.id}`}
            sx={{
              position: 'relative',
              height: { xs: 220, sm: 260 },
              flexShrink: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden',
              userSelect: 'none',
              background: 'linear-gradient(135deg, #0A384D 0%, #23845D 100%)',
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
                height: '50%',
                pointerEvents: 'none',
                background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0) 100%)',
              }}
            />

            {/* Central Icon Preview */}
            <Box sx={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Box
                sx={{
                  width: 96,
                  height: 96,
                  borderRadius: '26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFFFF',
                  bgcolor: 'rgba(255, 255, 255, 0.15)',
                  backdropFilter: 'blur(12px)',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.3)',
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <LordIconWrapper
                  src={app.lordIconSrc}
                  trigger={app.lordIconTrigger}
                  size={64}
                  fallbackIcon={renderFallbackIcon()}
                />
              </Box>
            </Box>

            {/* Top Left Category Tag & Title Header */}
            <Box
              component={motion.div}
              layoutId={`title-container-${app.id}`}
              sx={{
                position: 'absolute',
                bottom: { xs: 16, sm: 24 },
                left: { xs: 20, sm: 24 },
                color: '#FFFFFF',
                zIndex: 10,
              }}
            >
              <Chip
                label={app.category}
                size="small"
                sx={{
                  fontWeight: 800,
                  fontSize: '0.7rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  bgcolor: 'rgba(0, 0, 0, 0.25)',
                  color: '#FFFFFF',
                  backdropFilter: 'blur(8px)',
                  border: '1px solid rgba(255, 255, 255, 0.25)',
                  mb: 0.5,
                }}
              />
              <Typography variant="h5" sx={{ fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em', textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                {app.name}
              </Typography>
            </Box>

            {/* Top Right Close Button */}
            <IconButton
              onClick={onClose}
              aria-label="Close"
              sx={{
                position: 'absolute',
                top: 16,
                right: 16,
                zIndex: 20,
                width: 36,
                height: 36,
                borderRadius: '50%',
                bgcolor: 'rgba(0, 0, 0, 0.4)',
                color: '#FFFFFF',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                '&:hover': {
                  bgcolor: 'rgba(0, 0, 0, 0.7)',
                },
              }}
            >
              <X size={18} />
            </IconButton>
          </Box>

          {/* Scrollable Detailed App Content Area */}
          <Box
            component={motion.div}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ delay: 0.12, duration: 0.22 }}
            sx={{
              flex: 1,
              overflowY: 'auto',
              p: { xs: 3, sm: 4 },
              display: 'flex',
              flexDirection: 'column',
              gap: 3,
            }}
          >
            {/* Tagline & Quick Metadata Badges */}
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, pb: 2, borderBottom: '1px solid #F1F5F9' }}>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'primary.main', fontSize: '0.875rem' }}>
                  {app.tagline}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, mt: 0.75 }}>
                  <Chip
                    label={app.isAvailable ? 'Available' : 'Unavailable'}
                    size="small"
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.7rem',
                      bgcolor: app.isAvailable ? 'success.light' : '#FEF2F2',
                      color: app.isAvailable ? 'success.dark' : '#B91C1C',
                      border: app.isAvailable ? '1px solid rgba(16, 185, 129, 0.2)' : '1px solid #FECACA',
                    }}
                  />
                  <Chip
                    label={
                      app.hasAdminAccess
                        ? 'Administrator access'
                        : app.isLicensed
                          ? 'Active license'
                          : 'No active license'
                    }
                    size="small"
                    sx={{
                      fontWeight: 700,
                      fontSize: '0.7rem',
                      bgcolor: app.isLicensed || app.hasAdminAccess ? '#E8F1EB' : '#FFF7ED',
                      color: app.isLicensed || app.hasAdminAccess ? '#0A384D' : '#C2410C',
                      border: app.isLicensed || app.hasAdminAccess ? '1px solid #CFE0D4' : '1px solid #FED7AA',
                    }}
                  />
                </Box>
              </Box>

              {app.metrics && (
                <Paper elevation={0} sx={{ bgcolor: '#F8FAFC', border: '1px solid #E2E8F0', px: 2, py: 1, borderRadius: 2.5, textAlign: 'right' }}>
                  <Typography variant="caption" sx={{ color: 'text.secondary', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.65rem', display: 'block' }}>
                    {app.metrics.label}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ fontWeight: 800, color: 'text.primary' }}>
                    {app.metrics.value}
                  </Typography>
                </Paper>
              )}
            </Box>

            {/* About Application */}
            <Box>
              <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'text.secondary', mb: 1, display: 'block' }}>
                Overview & Capabilities
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.primary', lineHeight: 1.6, fontWeight: 500 }}>
                {app.description}
              </Typography>
            </Box>

            {/* Key Features List */}
            {app.features && app.features.length > 0 && (
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'text.secondary', mb: 1.5, display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Layers size={14} />
                  <span>Key Features & Capabilities</span>
                </Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
                  {app.features.map((feat, idx) => (
                    <Box
                      key={idx}
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1,
                        fontSize: '0.75rem',
                        fontWeight: 600,
                        color: 'text.primary',
                        bgcolor: '#F8FAFC',
                        px: 1.5,
                        py: 1,
                        borderRadius: 2,
                        border: '1px solid #E2E8F0',
                      }}
                    >
                      <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'primary.main', flexShrink: 0 }} />
                      <span>{feat}</span>
                    </Box>
                  ))}
                </Box>
              </Box>
            )}

            {/* Authorized Roles */}
            {app.roles && app.roles.length > 0 && (
              <Box>
                <Typography variant="caption" sx={{ fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'text.secondary', mb: 1, display: 'flex', alignItems: 'center', gap: 0.75 }}>
                  <Users size={14} />
                  <span>Authorized User Roles</span>
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                  {app.roles.map((role, idx) => (
                    <Chip
                      key={idx}
                      label={role}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        fontSize: '0.75rem',
                        bgcolor: '#F1F5F9',
                        color: '#334155',
                        border: '1px solid #E2E8F0',
                      }}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </Box>

          {/* Sticky Bottom Actions Bar */}
          <Box
            sx={{
              p: { xs: 2, sm: 2.5 },
              bgcolor: 'rgba(248, 250, 252, 0.9)',
              backdropFilter: 'blur(8px)',
              borderTop: '1px solid #E2E8F0',
              display: 'flex',
              flexDirection: { xs: 'column', sm: 'row' },
              alignItems: 'center',
              gap: 1.5,
            }}
          >
            {app.isLocked ? (
              <Button
                variant="contained"
                fullWidth
                startIcon={<Lock size={16} />}
                href={app.isAvailable ? 'mailto:support@namios.app?subject=Request%20App%20License' : undefined}
                disabled={!app.isAvailable}
                sx={{
                  py: 1.4,
                  bgcolor: app.isAvailable ? '#0A384D' : '#94A3B8',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  borderRadius: 2.5,
                  '&:hover': { bgcolor: app.isAvailable ? 'primary.main' : '#94A3B8' },
                }}
              >
                {app.isAvailable ? 'Request License' : 'Currently Unavailable'}
              </Button>
            ) : (
              <Button
                href={app.url}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                fullWidth
                endIcon={<ExternalLink size={16} />}
                sx={{
                  py: 1.4,
                  bgcolor: '#0F172A',
                  color: '#FFFFFF',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  borderRadius: 2.5,
                  '&:hover': { bgcolor: 'primary.main' },
                }}
              >
                Open Application
              </Button>
            )}

            {app.docUrl && (
              <Button
                href={app.docUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                sx={{
                  py: 1.4,
                  px: 3,
                  width: { xs: '100%', sm: 'auto' },
                  bgcolor: '#FFFFFF',
                  borderColor: '#E2E8F0',
                  color: 'text.primary',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  borderRadius: 2.5,
                  '&:hover': { bgcolor: '#F8FAFC', borderColor: '#CBD5E1' },
                }}
                startIcon={<BookOpen size={16} color="#64748B" />}
              >
                Documentation
              </Button>
            )}
          </Box>
        </Box>
      </Box>
    </AnimatePresence>
  );
};
