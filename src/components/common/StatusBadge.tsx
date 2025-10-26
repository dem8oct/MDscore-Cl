import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { getStatusColor } from '../../utils/scoring';

interface StatusBadgeProps {
  status: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const { t } = useLanguage();

  const statusMap: Record<string, string> = {
    draft: 'draft',
    submitted: 'submitted',
    under_review: 'underReview',
    returned: 'returned',
    approved: 'approved',
    published: 'published',
    active: 'active',
    pending: 'pending',
    disabled: 'disabled',
  };

  const label = statusMap[status] ? t(statusMap[status] as any) : status;

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getStatusColor(
        status
      )}`}
    >
      {label}
    </span>
  );
};
