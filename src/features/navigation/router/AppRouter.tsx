import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, Navigate, useLocation } from 'react-router-dom';
import { NotesPage } from '../../notes/pages/NotesPage';
import { AppShell } from '../components/AppShell';
import { NAVIGATION_ROUTES } from '../routes';
import { TermsOfService } from '../../legal/components/TermsOfService';
import { PrivacyPolicy } from '../../legal/components/PrivacyPolicy';
import { WeatherReportPage } from '../../weather/pages/WeatherReportPage';
import { MarkdownInspectorPage } from '../../markdown/pages/MarkdownInspectorPage';
import { logUnknownRoute } from '../utils/routeLogger';

const AboutPlaceholder = () => <section className="route-placeholder">About page coming in the next phase.</section>;

const NotFoundRedirect = () => {
  const location = useLocation();

  useEffect(() => {
    logUnknownRoute(location.pathname);
  }, [location.pathname]);

  return <Navigate to={NAVIGATION_ROUTES.NOTES} replace />;
};

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route element={<AppShell />}>
        <Route path={NAVIGATION_ROUTES.NOTES} element={<NotesPage />} />
        <Route path={NAVIGATION_ROUTES.ABOUT} element={<AboutPlaceholder />} />
        <Route path={NAVIGATION_ROUTES.TOS} element={<TermsOfService />} />
        <Route path={NAVIGATION_ROUTES.PRIVACY} element={<PrivacyPolicy />} />
        <Route path={NAVIGATION_ROUTES.WEATHER} element={<WeatherReportPage />} />
        <Route path={NAVIGATION_ROUTES.MARKDOWN} element={<MarkdownInspectorPage />} />
        {/* Fallback route for unknown paths redirects to Notes */}
        <Route path="*" element={<NotFoundRedirect />} />
      </Route>
    </Routes>
  </BrowserRouter>
);
