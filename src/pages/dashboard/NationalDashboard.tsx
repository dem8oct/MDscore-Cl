import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useApp } from '../../contexts/AppContext';
import { KpiCard } from '../../components/common/KpiCard';
import type { Column } from '../../components/common/DataTable';
import { DataTable } from '../../components/common/DataTable';
import { StatusBadge } from '../../components/common/StatusBadge';
import { GradeChip } from '../../components/common/GradeChip';
import { SlaPill } from '../../components/common/SlaPill';
import type { School } from '../../types';

export const NationalDashboard: React.FC = () => {
  const { t, language } = useLanguage();
  const { schools } = useApp();
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    region: '',
    stage: '',
    gender: '',
    status: '',
    grade: '',
  });

  // Calculate KPIs
  const kpis = useMemo(() => {
    const total = schools.length;
    const inProgress = schools.filter(
      (s) => s.status === 'submitted' || s.status === 'under_review'
    ).length;
    const overdue = schools.filter((s) => {
      const now = new Date();
      const due = new Date(s.slaDue);
      return due < now && s.status !== 'published' && s.status !== 'approved';
    }).length;

    const avgScore =
      schools.reduce((sum, s) => sum + s.score.overall, 0) / schools.length;

    const aPlusA = schools.filter(
      (s) => s.score.grade === 'A+' || s.score.grade === 'A'
    ).length;
    const percentAPlusA = ((aPlusA / total) * 100).toFixed(1);

    const belowThreshold = schools.filter((s) => s.score.overall <= 64).length;
    const percentBelowThreshold = ((belowThreshold / total) * 100).toFixed(1);

    return {
      total,
      inProgress,
      overdue,
      avgScore: avgScore.toFixed(1),
      percentAPlusA,
      percentBelowThreshold,
    };
  }, [schools]);

  // Filter schools
  const filteredSchools = useMemo(() => {
    return schools.filter((school) => {
      if (filters.region && school.region !== filters.region) return false;
      if (filters.stage && school.stage !== filters.stage) return false;
      if (filters.gender && school.gender !== filters.gender) return false;
      if (filters.status && school.status !== filters.status) return false;
      if (filters.grade && school.score.grade !== filters.grade) return false;
      return true;
    });
  }, [schools, filters]);

  // Get unique values for filters
  const uniqueRegions = useMemo(
    () => [...new Set(schools.map((s) => (language === 'ar' ? s.regionAr : s.region)))],
    [schools, language]
  );
  const uniqueStages = ['K-12', 'Elementary', 'Middle', 'High'];
  const uniqueGenders = ['boys', 'girls', 'mixed'];
  const uniqueStatuses = ['draft', 'submitted', 'under_review', 'returned', 'approved', 'published'];
  const uniqueGrades = ['A+', 'A', 'B+', 'B', 'C+', 'C', 'D', 'F'];

  const columns: Column<School>[] = [
    {
      key: 'name',
      header: t('name'),
      render: (school) => (
        <button
          onClick={() => navigate(`/school/${school.id}`)}
          className="text-blue-600 hover:text-blue-800 font-medium text-start"
        >
          {language === 'ar' ? school.nameAr : school.name}
        </button>
      ),
    },
    {
      key: 'region',
      header: t('region'),
      render: (school) => language === 'ar' ? school.regionAr : school.region,
      sortable: true,
    },
    {
      key: 'stage',
      header: t('stage'),
      render: (school) => t(school.stage.toLowerCase() as any),
      sortable: true,
    },
    {
      key: 'score',
      header: t('score'),
      render: (school) => (
        <span className="font-semibold">{school.score.overall}</span>
      ),
      sortable: true,
    },
    {
      key: 'grade',
      header: t('gradeBand'),
      render: (school) => <GradeChip grade={school.score.grade} size="sm" />,
    },
    {
      key: 'status',
      header: t('status'),
      render: (school) => <StatusBadge status={school.status} />,
    },
    {
      key: 'sla',
      header: t('slaDue'),
      render: (school) => <SlaPill slaDue={school.slaDue} />,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">{t('nationalOverview')}</h1>
        <p className="mt-1 text-sm text-gray-500">
          {language === 'ar'
            ? 'نظرة شاملة على أداء المدارس على المستوى الوطني'
            : 'Comprehensive view of school performance nationwide'}
        </p>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard
          title={t('totalSchools')}
          value={kpis.total}
          color="blue"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          }
        />
        <KpiCard
          title={t('evaluationsInProgress')}
          value={kpis.inProgress}
          color="purple"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
        <KpiCard
          title={t('overdueSlas')}
          value={kpis.overdue}
          color="red"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          }
        />
        <KpiCard
          title={t('avgNationalScore')}
          value={kpis.avgScore}
          color="green"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          }
        />
        <KpiCard
          title={t('percentAPlusA')}
          value={`${kpis.percentAPlusA}%`}
          color="green"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
          }
        />
        <KpiCard
          title={t('percentBelowThreshold')}
          value={`${kpis.percentBelowThreshold}%`}
          color="red"
          icon={
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
            </svg>
          }
        />
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('region')}
            </label>
            <select
              value={filters.region}
              onChange={(e) => setFilters({ ...filters, region: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('filter')}</option>
              {uniqueRegions.map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('stage')}
            </label>
            <select
              value={filters.stage}
              onChange={(e) => setFilters({ ...filters, stage: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('filter')}</option>
              {uniqueStages.map((stage) => (
                <option key={stage} value={stage}>
                  {t(stage.toLowerCase() as any)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('genderModel')}
            </label>
            <select
              value={filters.gender}
              onChange={(e) => setFilters({ ...filters, gender: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('filter')}</option>
              {uniqueGenders.map((gender) => (
                <option key={gender} value={gender}>
                  {t(gender as any)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('status')}
            </label>
            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('filter')}</option>
              {uniqueStatuses.map((status) => (
                <option key={status} value={status}>
                  {t(status.replace('_', '') as any)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {t('gradeBand')}
            </label>
            <select
              value={filters.grade}
              onChange={(e) => setFilters({ ...filters, grade: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">{t('filter')}</option>
              {uniqueGrades.map((grade) => (
                <option key={grade} value={grade}>
                  {t(grade as any)}
                </option>
              ))}
            </select>
          </div>
        </div>

        {Object.values(filters).some((v) => v) && (
          <button
            onClick={() =>
              setFilters({
                region: '',
                stage: '',
                gender: '',
                status: '',
                grade: '',
              })
            }
            className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            {t('clearAll')}
          </button>
        )}
      </div>

      {/* Schools Table */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          {t('schools')} ({filteredSchools.length})
        </h2>
        <DataTable
          columns={columns}
          data={filteredSchools}
          keyExtractor={(school) => school.id}
          pageSize={20}
          emptyMessage={t('noResults')}
        />
      </div>
    </div>
  );
};
