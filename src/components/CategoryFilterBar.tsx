import React from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import { AppCategory } from '../interfaces';
import { ICategoryFilterItem } from '../functions';

interface CategoryFilterBarProps {
  categories: ICategoryFilterItem[];
  selectedCategory: AppCategory;
  onSelectCategory: (category: AppCategory) => void;
}

export const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: 1,
        overflowX: 'auto',
        pb: 0.5,
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
      }}
    >
      {categories.map((cat) => {
        const isSelected = selectedCategory === cat.id;
        return (
          <ButtonBase
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            sx={{
              px: 1.75,
              py: 0.6,
              borderRadius: 1.5,
              fontSize: '0.75rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              transition: 'all 0.15s ease',
              bgcolor: isSelected ? '#000000' : '#FFFFFF',
              color: isSelected ? '#FFFFFF' : '#1E293B',
              border: '1px solid',
              borderColor: isSelected ? '#000000' : '#E2E8F0',
              boxShadow: isSelected ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
              '&:hover': {
                bgcolor: isSelected ? '#0F172A' : '#F8FAFC',
                borderColor: isSelected ? '#0F172A' : '#CBD5E1',
              },
            }}
          >
            {cat.label}
          </ButtonBase>
        );
      })}
    </Box>
  );
};
