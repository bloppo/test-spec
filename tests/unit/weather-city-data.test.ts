import { CITY_WEATHER_REPORT_SNAPSHOTS } from '../../src/features/weather/data/mockWeatherReport';
import { createCityWeatherReport, resolveCityWeatherSnapshot } from '../../src/features/weather/model/cityWeatherReport';
import { createWeatherReportViewModel } from '../../src/features/weather/model/weatherReport';

describe('weather city data', () => {
  it('resolves city snapshots and produces distinct view models', () => {
    expect(resolveCityWeatherSnapshot('phoenix')).toEqual(CITY_WEATHER_REPORT_SNAPSHOTS.phoenix);
    expect(resolveCityWeatherSnapshot('flagstaff')).toEqual(CITY_WEATHER_REPORT_SNAPSHOTS.flagstaff);
    expect(resolveCityWeatherSnapshot('tucson')).toBeNull();

    expect(createCityWeatherReport('phoenix')).toMatchObject({
      city: 'phoenix',
      label: 'Phoenix',
      heading: 'Phoenix Weather Report',
    });
    expect(createCityWeatherReport('flagstaff')).toMatchObject({
      city: 'flagstaff',
      label: 'Flagstaff',
      heading: 'Flagstaff Weather Report',
    });
    expect(createCityWeatherReport('tucson')).toBeNull();
  });

  it('still derives weather availability for partial and unavailable snapshots', () => {
    expect(
      createWeatherReportViewModel({
        locationName: 'Phoenix, AZ',
        conditionSummary: 'Sunny',
        source: 'static-mock',
      }).availability
    ).toBe('partial');

    expect(createWeatherReportViewModel(null).availability).toBe('unavailable');
  });
});

