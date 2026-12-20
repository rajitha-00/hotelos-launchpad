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
        bgcolor: '#F4F7F5',
        border: '1px solid #E3EAE5',
        borderRadius: '10px',
        px: 1.75,
        minHeight: 42,
        transition: 'background-color 160ms ease, border-color 160ms ease, box-shadow 160ms ease',
        '&:hover': {
          borderColor: '#B9CFC0',
        },
        '&:focus-within': {
          bgcolor: '#FFFFFF',
          borderColor: 'primary.main',
          boxShadow: '0 0 0 3px rgba(10, 56, 77, 0.12)',
        },
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', color: '#6A8174', mr: 1.25 }}>
        <Search size={17} />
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
            color: '#718278',
            opacity: 1,
          },
        }}
      />
      <Box sx={{ display: 'flex', alignItems: 'center', ml: 1 }}>
        {searchQuery ? (
          <IconButton
            size="small"
            onClick={() => onSearchChange('')}
            sx={{ color: '#718278', '&:hover': { color: '#0A384D' } }}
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
              border: '1px solid #DCE7DF',
              color: '#718278',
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
