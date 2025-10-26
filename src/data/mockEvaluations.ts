import type { EvaluationRequest } from '../types';

const now = new Date();

export const mockEvaluations: EvaluationRequest[] = [
  {
    reqId: 'REQ-0001',
    schoolId: 'SCH-0001',
    status: 'submitted',
    createdAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    slaDue: new Date(now.getTime() + 2 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    currentStep: 6,
    completionPercent: 100,
    history: [
      {
        timestamp: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'created',
        actor: 'Operations Team',
      },
      {
        timestamp: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'submitted',
        actor: 'School Admin',
      },
    ],
    scores: {},
  },
  {
    reqId: 'REQ-0002',
    schoolId: 'SCH-0002',
    status: 'under_review',
    createdAt: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    slaDue: new Date(now.getTime() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    currentStep: 6,
    completionPercent: 100,
    history: [
      {
        timestamp: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'created',
        actor: 'Operations Team',
      },
      {
        timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'submitted',
        actor: 'School Admin',
      },
      {
        timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'review_started',
        actor: 'Reviewer',
      },
    ],
    scores: {},
  },
  {
    reqId: 'REQ-0003',
    schoolId: 'SCH-0003',
    status: 'draft',
    createdAt: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
    slaDue: new Date(now.getTime() + 4 * 24 * 60 * 60 * 1000).toISOString(),
    currentStep: 2,
    completionPercent: 35,
    history: [
      {
        timestamp: new Date(now.getTime() - 3 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'created',
        actor: 'Operations Team',
      },
    ],
    scores: {},
  },
  {
    reqId: 'REQ-0004',
    schoolId: 'SCH-0004',
    status: 'returned',
    createdAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    slaDue: new Date(now.getTime() + 1 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    currentStep: 6,
    completionPercent: 100,
    history: [
      {
        timestamp: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'created',
        actor: 'Operations Team',
      },
      {
        timestamp: new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'submitted',
        actor: 'School Admin',
      },
      {
        timestamp: new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'returned_for_correction',
        actor: 'Reviewer',
        notes: 'Please provide additional evidence for COM-POL-001 and COM-HLS-002',
      },
    ],
    scores: {},
  },
  {
    reqId: 'REQ-0005',
    schoolId: 'SCH-0005',
    status: 'approved',
    createdAt: new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    slaDue: new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000).toISOString(),
    submittedAt: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    reviewedAt: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
    currentStep: 6,
    completionPercent: 100,
    history: [
      {
        timestamp: new Date(now.getTime() - 15 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'created',
        actor: 'Operations Team',
      },
      {
        timestamp: new Date(now.getTime() - 10 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'submitted',
        actor: 'School Admin',
      },
      {
        timestamp: new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString(),
        action: 'approved',
        actor: 'Committee',
      },
    ],
    scores: {},
  },
];
