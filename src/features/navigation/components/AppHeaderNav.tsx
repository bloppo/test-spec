import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { NAVIGATION_ROUTES } from '../routes';
import { isWeatherRouteActive } from '../utils/isWeatherRouteActive';
import { sortWeatherCities } from '../../weather/model/weatherCity';

const getLinkClassName = ({ isActive }: { isActive: boolean }) =>
  `app-header-nav__link${isActive ? ' app-header-nav__link--active' : ''}`;

const getWeatherTriggerClassName = (isActive: boolean) =>
  `app-header-nav__trigger${isActive ? ' app-header-nav__link--active' : ''}`;

const WEATHER_PANEL_STYLE = {
  top: 'calc(100% + 8px)',
  right: 0,
  width: 'min(240px, calc(100vw - 32px))',
  maxWidth: 'calc(100vw - 32px)',
} as const;

export const AppHeaderNav = () => {
  const [isWeatherMenuOpen, setIsWeatherMenuOpen] = useState(false);
  const location = useLocation();
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const weatherCities = sortWeatherCities();
  const isWeatherRoute = isWeatherRouteActive(location.pathname);

  useEffect(() => {
    if (!isWeatherMenuOpen) {
      return;
    }

    const onDocumentMouseDown = (event: MouseEvent) => {
      const target = event.target as Node | null;

      if (!target) {
        return;
      }

      if (dropdownRef.current?.contains(target) || triggerRef.current?.contains(target)) {
        return;
      }

      setIsWeatherMenuOpen(false);
    };

    const onDocumentKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }

      event.preventDefault();
      setIsWeatherMenuOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener('mousedown', onDocumentMouseDown);
    document.addEventListener('keydown', onDocumentKeyDown);

    return () => {
      document.removeEventListener('mousedown', onDocumentMouseDown);
      document.removeEventListener('keydown', onDocumentKeyDown);
    };
  }, [isWeatherMenuOpen]);

  const closeWeatherMenu = () => setIsWeatherMenuOpen(false);

  return (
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
      <div className="app-header-nav__dropdown" ref={dropdownRef}>
        <button
          ref={triggerRef}
          type="button"
          className={getWeatherTriggerClassName(isWeatherRoute)}
          aria-expanded={isWeatherMenuOpen}
          aria-controls="weather-city-dropdown"
          onClick={() => setIsWeatherMenuOpen((isOpen) => !isOpen)}
        >
          Weather
        </button>

        {isWeatherMenuOpen ? (
          <ul
            id="weather-city-dropdown"
            className="app-header-nav__panel"
            aria-label="Weather destinations"
            style={WEATHER_PANEL_STYLE}
          >
            {weatherCities.map((city) => (
              <li key={city.id} className="app-header-nav__panel-item">
                <NavLink
                  className={getLinkClassName}
                  to={city.path}
                  end
                  onClick={closeWeatherMenu}
                >
                  {city.label}
                </NavLink>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      <NavLink className={getLinkClassName} to={NAVIGATION_ROUTES.MARKDOWN}>
        Markdown
      </NavLink>
    </nav>
  );
};
