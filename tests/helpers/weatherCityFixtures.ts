import type { WeatherCityId } from '../../src/features/weather/model/weatherCity';
import type { WeatherReportSnapshot } from '../../src/features/weather/model/weatherReport';

export const weatherCityFixtures: Record<WeatherCityId, WeatherReportSnapshot> = {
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
};

