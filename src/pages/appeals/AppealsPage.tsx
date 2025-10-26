import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../contexts/AppContext';
import type { Column } from '../../components/common/DataTable';
import { DataTable } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SlaPill } from '../../components/common/SlaPill';

export const AppealsPage: React.FC = () => {
  const { t, language } = useLanguage();
  const { appeals, schools } = useApp();

  const appealData = appeals.map((appeal) => {
    const school = schools.find((s) => s.id === appeal.schoolId);
    return {
      ...appeal,
      schoolName: school ? (language === 'ar' ? school.nameAr : school.name) : 'Unknown',
    };
  });

  const columns: Column<typeof appealData[0]>[] = [
    { key: 'appealId', header: t('requestId'), sortable: true },
    { key: 'schoolName', header: t('school') },
    {
      key: 'reason',
      header: t('reason'),
      render: (item) => {
        const reasons: Record<string, string> = {
          score_dispute: t('scoreDispute'),
          additional_evidence: t('additionalEvidence'),
          procedural_error: t('proceduralError'),
        };
        return (
          <span className="px-2 py-1 bg-gray-100 rounded text-xs">
            {reasons[item.reason] || item.reason}
          </span>
        );
      },
    },
    {
      key: 'status',
      header: t('status'),
      render: (item) => <StatusBadge status={item.status} />,
    },
    {
      key: 'slaDue',
      header: t('slaDue'),
      render: (item) => <SlaPill slaDue={item.slaDue} />,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{t('appeals')}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {language === 'ar' ? 'إدارة التظلمات والاعتراضات' : 'Manage appeals and disputes'}
        </p>
      </div>

      <DataTable
        columns={columns}
        data={appealData}
        keyExtractor={(item) => item.appealId}
        pageSize={15}
      />
    </div>
  );
};
