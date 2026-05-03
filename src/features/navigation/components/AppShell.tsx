import { Outlet } from 'react-router-dom';
import { AppHeaderNav } from './AppHeaderNav';

export const AppShell = () => (
  <div className="app-shell">
    <header className="app-shell__header">
      <p className="app-shell__title">Notes App</p>
      <AppHeaderNav />
    </header>

    <Outlet />
  </div>
);

