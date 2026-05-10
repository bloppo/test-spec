import type { WeatherReportSnapshot } from '../model/weatherReport';

export const CITY_WEATHER_REPORT_SNAPSHOTS = {
  phoenix: {
    locationName: 'Phoenix, AZ',
    conditionSummary: 'Sunny',
    temperatureDisplay: '92°F',
    lastUpdatedLabel: 'Today at 3:00 PM',
    source: 'static-mock',
  },
  flagstaff: {
    locationName: 'Flagstaff, AZ',
    conditionSummary: 'Light snow',
    temperatureDisplay: '41°F',
    lastUpdatedLabel: 'Today at 3:05 PM',
    source: 'static-mock',
  },
} as const satisfies Record<'phoenix' | 'flagstaff', WeatherReportSnapshot>;

export const mockWeatherReport: WeatherReportSnapshot = CITY_WEATHER_REPORT_SNAPSHOTS.phoenix;
