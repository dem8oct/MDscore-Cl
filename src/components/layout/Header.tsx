import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../contexts/AppContext';
import type { UserRole } from '../../types';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { currentRole, setCurrentRole } = useApp();

  const roles: UserRole[] = [
    'school_admin',
    'reviewer',
    'director',
    'committee',
    'appeals',
    'public',
  ];

  const roleLabels: Record<UserRole, string> = {
    school_admin: t('schoolAdmin'),
    reviewer: t('reviewer'),
    director: t('director'),
    committee: t('committee'),
    appeals: t('appealsCommittee'),
    public: t('public'),
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              MS
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">
                {language === 'ar' ? 'مدارس سكور' : 'Madares Score'}
              </h1>
              <p className="text-xs text-gray-500">
                {language === 'ar' ? 'نظام التقييم الوطني' : 'National Evaluation System'}
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            {/* Role Switcher */}
            <div className="flex items-center gap-2">
              <label className="text-sm text-gray-600">{t('viewAs')}:</label>
              <select
                value={currentRole}
                onChange={(e) => setCurrentRole(e.target.value as UserRole)}
                className="px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {roles.map((role) => (
                  <option key={role} value={role}>
                    {roleLabels[role]}
                  </option>
                ))}
              </select>
            </div>

            {/* Language Toggle */}
            <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setLanguage('en')}
                className={`px-3 py-1.5 text-sm font-medium rounded ${
                  language === 'en'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLanguage('ar')}
                className={`px-3 py-1.5 text-sm font-medium rounded ${
                  language === 'ar'
                    ? 'bg-white text-blue-600 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                AR
              </button>
            </div>

            {/* Run Demo Button */}
            <button
              className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors"
              onClick={() => {
                // TODO: Implement demo flow
                console.log('Run demo');
              }}
            >
              {t('runDemo')}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
