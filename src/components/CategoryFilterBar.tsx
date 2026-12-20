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
        gap: 0.75,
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
              display: 'inline-flex',
              alignItems: 'center',
              gap: 0.75,
              px: 1.5,
              py: 0.5,
              minHeight: 32,
              borderRadius: 999,
              fontSize: '0.75rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              transition: 'background-color 150ms ease, border-color 150ms ease, color 150ms ease',
              bgcolor: isSelected ? '#0A384D' : '#FFFFFF',
              color: isSelected ? '#FFFFFF' : '#1E293B',
              border: '1px solid',
              borderColor: isSelected ? '#0A384D' : '#DCE7DF',
              boxShadow: isSelected ? '0 1px 3px rgba(10,56,77,0.16)' : 'none',
              '&:hover': {
                bgcolor: isSelected ? '#062B3A' : '#F0F6F1',
                borderColor: isSelected ? '#062B3A' : '#B9CFC0',
              },
            }}
          >
            <span>{cat.label}</span>
            <Box
              component="span"
              sx={{
                fontSize: '0.65rem',
                fontWeight: 700,
                px: 0.6,
                py: 0.1,
                borderRadius: 999,
                lineHeight: 1.4,
                bgcolor: isSelected ? 'rgba(255,255,255,0.18)' : '#EEF4F0',
                color: isSelected ? '#FFFFFF' : '#4D6155',
              }}
            >
              {cat.count}
            </Box>
          </ButtonBase>
        );
      })}
    </Box>
  );
};
