// Core types for the Madares Score system

export type Language = 'en' | 'ar';

export type Stage = 'K-12' | 'Elementary' | 'Middle' | 'High';

export type GenderModel = 'boys' | 'girls' | 'mixed';

export type SchoolType = 'national' | 'international';

export type BuildingOwnership = 'owned' | 'rented';

export type EvaluationStatus =
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'returned'
  | 'approved'
  | 'published';

export type AppealStatus =
  | 'submitted'
  | 'under_review'
  | 'resolved'
  | 'rejected';

export type AppealReason =
  | 'score_dispute'
  | 'additional_evidence'
  | 'procedural_error';

export type IndicatorType = 'M' | 'A'; // Mandatory | Advisory

export type ScoreType = 'N' | 'G' | 'B'; // Numeric | Grade | Binary

export type Domain = 'compliance' | 'excellence' | 'satisfaction';

export type GradeBand = 'A+' | 'A' | 'B+' | 'B' | 'C+' | 'C' | 'D' | 'F';

export type UserRole =
  | 'school_admin'
  | 'reviewer'
  | 'director'
  | 'committee'
  | 'appeals'
  | 'public';

export interface School {
  id: string;
  name: string;
  nameAr: string;
  region: string;
  regionAr: string;
  city: string;
  cityAr: string;
  stage: Stage;
  gender: GenderModel;
  type: SchoolType;
  buildingOwnership: BuildingOwnership;
  score: SchoolScore;
  status: EvaluationStatus;
  slaDue: string;
  createdAt: string;
}

export interface SchoolScore {
  overall: number;
  grade: GradeBand;
  domains: {
    compliance: number;
    excellence: number;
    satisfaction: number;
  };
}

export interface Indicator {
  code: string;
  domain: Domain;
  subCategory: string;
  subCategoryAr: string;
  name: string;
  nameAr: string;
  formulaText: string;
  weight: number; // 1-5
  type: IndicatorType;
  scoreType: ScoreType;
  active: boolean;
  lastUpdated: string;
}

export interface EvaluationRequest {
  reqId: string;
  schoolId: string;
  status: EvaluationStatus;
  createdAt: string;
  slaDue: string;
  submittedAt?: string;
  reviewedAt?: string;
  history: EvaluationHistory[];
  currentStep: number;
  completionPercent: number;
  scores: Record<string, IndicatorScore>;
}

export interface EvaluationHistory {
  timestamp: string;
  action: string;
  actor: string;
  notes?: string;
}

export interface IndicatorScore {
  indicatorCode: string;
  value: number | string | boolean;
  evidence?: string[];
  notes?: string;
}

export interface Appeal {
  appealId: string;
  schoolId: string;
  evaluationId: string;
  reason: AppealReason;
  reasonText: string;
  status: AppealStatus;
  submittedAt: string;
  slaDue: string;
  committeeNote?: string;
  outcome?: 'accepted' | 'rejected' | 're_evaluate';
  indicators: string[]; // codes of disputed indicators
}

export interface DomainWeights {
  compliance: number;
  excellence: number;
  satisfaction: number;
}

export interface KpiData {
  totalSchools: number;
  evaluationsInProgress: number;
  overdueSlas: number;
  appealsOpen: number;
  avgNationalScore: number;
  percentAPlusA: number;
  percentBelowThreshold: number;
}
