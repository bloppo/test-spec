import { render, screen } from '@testing-library/react';
import { WeatherReportPage } from '../../src/features/weather/pages/WeatherReportPage';
import type { WeatherReportSnapshot } from '../../src/features/weather/model/weatherReport';

const fullSnapshot: WeatherReportSnapshot = {
  locationName: 'Seattle, WA',
  conditionSummary: 'Cloudy',
  temperatureDisplay: '58°F',
  lastUpdatedLabel: 'Today at 9:00 AM',
  source: 'static-mock',
};

describe('Weather Report Display (Contract Test)', () => {
  it('renders labeled weather details when all bundled fields are available', () => {
    render(<WeatherReportPage snapshot={fullSnapshot} />);

    expect(screen.getByRole('heading', { name: /weather report/i })).toBeVisible();
    expect(screen.getByText('Location')).toBeVisible();
    expect(screen.getByText('Seattle, WA')).toBeVisible();
    expect(screen.getByText('Condition')).toBeVisible();
    expect(screen.getByText('Cloudy')).toBeVisible();
    expect(screen.getByText('Temperature')).toBeVisible();
    expect(screen.getByText('58°F')).toBeVisible();
    expect(screen.getByText('Last updated')).toBeVisible();
    expect(screen.getByText('Today at 9:00 AM')).toBeVisible();
  });

  it('renders partial weather details without blanking the page when fields are missing', () => {
    render(
      <WeatherReportPage
        snapshot={{
          locationName: 'Seattle, WA',
          conditionSummary: 'Cloudy',
          source: 'static-mock',
        }}
      />
    );

    expect(screen.getByRole('heading', { name: /weather report/i })).toBeVisible();
    expect(screen.getByText('Seattle, WA')).toBeVisible();
    expect(screen.getByText(/some weather details are currently unavailable/i)).toBeVisible();
    expect(screen.getAllByText('Unavailable').length).toBeGreaterThanOrEqual(1);
  });

  it('renders a friendly unavailable-state message when there is no usable weather payload', () => {
    render(<WeatherReportPage snapshot={null} />);

    expect(screen.getByRole('heading', { name: /weather report/i })).toBeVisible();
    expect(screen.getByText(/weather report unavailable/i)).toBeVisible();
  });
});