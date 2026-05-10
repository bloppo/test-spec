import { sortWeatherCities, WEATHER_CITIES, WEATHER_CITY_IDS, isWeatherCityId } from '../../src/features/weather/model/weatherCity';

describe('weather city model', () => {
  it('keeps the supported city ids deterministic and ordered', () => {
    expect(WEATHER_CITY_IDS).toEqual(['phoenix', 'flagstaff']);
    expect(sortWeatherCities().map((city) => city.id)).toEqual(['phoenix', 'flagstaff']);
    expect(WEATHER_CITIES.map((city) => city.label)).toEqual(['Phoenix', 'Flagstaff']);
  });

  it('recognizes only the supported city ids', () => {
    expect(isWeatherCityId('phoenix')).toBe(true);
    expect(isWeatherCityId('flagstaff')).toBe(true);
    expect(isWeatherCityId('tucson')).toBe(false);
  });
});

