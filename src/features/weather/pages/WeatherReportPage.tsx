import { mockWeatherReport } from '../data/mockWeatherReport';
import {
  createWeatherReportViewModel,
  type WeatherReportSnapshot,
} from '../model/weatherReport';
import { WeatherReportPanel } from '../components/WeatherReportPanel';

interface WeatherReportPageProps {
  snapshot?: WeatherReportSnapshot | null;
}

export const WeatherReportPage = ({ snapshot = mockWeatherReport }: WeatherReportPageProps) => {
  const report = createWeatherReportViewModel(snapshot);

  return (
    <main
      className="weather-report-page"
      aria-labelledby="weather-report-title"
      aria-describedby="weather-report-description"
    >
      <section className="weather-report-page__content">
        <h1 id="weather-report-title">Weather Report</h1>
        <p className="weather-report-page__intro" id="weather-report-description">
          View the current weather summary from bundled static mock data for the report location.
        </p>
        <WeatherReportPanel report={report} />
      </section>
    </main>
  );
};