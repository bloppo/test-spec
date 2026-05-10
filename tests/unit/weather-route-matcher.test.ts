import { isWeatherRouteActive } from '../../src/features/navigation/utils/isWeatherRouteActive';

describe('weather route matcher', () => {
  it('treats only /weather/* city routes as active', () => {
    expect(isWeatherRouteActive('/weather/phoenix')).toBe(true);
    expect(isWeatherRouteActive('/weather/flagstaff')).toBe(true);
    expect(isWeatherRouteActive('/weather')).toBe(false);
    expect(isWeatherRouteActive('/about')).toBe(false);
  });
});

