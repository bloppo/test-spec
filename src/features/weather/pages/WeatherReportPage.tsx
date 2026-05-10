import { mockWeatherReport } from '../data/mockWeatherReport';
import { createCityWeatherReport } from '../model/cityWeatherReport';
import {
  createWeatherReportViewModel,
  type WeatherReportSnapshot,
} from '../model/weatherReport';
import { WeatherReportPanel } from '../components/WeatherReportPanel';
import type { WeatherCityId } from '../model/weatherCity';

interface WeatherReportPageProps {
  city?: WeatherCityId | null;
  snapshot?: WeatherReportSnapshot | null;
}

export const WeatherReportPage = ({ city, snapshot }: WeatherReportPageProps) => {
  const cityWeatherReport = createCityWeatherReport(city);
  const resolvedSnapshot =
    snapshot !== undefined
      ? snapshot
      : cityWeatherReport?.snapshot ?? mockWeatherReport;
  const report = createWeatherReportViewModel(resolvedSnapshot);
  const heading = cityWeatherReport?.heading ?? 'Weather Report';
  const description = cityWeatherReport
    ? `View the current weather summary for ${cityWeatherReport.label} from bundled static mock data.`
    : 'View the current weather summary from bundled static mock data for the report location.';

  return (
    <main
      className="weather-report-page"
      aria-labelledby="weather-report-title"
      aria-describedby="weather-report-description"
    >
      <section className="weather-report-page__content">
        <h1 id="weather-report-title">{heading}</h1>
        <p className="weather-report-page__intro" id="weather-report-description">
          {description}
        </p>
        <WeatherReportPanel report={report} />
      </section>
    </main>
  );
};