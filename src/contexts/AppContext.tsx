import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type {
  School,
  EvaluationRequest,
  Appeal,
  Indicator,
  DomainWeights,
  UserRole,
} from '../types';
import { mockSchools } from '../data/mockSchools';
import { mockIndicators } from '../data/mockIndicators';
import { mockEvaluations } from '../data/mockEvaluations';
import { mockAppeals } from '../data/mockAppeals';

interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
}

interface AppContextType {
  // Data
  schools: School[];
  indicators: Indicator[];
  evaluations: EvaluationRequest[];
  appeals: Appeal[];
  domainWeights: DomainWeights;

  // State
  currentRole: UserRole;
  toasts: ToastMessage[];

  // Actions
  setCurrentRole: (role: UserRole) => void;
  updateSchool: (id: string, updates: Partial<School>) => void;
  updateEvaluation: (reqId: string, updates: Partial<EvaluationRequest>) => void;
  updateIndicator: (code: string, updates: Partial<Indicator>) => void;
  updateDomainWeights: (weights: DomainWeights) => void;
  createEvaluation: (schoolId: string) => EvaluationRequest;
  createAppeal: (appeal: Omit<Appeal, 'appealId' | 'submittedAt'>) => void;
  showToast: (message: string, type?: ToastMessage['type']) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [schools, setSchools] = useState<School[]>(mockSchools);
  const [indicators, setIndicators] = useState<Indicator[]>(mockIndicators);
  const [evaluations, setEvaluations] = useState<EvaluationRequest[]>(mockEvaluations);
  const [appeals, setAppeals] = useState<Appeal[]>(mockAppeals);
  const [domainWeights, setDomainWeights] = useState<DomainWeights>({
    compliance: 50,
    excellence: 30,
    satisfaction: 20,
  });
  const [currentRole, setCurrentRole] = useState<UserRole>('school_admin');
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (message: string, type: ToastMessage['type'] = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => dismissToast(id), 5000);
  };

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const updateSchool = (id: string, updates: Partial<School>) => {
    setSchools((prev) =>
      prev.map((school) => (school.id === id ? { ...school, ...updates } : school))
    );
  };

  const updateEvaluation = (reqId: string, updates: Partial<EvaluationRequest>) => {
    setEvaluations((prev) =>
      prev.map((evaluation) => (evaluation.reqId === reqId ? { ...evaluation, ...updates } : evaluation))
    );
  };

  const updateIndicator = (code: string, updates: Partial<Indicator>) => {
    setIndicators((prev) =>
      prev.map((ind) => (ind.code === code ? { ...ind, ...updates } : ind))
    );
  };

  const updateDomainWeights = (weights: DomainWeights) => {
    setDomainWeights(weights);
  };

  const createEvaluation = (schoolId: string): EvaluationRequest => {
    const reqId = `REQ-${Date.now()}`;
    const now = new Date();
    const slaDue = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000); // 7 days

    const newEval: EvaluationRequest = {
      reqId,
      schoolId,
      status: 'draft',
      createdAt: now.toISOString(),
      slaDue: slaDue.toISOString(),
      currentStep: 0,
      completionPercent: 0,
      history: [
        {
          timestamp: now.toISOString(),
          action: 'created',
          actor: 'Operations Team',
        },
      ],
      scores: {},
    };

    setEvaluations((prev) => [...prev, newEval]);
    return newEval;
  };

  const createAppeal = (appeal: Omit<Appeal, 'appealId' | 'submittedAt'>) => {
    const appealId = `APP-${Date.now()}`;
    const now = new Date();

    const newAppeal: Appeal = {
      ...appeal,
      appealId,
      submittedAt: now.toISOString(),
    };

    setAppeals((prev) => [...prev, newAppeal]);
  };

  return (
    <AppContext.Provider
      value={{
        schools,
        indicators,
        evaluations,
        appeals,
        domainWeights,
        currentRole,
        toasts,
        setCurrentRole,
        updateSchool,
        updateEvaluation,
        updateIndicator,
        updateDomainWeights,
        createEvaluation,
        createAppeal,
        showToast,
        dismissToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};
