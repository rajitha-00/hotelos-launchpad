import React, { useRef, useEffect } from 'react';
import Box from '@mui/material/Box';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Search, X, Command } from 'lucide-react';

interface SearchBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  searchQuery,
  onSearchChange,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <Box
      sx={{
        position: 'relative',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        bgcolor: '#F1F5F9',
        border: '1px solid #E2E8F0',
        borderRadius: 2.5,
        px: 1.75,
        py: 0.5,
        transition: 'all 0.2s ease',
        '&:hover': {
          bgcolor: '#E2E8F0',
        },
        '&:focus-within': {
          bgcolor: '#FFFFFF',
          borderColor: 'primary.main',
          boxShadow: '0 0 0 2px rgba(0, 122, 255, 0.15)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', color: '#94A3B8', mr: 1.25 }}>
        <Search size={18} />
      </Box>
      <InputBase
        inputRef={inputRef}
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search applications..."
        fullWidth
        sx={{
          fontSize: '0.875rem',
          fontWeight: 500,
          color: 'text.primary',
          '& input::placeholder': {
            color: '#94A3B8',
            opacity: 1,
          },
        }}
      />
      <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
        {searchQuery ? (
          <IconButton
            size="small"
            onClick={() => onSearchChange('')}
            sx={{ color: '#94A3B8', '&:hover': { color: '#475569' } }}
          >
            <X size={16} />
          </IconButton>
        ) : (
          <Box
            sx={{
              display: { xs: 'none', sm: 'flex' },
              alignItems: 'center',
              gap: 0.5,
              px: 0.75,
              py: 0.25,
              borderRadius: 1,
              bgcolor: '#FFFFFF',
              border: '1px solid #E2E8F0',
              color: '#94A3B8',
              fontSize: '0.65rem',
              fontWeight: 700,
            }}
          >
            <Command size={10} />
            <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 700, lineHeight: 1 }}>
              K
            </Typography>
          </Box>
        )}
      </Box>
    </Box>
  );
};
