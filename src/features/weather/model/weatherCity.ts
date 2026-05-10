export const WEATHER_CITY_IDS = ['phoenix', 'flagstaff'] as const;

export type WeatherCityId = (typeof WEATHER_CITY_IDS)[number];

export interface WeatherCity {
  id: WeatherCityId;
  label: string;
  path: `/weather/${WeatherCityId}`;
}

export const WEATHER_CITIES: readonly WeatherCity[] = [
  { id: 'phoenix', label: 'Phoenix', path: '/weather/phoenix' },
  { id: 'flagstaff', label: 'Flagstaff', path: '/weather/flagstaff' },
] as const;

export const getWeatherCityLabel = (city: WeatherCityId) =>
  WEATHER_CITIES.find((entry) => entry.id === city)?.label ?? city;

export const isWeatherCityId = (value: string | null | undefined): value is WeatherCityId =>
  typeof value === 'string' && (WEATHER_CITY_IDS as readonly string[]).includes(value);

export const sortWeatherCities = () => [...WEATHER_CITIES];

