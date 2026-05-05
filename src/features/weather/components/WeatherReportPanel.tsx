import {
  WEATHER_UNAVAILABLE_VALUE,
  type WeatherReportViewModel,
} from '../model/weatherReport';

interface WeatherReportPanelProps {
  report: WeatherReportViewModel;
}

const WEATHER_FIELDS = [
  { label: 'Location', value: 'locationName' },
  { label: 'Condition', value: 'conditionSummary' },
  { label: 'Temperature', value: 'temperatureDisplay' },
  { label: 'Last updated', value: 'lastUpdatedLabel' },
] as const;

export const WeatherReportPanel = ({ report }: WeatherReportPanelProps) => (
  <section
    className={`weather-report-panel weather-report-panel--${report.availability}`}
    aria-label="Current weather summary"
    data-availability={report.availability}
  >
    {report.availability !== 'unavailable' ? (
      <dl className="weather-report-panel__grid">
        {WEATHER_FIELDS.map((field) => (
          <div className="weather-report-panel__item" key={field.label}>
            <dt className="weather-report-panel__label">{field.label}</dt>
            <dd className="weather-report-panel__value">{report[field.value] ?? WEATHER_UNAVAILABLE_VALUE}</dd>
          </div>
        ))}
      </dl>
    ) : null}

    {report.messages.length > 0 ? (
      <div className="weather-report-panel__messages" role="status" aria-live="polite">
        {report.messages.map((message) => (
          <p key={message}>{message}</p>
        ))}
      </div>
    ) : null}
  </section>
);