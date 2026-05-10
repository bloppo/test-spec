import { screen } from '@testing-library/react';
import { NAVIGATION_ROUTES } from '../../src/features/navigation/routes';
import { renderNotesWorkspace } from '../helpers/renderNotesWorkspace';
import { weatherCityFixtures } from '../helpers/weatherCityFixtures';

describe('Integration: weather city route entry', () => {
  it.each([
    ['phoenix', NAVIGATION_ROUTES.WEATHER_PHOENIX],
    ['flagstaff', NAVIGATION_ROUTES.WEATHER_FLAGSTAFF],
  ] as const)('renders the %s weather page on direct entry and refresh', (city, route) => {
    const { rerenderAtRoute } = renderNotesWorkspace({ route });
    const fixture = weatherCityFixtures[city];

    expect(screen.getByRole('heading', { name: new RegExp(`${city} weather report`, 'i') })).toBeVisible();
    expect(screen.getByText(fixture.locationName ?? '')).toBeVisible();
    expect(screen.getByText(fixture.conditionSummary ?? '')).toBeVisible();

    rerenderAtRoute(route);

    expect(screen.getByRole('heading', { name: new RegExp(`${city} weather report`, 'i') })).toBeVisible();
    expect(screen.getByText(fixture.temperatureDisplay ?? '')).toBeVisible();
  });
});

