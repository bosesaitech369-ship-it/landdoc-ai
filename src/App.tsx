import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { NewDocumentWizard } from './pages/NewDocumentWizard';
import { LandDetailsForm } from './pages/LandDetailsForm';
import { PartyDetailsForm } from './pages/PartyDetailsForm';
import { AIDraftPreview } from './pages/AIDraftPreview';
import { DocumentReview } from './pages/DocumentReview';
import { StampDutyCalculator } from './pages/StampDutyCalculator';
import { RegistrationScheduler } from './pages/RegistrationScheduler';
import { DocumentVault } from './pages/DocumentVault';
import { AdvocateConnect } from './pages/AdvocateConnect';
import { Notifications } from './pages/Notifications';
import { KYCProfile } from './pages/KYCProfile';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Onboarding - no sidebar */}
        <Route path="/onboarding" element={<Onboarding />} />

        {/* Main app with sidebar layout */}
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/new-document" element={<NewDocumentWizard />} />
          <Route path="/land-details" element={<LandDetailsForm />} />
          <Route path="/party-details" element={<PartyDetailsForm />} />
          <Route path="/ai-draft" element={<AIDraftPreview />} />
          <Route path="/document-review" element={<DocumentReview />} />
          <Route path="/stamp-duty" element={<StampDutyCalculator />} />
          <Route path="/registration" element={<RegistrationScheduler />} />
          <Route path="/document-vault" element={<DocumentVault />} />
          <Route path="/advocate-connect" element={<AdvocateConnect />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/kyc" element={<KYCProfile />} />
        </Route>

        {/* Default redirect */}
        <Route path="*" element={<Navigate to="/onboarding" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
