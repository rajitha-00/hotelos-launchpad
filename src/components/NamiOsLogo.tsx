import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { SxProps, Theme } from '@mui/material/styles';

interface NamiOsLogoProps {
  size?: 'icon' | 'compact' | 'full';
  variant?: 'master' | 'stay' | 'dine' | 'control';
  className?: string;
  sx?: SxProps<Theme>;
  showText?: boolean;
  onClick?: () => void;
}

export const NamiOsLogo: React.FC<NamiOsLogoProps> = ({
  size = 'compact',
  variant = 'master',
  className = '',
  sx,
  showText = true,
  onClick,
}) => {
  const getDimension = () => {
    switch (size) {
      case 'icon':
        return 28;
      case 'compact':
        return 34;
      case 'full':
        return 44;
      default:
        return 34;
    }
  };

  const dim = getDimension();

  const getVariantSubtext = () => {
    switch (variant) {
      case 'stay':
        return 'Stay OS';
      case 'dine':
        return 'Dine OS';
      case 'control':
        return 'Control OS';
      default:
        return 'Ecosystem Hub';
    }
  };

  return (
    <Box
      onClick={onClick}
      className={className}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.25,
        cursor: onClick ? 'pointer' : 'default',
        userSelect: 'none',
        ...sx,
      }}
    >
      {/* Official NamiOS Mark */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: 0.5,
          borderRadius: 2.5,
          bgcolor: '#FFFFFF',
          border: '1px solid #E2E8F0',
          boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
          width: dim + 8,
          height: dim + 8,
          transition: 'all 0.2s ease',
          '&:hover': {
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          },
        }}
      >
        <img
          src="/nami-mark.svg"
          alt="NamiOS Mark"
          style={{ width: '100%', height: '100%', objectFit: 'contain' }}
        />
      </Box>

      {/* Brand Typography */}
      {showText && (
        <Box sx={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, lineHeight: 1 }}>
            <Typography
              component="span"
              sx={{
                fontWeight: 800,
                color: '#0F172A',
                fontSize: size === 'full' ? '1.25rem' : '1.1rem',
                letterSpacing: '-0.025em',
              }}
            >
              NamiOS
            </Typography>
            <Box
              component="span"
              sx={{
                fontSize: '0.65rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                px: 0.75,
                py: 0.25,
                borderRadius: 1,
                bgcolor: '#0A384D',
                color: '#FFFFFF',
                letterSpacing: '0.08em',
                fontFamily: 'monospace',
              }}
            >
              Launchpad
            </Box>
          </Box>
          <Typography
            variant="caption"
            sx={{
              fontWeight: 600,
              color: '#64748B',
              fontSize: '0.7rem',
              mt: 0.25,
              letterSpacing: '0.01em',
            }}
          >
            {getVariantSubtext()}
          </Typography>
        </Box>
      )}
    </Box>
  );
};
