import { screen } from '@testing-library/react';

export const getWeatherTrigger = () => screen.getByRole('button', { name: 'Weather' });

export const getWeatherCityLink = (cityName: 'Phoenix' | 'Flagstaff') =>
  screen.getByRole('link', { name: cityName });

export const expectWeatherMenuClosed = () => {
  expect(screen.queryByRole('link', { name: 'Phoenix' })).not.toBeInTheDocument();
  expect(screen.queryByRole('link', { name: 'Flagstaff' })).not.toBeInTheDocument();
};

