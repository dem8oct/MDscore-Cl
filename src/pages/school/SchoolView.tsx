import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../contexts/AppContext';
import { GradeChip } from '../../components/common/GradeChip';
import { Button } from '../../components/common/Button';

export const SchoolView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { t, language } = useLanguage();
  const { schools, evaluations } = useApp();
  const navigate = useNavigate();

  const school = schools.find((s) => s.id === id);
  const schoolEval = evaluations.find((e) => e.schoolId === id && e.status !== 'published');

  if (!school) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">{t('noResults')}</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            {language === 'ar' ? school.nameAr : school.name}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {language === 'ar' ? school.regionAr : school.region} •{' '}
            {language === 'ar' ? school.cityAr : school.city}
          </p>
        </div>
        {schoolEval && (
          <Button onClick={() => navigate(`/evaluation/${schoolEval.reqId}`)}>
            {t('openCurrentEvaluation')}
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Overall Score */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">{t('overall')}</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-gray-900">{school.score.overall}</span>
            <GradeChip grade={school.score.grade} size="md" />
          </div>
        </div>

        {/* Compliance */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">{t('compliance')}</h3>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-blue-600">
              {school.score.domains.compliance}
            </span>
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full"
                style={{ width: `${school.score.domains.compliance}%` }}
              />
            </div>
          </div>
        </div>

        {/* Excellence */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-sm font-medium text-gray-500 mb-2">{t('excellence')}</h3>
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-purple-600">
              {school.score.domains.excellence}
            </span>
            <div className="flex-1 bg-gray-200 rounded-full h-2">
              <div
                className="bg-purple-600 h-2 rounded-full"
                style={{ width: `${school.score.domains.excellence}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-sm font-medium text-gray-500 mb-2">{t('satisfaction')}</h3>
        <div className="flex items-center gap-4">
          <span className="text-3xl font-bold text-green-600">
            {school.score.domains.satisfaction}
          </span>
          <div className="flex-1 bg-gray-200 rounded-full h-2">
            <div
              className="bg-green-600 h-2 rounded-full"
              style={{ width: `${school.score.domains.satisfaction}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
