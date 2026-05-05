import { NavLink } from 'react-router-dom';
import { NAVIGATION_ROUTES } from '../routes';

const getLinkClassName = ({ isActive }: { isActive: boolean }) =>
  `app-header-nav__link${isActive ? ' app-header-nav__link--active' : ''}`;

export const AppHeaderNav = () => (
  <nav className="app-header-nav" aria-label="Primary">
    <NavLink className={getLinkClassName} to={NAVIGATION_ROUTES.NOTES} end>
      Notes
    </NavLink>
    <NavLink className={getLinkClassName} to={NAVIGATION_ROUTES.ABOUT}>
      About
    </NavLink>
    <NavLink className={getLinkClassName} to={NAVIGATION_ROUTES.TOS}>
      Terms of Service
    </NavLink>
    <NavLink className={getLinkClassName} to={NAVIGATION_ROUTES.PRIVACY}>
      Privacy Policy
    </NavLink>
    <NavLink className={getLinkClassName} to={NAVIGATION_ROUTES.WEATHER}>
      Weather
    </NavLink>
    <NavLink className={getLinkClassName} to={NAVIGATION_ROUTES.MARKDOWN}>
      Markdown
    </NavLink>
  </nav>
);
