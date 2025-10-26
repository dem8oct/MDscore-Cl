import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../contexts/AppContext';
import { GradeChip } from '../../components/common/GradeChip';
import type { School } from '../../types';

export const PublicPortal: React.FC = () => {
  const { t, language } = useLanguage();
  const { schools } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSchool, setSelectedSchool] = useState<School | null>(null);

  const publishedSchools = schools.filter((s) => s.status === 'published');

  const filteredSchools = useMemo(() => {
    return publishedSchools.filter((school) => {
      const name = language === 'ar' ? school.nameAr : school.name;
      return name.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [publishedSchools, searchTerm, language]);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">{t('publicPortal')}</h1>
        <p className="mt-2 text-lg text-gray-600">
          {language === 'ar'
            ? 'ابحث عن بطاقات أداء المدارس'
            : 'Search for school scorecards'}
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t('search')}
          className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSchools.map((school) => (
          <div
            key={school.id}
            className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => setSelectedSchool(school)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="font-bold text-lg text-gray-900 mb-1">
                  {language === 'ar' ? school.nameAr : school.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {language === 'ar' ? school.regionAr : school.region}
                </p>
              </div>
              <GradeChip grade={school.score.grade} />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{t('compliance')}</span>
                <span className="font-semibold">{school.score.domains.compliance}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{t('excellence')}</span>
                <span className="font-semibold">{school.score.domains.excellence}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">{t('satisfaction')}</span>
                <span className="font-semibold">{school.score.domains.satisfaction}</span>
              </div>
            </div>

            <button className="mt-4 w-full px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
              {t('viewScorecard')}
            </button>
          </div>
        ))}
      </div>

      {filteredSchools.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500">{t('noResults')}</p>
        </div>
      )}

      {/* Scorecard Modal */}
      {selectedSchool && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedSchool(null)}
        >
          <div
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  {language === 'ar' ? selectedSchool.nameAr : selectedSchool.name}
                </h2>
                <p className="text-gray-600">
                  {language === 'ar' ? selectedSchool.regionAr : selectedSchool.region}
                </p>
              </div>
              <button
                onClick={() => setSelectedSchool(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              <div className="text-center py-8 bg-gray-50 rounded-lg">
                <div className="text-5xl font-bold text-gray-900 mb-2">
                  {selectedSchool.score.overall}
                </div>
                <GradeChip grade={selectedSchool.score.grade} size="lg" />
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-3">{t('breakdown')}</h3>
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{t('compliance')}</span>
                      <span className="font-semibold">
                        {selectedSchool.score.domains.compliance}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-blue-600 h-2 rounded-full"
                        style={{ width: `${selectedSchool.score.domains.compliance}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{t('excellence')}</span>
                      <span className="font-semibold">
                        {selectedSchool.score.domains.excellence}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-purple-600 h-2 rounded-full"
                        style={{ width: `${selectedSchool.score.domains.excellence}%` }}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>{t('satisfaction')}</span>
                      <span className="font-semibold">
                        {selectedSchool.score.domains.satisfaction}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-600 h-2 rounded-full"
                        style={{ width: `${selectedSchool.score.domains.satisfaction}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
