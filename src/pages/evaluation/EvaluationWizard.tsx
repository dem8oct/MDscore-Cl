import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../contexts/AppContext';
import { Button } from '../../components/common/Button';

const steps = [
  'overviewChecklist',
  'complianceDomain',
  'excellenceDomain',
  'satisfactionDomain',
  'attachEvidence',
  'reviewSubmit',
];

export const EvaluationWizard: React.FC = () => {
  const { reqId } = useParams<{ reqId: string }>();
  const { t, language } = useLanguage();
  const { evaluations, schools, updateEvaluation, showToast } = useApp();
  const navigate = useNavigate();

  const evaluation = evaluations.find((e) => e.reqId === reqId);
  const school = evaluation ? schools.find((s) => s.id === evaluation.schoolId) : null;

  const [currentStep, setCurrentStep] = useState(evaluation?.currentStep || 0);

  if (!evaluation || !school) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">{t('noResults')}</p>
      </div>
    );
  }

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      updateEvaluation(reqId!, { currentStep: currentStep + 1 });
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      updateEvaluation(reqId!, { currentStep: currentStep - 1 });
    }
  };

  const handleSaveDraft = () => {
    showToast(t('changesSaved'));
  };

  const handleSubmit = () => {
    updateEvaluation(reqId!, {
      status: 'submitted',
      completionPercent: 100,
      submittedAt: new Date().toISOString(),
    });
    showToast(t('evaluationSubmitted'));
    navigate('/dashboard/operations');
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {language === 'ar' ? school.nameAr : school.name}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {t('requestId')}: {reqId}
        </p>
      </div>

      {/* Stepper */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                    index <= currentStep
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-600'
                  }`}
                >
                  {index + 1}
                </div>
                <span className="mt-2 text-xs text-gray-600 max-w-24 text-center">
                  {t(step as any)}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={`flex-1 h-1 mx-2 ${
                    index < currentStep ? 'bg-blue-600' : 'bg-gray-200'
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Content Area */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 min-h-96">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          {t(steps[currentStep] as any)}
        </h2>

        {currentStep === 0 && (
          <div className="space-y-4">
            <p className="text-gray-700">
              {language === 'ar'
                ? 'مرحبًا بك في نظام التقييم الذاتي. يرجى مراجعة المعلومات التالية قبل البدء.'
                : 'Welcome to the self-assessment system. Please review the following information before starting.'}
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">{t('deadline')}</h3>
              <p className="text-blue-800">
                {new Date(evaluation.slaDue).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US')}
              </p>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-2">{t('completion')}</h3>
              <div className="w-full bg-gray-200 rounded-full h-4">
                <div
                  className="bg-blue-600 h-4 rounded-full flex items-center justify-end px-2"
                  style={{ width: `${evaluation.completionPercent}%` }}
                >
                  <span className="text-xs text-white font-semibold">
                    {evaluation.completionPercent}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep > 0 && currentStep < 4 && (
          <div className="text-center py-12 text-gray-500">
            <p>
              {language === 'ar'
                ? 'نموذج التقييم لهذا المجال (للعرض التوضيحي)'
                : 'Evaluation form for this domain (demo purposes)'}
            </p>
            <p className="mt-2 text-sm">
              {language === 'ar'
                ? 'في التطبيق الفعلي، سيحتوي هذا على نماذج مفصلة لكل مجال'
                : 'In a real implementation, this would contain detailed forms for each domain'}
            </p>
          </div>
        )}

        {currentStep === 4 && (
          <div className="text-center py-12 text-gray-500">
            <svg
              className="mx-auto h-16 w-16 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
            <p>
              {language === 'ar'
                ? 'قم بإرفاق الأدلة الداعمة (نموذجي فقط)'
                : 'Attach supporting evidence (demo only)'}
            </p>
          </div>
        )}

        {currentStep === 5 && (
          <div className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800">
                {language === 'ar'
                  ? 'لقد أكملت جميع الأقسام المطلوبة. يرجى مراجعة إجاباتك قبل الإرسال.'
                  : 'You have completed all required sections. Please review your answers before submitting.'}
              </p>
            </div>
            <div className="text-center py-8">
              <Button onClick={handleSubmit} size="lg">
                {t('submit')}
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="secondary"
          onClick={handlePrevious}
          disabled={currentStep === 0}
        >
          {t('previous')}
        </Button>

        <Button variant="ghost" onClick={handleSaveDraft}>
          {t('saveDraft')}
        </Button>

        <Button
          onClick={handleNext}
          disabled={currentStep === steps.length - 1}
        >
          {t('next')}
        </Button>
      </div>
    </div>
  );
};
