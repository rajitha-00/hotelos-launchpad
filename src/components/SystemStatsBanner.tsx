import React from 'react';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import { ISystemMetrics } from '../interfaces';
import { LayoutGrid, Activity, Wifi, BedDouble, Users, Utensils } from 'lucide-react';

interface SystemStatsBannerProps {
  metrics: ISystemMetrics;
}

export const SystemStatsBanner: React.FC<SystemStatsBannerProps> = ({
  metrics,
}) => {
  const statItems = [
    {
      label: 'Applications',
      value: `${metrics.activeAppsCount} Active`,
      icon: <LayoutGrid size={18} />,
      iconColor: '#007AFF',
      bgColor: '#EFF6FF',
    },
    {
      label: 'API Health',
      value: `${metrics.apiLatencyMs} ms`,
      icon: <Activity size={18} />,
      iconColor: '#10B981',
      bgColor: '#ECFDF5',
    },
    {
      label: 'Server Uptime',
      value: metrics.systemUptime,
      icon: <Wifi size={18} />,
      iconColor: '#6366F1',
      bgColor: '#EEF2FF',
    },
    {
      label: 'Rooms Tracked',
      value: metrics.totalRoomsManaged,
      icon: <BedDouble size={18} />,
      iconColor: '#F59E0B',
      bgColor: '#FFFBEB',
    },
    {
      label: 'Staff Active',
      value: `${metrics.activeStaffCount} Online`,
      icon: <Users size={18} />,
      iconColor: '#A855F7',
      bgColor: '#FAF5FF',
    },
    {
      label: 'F&B Orders',
      value: `${metrics.activeOrdersCount} Pending`,
      icon: <Utensils size={18} />,
      iconColor: '#F43F5E',
      bgColor: '#FFF1F2',
    },
  ];

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: {
          xs: 'repeat(2, 1fr)',
          sm: 'repeat(3, 1fr)',
          lg: 'repeat(6, 1fr)',
        },
        gap: 1.5,
        my: 2,
      }}
    >
      {statItems.map((item, idx) => (
        <Paper
          key={idx}
          elevation={0}
          sx={{
            p: 1.75,
            borderRadius: 3,
            bgcolor: '#FFFFFF',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
          }}
        >
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              bgcolor: item.bgColor,
              color: item.iconColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {item.icon}
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="caption" sx={{ color: 'text.secondary', fontSize: '0.7rem', fontWeight: 500, display: 'block' }}>
              {item.label}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 800, color: 'text.primary', fontSize: '0.85rem' }} noWrap>
              {item.value}
            </Typography>
          </Box>
        </Paper>
      ))}
    </Box>
  );
};
