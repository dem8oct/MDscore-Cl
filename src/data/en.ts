export const en = {
  // Navigation
  dashboard: 'Dashboard',
  nationalOverview: 'National Overview',
  committeeWorkbench: 'Committee Workbench',
  operations: 'Operations',
  appeals: 'Appeals',
  publicPortal: 'Public Portal',
  school: 'School',
  schools: 'Schools',

  // Common Actions
  createEvaluationRequest: 'Create Evaluation Request',
  openReview: 'Open Review',
  openCurrentEvaluation: 'Open Current Evaluation',
  startEvaluation: 'Start Evaluation',
  saveDraft: 'Save Draft',
  submit: 'Submit',
  returnForCorrection: 'Return for Correction',
  resubmit: 'Resubmit',
  approve: 'Approve',
  publish: 'Publish',
  runDemo: 'Run Demo',
  cancel: 'Cancel',
  close: 'Close',
  edit: 'Edit',
  delete: 'Delete',
  save: 'Save',
  search: 'Search',
  filter: 'Filter',
  clearAll: 'Clear All',
  previous: 'Previous',
  next: 'Next',
  viewDetails: 'View Details',
  viewScorecard: 'View Scorecard',

  // Filters & Table Headers
  region: 'Region',
  city: 'City',
  stage: 'Stage',
  genderModel: 'Gender Model',
  status: 'Status',
  gradeBand: 'Grade Band',
  score: 'Score',
  slaDue: 'SLA Due',
  ageDays: 'Age (days)',
  requestId: 'Request ID',
  reason: 'Reason',
  recommendation: 'Recommendation',
  name: 'Name',
  type: 'Type',
  actions: 'Actions',
  weight: 'Weight',
  domain: 'Domain',
  subCategory: 'Sub-category',
  formula: 'Formula',
  scoreType: 'Score Type',
  lastUpdated: 'Last Updated',

  // Statuses
  draft: 'Draft',
  submitted: 'Submitted',
  underReview: 'Under Review',
  returned: 'Returned',
  approved: 'Approved',
  published: 'Published',
  active: 'Active',
  pending: 'Pending',
  disabled: 'Disabled',

  // Domains
  compliance: 'Compliance',
  excellence: 'Institutional Excellence',
  satisfaction: 'Beneficiary Satisfaction',

  // Compliance Sections
  policiesRegulations: 'Policies & Regulations',
  administrativeFinancial: 'Administrative & Financial',
  healthSafety: 'Health & Safety',
  academicEducational: 'Academic & Educational',
  studentConduct: 'Student Conduct & Discipline',
  correctiveActions: 'Corrective Actions',

  // Excellence Sections
  teachingQuality: 'Teaching Quality',
  professionalDevelopment: 'Professional Development',
  facilitiesBuildings: 'Facilities & Buildings',
  disciplineBehavior: 'Discipline & Behavior Management',

  // Satisfaction Sections
  parents: 'Parents',
  students: 'Students',
  teachers: 'Teachers',

  // Appeal Reasons
  scoreDispute: 'Score Dispute',
  additionalEvidence: 'Additional Evidence',
  proceduralError: 'Procedural Error',

  // Appeal Outcomes
  accepted: 'Accepted',
  rejected: 'Rejected',
  reEvaluate: 'Re-evaluate',

  // KPI Labels
  totalSchools: 'Total Schools',
  evaluationsInProgress: 'In Progress',
  overdueSlas: 'Overdue SLAs',
  appealsOpen: 'Open Appeals',
  avgNationalScore: 'Avg. National Score',
  percentAPlusA: '% A+/A',
  percentBelowThreshold: '% Below Threshold',
  requestsThisCycle: 'Requests This Cycle',
  pendingReview: 'Pending Review',
  returnedToSchool: 'Returned to School',
  overdue: 'Overdue',
  redFlagSchools: 'Red Flag Schools',

  // Gender Models
  boys: 'Boys',
  girls: 'Girls',
  mixed: 'Mixed',

  // School Types
  national: 'National',
  international: 'International',

  // Stages
  elementary: 'Elementary',
  middle: 'Middle',
  high: 'High',
  'k-12': 'K-12',

  // Grade Bands
  'A+': 'A+',
  A: 'A',
  'B+': 'B+',
  B: 'B',
  'C+': 'C+',
  C: 'C',
  D: 'D',
  F: 'F',

  // Wizard Steps
  overviewChecklist: 'Overview & Checklist',
  complianceDomain: 'Compliance',
  excellenceDomain: 'Institutional Excellence',
  satisfactionDomain: 'Beneficiary Satisfaction',
  attachEvidence: 'Attach Evidence',
  reviewSubmit: 'Review & Submit',

  // Messages
  noResults: 'No results found',
  loading: 'Loading...',
  evaluationCreated: 'Evaluation request created successfully',
  evaluationSubmitted: 'Evaluation submitted successfully',
  evaluationApproved: 'Evaluation approved successfully',
  evaluationPublished: 'Scorecard published successfully',
  appealSubmitted: 'Appeal submitted successfully',
  changesSaved: 'Changes saved successfully',

  // Table
  showing: 'Showing',
  of: 'of',
  results: 'results',
  page: 'Page',

  // Roles
  viewAs: 'View as',
  schoolAdmin: 'School Admin',
  reviewer: 'Reviewer',
  director: 'Director',
  committee: 'Committee',
  appealsCommittee: 'Appeals Committee',
  public: 'Public',

  // Misc
  overall: 'Overall',
  breakdown: 'Breakdown',
  history: 'History',
  notes: 'Notes',
  evidence: 'Evidence',
  indicator: 'Indicator',
  indicators: 'Indicators',
  weights: 'Weights',
  approvals: 'Approvals',
  deadline: 'Deadline',
  completion: 'Completion',
  strengths: 'Strengths',
  improvements: 'Improvements',
  scorecard: 'Scorecard',
};

export type TranslationKey = keyof typeof en;
