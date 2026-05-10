import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';
import { isWeatherRouteActive } from '../../src/features/navigation/utils/isWeatherRouteActive';

describe('weather route resolution utilities', () => {
  it('keeps the canonical weather routes explicit', () => {
    expect(NAVIGATION_ROUTES.WEATHER_LEGACY).toBe('/weather');
    expect(NAVIGATION_ROUTES.WEATHER_PHOENIX).toBe('/weather/phoenix');
    expect(NAVIGATION_ROUTES.WEATHER_FLAGSTAFF).toBe('/weather/flagstaff');
  });

  it('matches only weather city routes for parent-active behavior', () => {
    expect(isWeatherRouteActive('/weather/phoenix')).toBe(true);
    expect(isWeatherRouteActive('/weather/flagstaff')).toBe(true);
    expect(isWeatherRouteActive('/weather')).toBe(false);
    expect(isWeatherRouteActive('/about')).toBe(false);
  });
});

