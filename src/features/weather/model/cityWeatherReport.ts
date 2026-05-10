import { CITY_WEATHER_REPORT_SNAPSHOTS } from '../data/mockWeatherReport';
import {
  createWeatherReportViewModel,
  type WeatherReportSnapshot,
  type WeatherReportViewModel,
} from './weatherReport';
import { getWeatherCityLabel, isWeatherCityId, type WeatherCityId } from './weatherCity';

export interface CityWeatherReportView {
  city: WeatherCityId;
  label: string;
  snapshot: WeatherReportSnapshot;
  report: WeatherReportViewModel;
  heading: string;
}

export const resolveCityWeatherSnapshot = (city?: string | null): WeatherReportSnapshot | null =>
  isWeatherCityId(city) ? CITY_WEATHER_REPORT_SNAPSHOTS[city] : null;

export const createCityWeatherReport = (city?: string | null): CityWeatherReportView | null => {
  if (!isWeatherCityId(city)) {
    return null;
  }

  const snapshot = CITY_WEATHER_REPORT_SNAPSHOTS[city];
  const label = getWeatherCityLabel(city);

  return {
    city,
    label,
    snapshot,
    report: createWeatherReportViewModel(snapshot),
    heading: `${label} Weather Report`,
  };
};

