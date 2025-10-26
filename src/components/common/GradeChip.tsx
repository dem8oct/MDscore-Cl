import React from 'react';
import type { GradeBand } from '../../types';
import { getGradeColor } from '../../utils/scoring';
import { useLanguage } from '../../contexts/LanguageContext';

interface GradeChipProps {
  grade: GradeBand;
  size?: 'sm' | 'md' | 'lg';
}

export const GradeChip: React.FC<GradeChipProps> = ({ grade, size = 'md' }) => {
  const { t } = useLanguage();

  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-bold border ${getGradeColor(
        grade
      )} ${sizeClasses[size]}`}
    >
      {t(grade as any)}
    </span>
  );
};
