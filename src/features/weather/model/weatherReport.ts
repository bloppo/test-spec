export type WeatherAvailabilityState = 'available' | 'partial' | 'unavailable';

export interface WeatherReportSnapshot {
  locationName?: string | null;
  conditionSummary?: string | null;
  temperatureDisplay?: string | null;
  lastUpdatedLabel?: string | null;
  source: 'static-mock';
}

export interface WeatherReportViewModel {
  availability: WeatherAvailabilityState;
  locationName: string | null;
  conditionSummary: string | null;
  temperatureDisplay: string | null;
  lastUpdatedLabel: string | null;
  messages: string[];
}

const WEATHER_PARTIAL_MESSAGE = 'Some weather details are currently unavailable.';
const WEATHER_UNAVAILABLE_MESSAGE = 'Weather report unavailable. Please check back later.';
const WEATHER_UNAVAILABLE_VALUE = 'Unavailable';

const hasDisplayValue = (value?: string | null): value is string => typeof value === 'string' && value.trim().length > 0;

const normalizeField = (value?: string | null) => {
  if (!hasDisplayValue(value)) {
    return null;
  }

  return value.trim();
};

const WEATHER_FIELDS = ['locationName', 'conditionSummary', 'temperatureDisplay', 'lastUpdatedLabel'] as const;

export const getWeatherAvailability = (snapshot?: WeatherReportSnapshot | null): WeatherAvailabilityState => {
  if (!snapshot) {
    return 'unavailable';
  }

  const availableFieldCount = WEATHER_FIELDS.filter((field) => hasDisplayValue(snapshot[field])).length;

  if (availableFieldCount === 0) {
    return 'unavailable';
  }

  if (availableFieldCount === WEATHER_FIELDS.length) {
    return 'available';
  }

  return 'partial';
};

export const createWeatherReportViewModel = (
  snapshot?: WeatherReportSnapshot | null
): WeatherReportViewModel => {
  const availability = getWeatherAvailability(snapshot);

  return {
    availability,
    locationName: normalizeField(snapshot?.locationName),
    conditionSummary: normalizeField(snapshot?.conditionSummary),
    temperatureDisplay: normalizeField(snapshot?.temperatureDisplay),
    lastUpdatedLabel: normalizeField(snapshot?.lastUpdatedLabel),
    messages:
      availability === 'partial'
        ? [WEATHER_PARTIAL_MESSAGE]
        : availability === 'unavailable'
          ? [WEATHER_UNAVAILABLE_MESSAGE]
          : [],
  };
};

export {
  WEATHER_PARTIAL_MESSAGE,
  WEATHER_UNAVAILABLE_MESSAGE,
  WEATHER_UNAVAILABLE_VALUE,
};