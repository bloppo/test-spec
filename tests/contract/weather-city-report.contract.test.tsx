import { render, screen } from '@testing-library/react';
import { WeatherReportPage } from '../../src/features/weather/pages/WeatherReportPage';

describe('Weather city report contract', () => {
  it('renders a city-attributed report for Phoenix', () => {
    render(<WeatherReportPage city="phoenix" />);

    expect(screen.getByRole('heading', { name: /phoenix weather report/i })).toBeVisible();
    expect(screen.getByText('Phoenix, AZ')).toBeVisible();
    expect(screen.getByText('Sunny')).toBeVisible();
    expect(screen.getByText('92°F')).toBeVisible();
    expect(screen.getByText('Today at 3:00 PM')).toBeVisible();
  });

  it('renders a city-attributed report for Flagstaff', () => {
    render(<WeatherReportPage city="flagstaff" />);

    expect(screen.getByRole('heading', { name: /flagstaff weather report/i })).toBeVisible();
    expect(screen.getByText('Flagstaff, AZ')).toBeVisible();
    expect(screen.getByText('Light snow')).toBeVisible();
    expect(screen.getByText('41°F')).toBeVisible();
    expect(screen.getByText('Today at 3:05 PM')).toBeVisible();
  });

  it('keeps the city heading visible when the snapshot is unavailable', () => {
    render(<WeatherReportPage city="phoenix" snapshot={null} />);

    expect(screen.getByRole('heading', { name: /phoenix weather report/i })).toBeVisible();
    expect(screen.getByText(/weather report unavailable/i)).toBeVisible();
  });
});

