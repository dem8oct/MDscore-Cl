import type { GradeBand, DomainWeights } from '../types';

export const getGrade = (score: number): GradeBand => {
  if (score >= 97) return 'A+';
  if (score >= 93) return 'A';
  if (score >= 89) return 'B+';
  if (score >= 85) return 'B';
  if (score >= 81) return 'C+';
  if (score >= 77) return 'C';
  if (score >= 65) return 'D';
  return 'F';
};

export const getGradeColor = (grade: GradeBand): string => {
  const colors: Record<GradeBand, string> = {
    'A+': 'bg-green-100 text-green-800 border-green-300',
    A: 'bg-green-50 text-green-700 border-green-200',
    'B+': 'bg-blue-100 text-blue-800 border-blue-300',
    B: 'bg-blue-50 text-blue-700 border-blue-200',
    'C+': 'bg-yellow-100 text-yellow-800 border-yellow-300',
    C: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    D: 'bg-orange-100 text-orange-800 border-orange-300',
    F: 'bg-red-100 text-red-800 border-red-300',
  };
  return colors[grade];
};

export const getScoreColor = (score: number): string => {
  if (score >= 93) return 'text-green-600';
  if (score >= 85) return 'text-blue-600';
  if (score >= 77) return 'text-yellow-600';
  if (score >= 65) return 'text-orange-600';
  return 'text-red-600';
};

export const calculateOverallScore = (
  complianceScore: number,
  excellenceScore: number,
  satisfactionScore: number,
  weights: DomainWeights
): number => {
  return Math.round(
    (complianceScore * weights.compliance +
      excellenceScore * weights.excellence +
      satisfactionScore * weights.satisfaction) /
      100
  );
};

export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    draft: 'bg-gray-100 text-gray-800 border-gray-300',
    submitted: 'bg-blue-100 text-blue-800 border-blue-300',
    under_review: 'bg-purple-100 text-purple-800 border-purple-300',
    returned: 'bg-orange-100 text-orange-800 border-orange-300',
    approved: 'bg-green-100 text-green-800 border-green-300',
    published: 'bg-emerald-100 text-emerald-800 border-emerald-300',
  };
  return colors[status] || 'bg-gray-100 text-gray-800 border-gray-300';
};

export const getSlaColor = (slaDue: string): string => {
  const now = new Date();
  const due = new Date(slaDue);
  const diffDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return 'bg-red-100 text-red-800 border-red-300';
  if (diffDays <= 3) return 'bg-yellow-100 text-yellow-800 border-yellow-300';
  return 'bg-green-100 text-green-800 border-green-300';
};

export const getSlaText = (slaDue: string): string => {
  const now = new Date();
  const due = new Date(slaDue);
  const diffDays = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

  if (diffDays < 0) return `${Math.abs(diffDays)}d overdue`;
  if (diffDays === 0) return 'Due today';
  return `${diffDays}d remaining`;
};
