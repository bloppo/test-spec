import {
  WEATHER_UNAVAILABLE_MESSAGE,
  createWeatherReportViewModel,
  getWeatherAvailability,
  type WeatherReportSnapshot,
} from '../../src/features/weather/model/weatherReport';

const fullSnapshot: WeatherReportSnapshot = {
  locationName: 'Seattle, WA',
  conditionSummary: 'Cloudy',
  temperatureDisplay: '58°F',
  lastUpdatedLabel: 'Today at 9:00 AM',
  source: 'static-mock',
};

describe('weather view model normalization', () => {
  it('returns available when all required weather fields are present', () => {
    expect(getWeatherAvailability(fullSnapshot)).toBe('available');
  });

  it('returns partial when some weather fields are missing', () => {
    expect(
      getWeatherAvailability({
        locationName: 'Seattle, WA',
        conditionSummary: 'Cloudy',
        source: 'static-mock',
      })
    ).toBe('partial');
  });

  it('returns unavailable when there is no usable weather payload', () => {
    expect(getWeatherAvailability(null)).toBe('unavailable');
    expect(getWeatherAvailability(undefined)).toBe('unavailable');
    expect(getWeatherAvailability({ source: 'static-mock' })).toBe('unavailable');
  });

  it('creates an unavailable view model with the default fallback message', () => {
    expect(createWeatherReportViewModel(null)).toEqual({
      availability: 'unavailable',
      locationName: null,
      conditionSummary: null,
      temperatureDisplay: null,
      lastUpdatedLabel: null,
      messages: [WEATHER_UNAVAILABLE_MESSAGE],
    });
  });

  it('keeps present values and exposes a partial-state message when the payload is incomplete', () => {
    expect(
      createWeatherReportViewModel({
        locationName: 'Seattle, WA',
        conditionSummary: 'Cloudy',
        source: 'static-mock',
      })
    ).toEqual({
      availability: 'partial',
      locationName: 'Seattle, WA',
      conditionSummary: 'Cloudy',
      temperatureDisplay: null,
      lastUpdatedLabel: null,
      messages: ['Some weather details are currently unavailable.'],
    });
  });
});

export {};
