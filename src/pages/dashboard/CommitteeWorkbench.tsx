import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../contexts/AppContext';
import type { Column } from '../../components/common/DataTable';
import { DataTable } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import type { Indicator } from '../../types';

export const CommitteeWorkbench: React.FC = () => {
  const { t, language } = useLanguage();
  const { indicators, domainWeights } = useApp();
  const [activeTab, setActiveTab] = useState<'indicators' | 'weights' | 'approvals'>('indicators');

  const columns: Column<Indicator>[] = [
    { key: 'code', header: t('indicator'), sortable: true },
    {
      key: 'domain',
      header: t('domain'),
      render: (item) => t(item.domain as any),
      sortable: true,
    },
    {
      key: 'subCategory',
      header: t('subCategory'),
      render: (item) => (language === 'ar' ? item.subCategoryAr : item.subCategory),
    },
    {
      key: 'name',
      header: t('name'),
      render: (item) => (language === 'ar' ? item.nameAr : item.name),
    },
    {
      key: 'weight',
      header: t('weight'),
      render: (item) => <span className="font-semibold">{item.weight}</span>,
      sortable: true,
    },
    {
      key: 'type',
      header: t('type'),
      render: (item) => (
        <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100">
          {item.type}
        </span>
      ),
    },
    {
      key: 'active',
      header: t('status'),
      render: (item) => <StatusBadge status={item.active ? 'active' : 'disabled'} />,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{t('committeeWorkbench')}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {language === 'ar'
            ? 'إدارة المؤشرات والأوزان والاعتمادات'
            : 'Manage indicators, weights, and approvals'}
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="flex space-s-8">
          {(['indicators', 'weights', 'approvals'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              {t(tab as any)}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'indicators' && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            {t('indicators')} ({indicators.length})
          </h2>
          <DataTable
            columns={columns}
            data={indicators}
            keyExtractor={(item) => item.code}
            pageSize={25}
          />
        </div>
      )}

      {activeTab === 'weights' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">{t('weights')}</h2>
          <div className="space-y-4 max-w-md">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('compliance')} (%)
              </label>
              <input
                type="number"
                value={domainWeights.compliance}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('excellence')} (%)
              </label>
              <input
                type="number"
                value={domainWeights.excellence}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {t('satisfaction')} (%)
              </label>
              <input
                type="number"
                value={domainWeights.satisfaction}
                readOnly
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50"
              />
            </div>
            <p className="text-sm text-gray-500 italic">
              {language === 'ar'
                ? 'الأوزان الحالية للعرض التوضيحي فقط'
                : 'Current weights for demo purposes only'}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'approvals' && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <p className="text-gray-500">
            {language === 'ar' ? 'لا توجد اعتمادات معلقة' : 'No pending approvals'}
          </p>
        </div>
      )}
    </div>
  );
};
