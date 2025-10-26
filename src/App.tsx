import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import { AppProvider } from './contexts/AppContext';
import { Layout } from './components/layout/Layout';
import { NationalDashboard } from './pages/dashboard/NationalDashboard';
import { CommitteeWorkbench } from './pages/dashboard/CommitteeWorkbench';
import { OperationsDashboard } from './pages/dashboard/OperationsDashboard';
import { SchoolView } from './pages/school/SchoolView';
import { EvaluationWizard } from './pages/evaluation/EvaluationWizard';
import { AppealsPage } from './pages/appeals/AppealsPage';
import { PublicPortal } from './pages/public/PublicPortal';

function App() {
  return (
    <LanguageProvider>
      <AppProvider>
        <BrowserRouter>
          <Routes>
            {/* Redirect root to national dashboard */}
            <Route path="/" element={<Navigate to="/dashboard/national" replace />} />

            {/* Dashboard routes */}
            <Route
              path="/dashboard/national"
              element={
                <Layout>
                  <NationalDashboard />
                </Layout>
              }
            />
            <Route
              path="/dashboard/committee"
              element={
                <Layout>
                  <CommitteeWorkbench />
                </Layout>
              }
            />
            <Route
              path="/dashboard/operations"
              element={
                <Layout>
                  <OperationsDashboard />
                </Layout>
              }
            />

            {/* School view */}
            <Route
              path="/school/:id"
              element={
                <Layout>
                  <SchoolView />
                </Layout>
              }
            />

            {/* Evaluation wizard */}
            <Route
              path="/evaluation/:reqId"
              element={
                <Layout>
                  <EvaluationWizard />
                </Layout>
              }
            />

            {/* Appeals */}
            <Route
              path="/appeals"
              element={
                <Layout>
                  <AppealsPage />
                </Layout>
              }
            />

            {/* Public portal */}
            <Route
              path="/public/schools"
              element={
                <Layout showSidebar={false}>
                  <PublicPortal />
                </Layout>
              }
            />

            {/* 404 */}
            <Route path="*" element={<Navigate to="/dashboard/national" replace />} />
          </Routes>
        </BrowserRouter>
      </AppProvider>
    </LanguageProvider>
  );
}

export default App;
