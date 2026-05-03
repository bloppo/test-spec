import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import { NotesPage } from '../../notes/pages/NotesPage';
import { AppShell } from '../components/AppShell';
import { NAVIGATION_ROUTES } from '../routes';
import { TermsOfService } from '../../legal/components/TermsOfService';
import { PrivacyPolicy } from '../../legal/components/PrivacyPolicy';

const AboutPlaceholder = () => <section className="route-placeholder">About page coming in the next phase.</section>;

const NotFoundRedirect = () => <Navigate to={NAVIGATION_ROUTES.NOTES} replace />;

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<AppShell />}>
        <Route path={NAVIGATION_ROUTES.NOTES} element={<NotesPage />} />
        <Route path={NAVIGATION_ROUTES.ABOUT} element={<AboutPlaceholder />} />
        <Route path={NAVIGATION_ROUTES.TOS} element={<TermsOfService />} />
        <Route path={NAVIGATION_ROUTES.PRIVACY} element={<PrivacyPolicy />} />
        {/* Fallback route for unknown paths redirects to Notes */}
        <Route path="*" element={<NotFoundRedirect />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

