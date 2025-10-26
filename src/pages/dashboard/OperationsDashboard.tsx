import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../contexts/AppContext';
import { KpiCard } from '../../components/common/KpiCard';
import type { Column } from '../../components/common/DataTable';
import { DataTable } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { SlaPill } from '../../components/common/SlaPill';
import { Button } from '../../components/common/Button';

export const OperationsDashboard: React.FC = () => {
  const { t, language } = useLanguage();
  const { evaluations, schools, createEvaluation, showToast } = useApp();
  const navigate = useNavigate();
  const kpis = useMemo(() => {
    const thisCycle = evaluations.length;
    const pending = evaluations.filter((e) => e.status === 'submitted').length;
    const returned = evaluations.filter((e) => e.status === 'returned').length;
    const overdue = evaluations.filter((e) => {
      const now = new Date();
      const due = new Date(e.slaDue);
      return due < now && !['approved', 'published'].includes(e.status);
    }).length;

    return { thisCycle, pending, returned, overdue };
  }, [evaluations]);

  const evaluationData = useMemo(() => {
    return evaluations.map((evaluation) => {
      const school = schools.find((s) => s.id === evaluation.schoolId);
      return {
        ...evaluation,
        schoolName: school
          ? language === 'ar'
            ? school.nameAr
            : school.name
          : 'Unknown',
        schoolRegion: school
          ? language === 'ar'
            ? school.regionAr
            : school.region
          : '',
      };
    });
  }, [evaluations, schools, language]);

  const columns: Column<typeof evaluationData[0]>[] = [
    {
      key: 'reqId',
      header: t('requestId'),
      sortable: true,
    },
    {
      key: 'schoolName',
      header: t('school'),
      render: (item) => (
        <button
          onClick={() => navigate(`/evaluation/${item.reqId}`)}
          className="text-blue-600 hover:text-blue-800 font-medium text-start"
        >
          {item.schoolName}
        </button>
      ),
    },
    {
      key: 'schoolRegion',
      header: t('region'),
      sortable: true,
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
    {
      key: 'actions',
      header: t('actions'),
      render: (item) => (
        <Button
          size="sm"
          variant="secondary"
          onClick={() => navigate(`/evaluation/${item.reqId}`)}
        >
          {t('openReview')}
        </Button>
      ),
    },
  ];

  const handleCreateEvaluation = () => {
    const unassignedSchools = schools.filter(
      (s) => !evaluations.some((e) => e.schoolId === s.id && e.status !== 'published')
    );
    if (unassignedSchools.length > 0) {
      const newEval = createEvaluation(unassignedSchools[0].id);
      showToast(t('evaluationCreated'));
      navigate(`/evaluation/${newEval.reqId}`);
    } else {
      showToast('All schools have active evaluations', 'warning');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{t('operations')}</h1>
          <p className="mt-1 text-sm text-gray-500">
            {language === 'ar'
              ? 'إدارة طلبات التقييم واتفاقيات مستوى الخدمة'
              : 'Manage evaluation requests and SLAs'}
          </p>
        </div>
        <Button onClick={handleCreateEvaluation}>
          {t('createEvaluationRequest')}
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard title={t('requestsThisCycle')} value={kpis.thisCycle} color="blue" />
        <KpiCard title={t('pendingReview')} value={kpis.pending} color="purple" />
        <KpiCard title={t('returnedToSchool')} value={kpis.returned} color="yellow" />
        <KpiCard title={t('overdue')} value={kpis.overdue} color="red" />
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {language === 'ar' ? 'طلبات التقييم' : 'Evaluation Requests'}
        </h2>
        <DataTable
          columns={columns}
          data={evaluationData}
          keyExtractor={(item) => item.reqId}
          pageSize={15}
        />
      </div>
    </div>
  );
};
