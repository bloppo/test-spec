import type { WeatherReportSnapshot } from '../model/weatherReport';

export const mockWeatherReport: WeatherReportSnapshot = {
  locationName: 'Seattle, WA',
  conditionSummary: 'Cloudy',
  temperatureDisplay: '58°F',
  lastUpdatedLabel: 'Today at 9:00 AM',
  source: 'static-mock',
};