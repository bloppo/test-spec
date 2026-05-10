import { NAVIGATION_ROUTES } from '../routes';

export const isWeatherRouteActive = (pathname: string) =>
  pathname.startsWith(NAVIGATION_ROUTES.WEATHER_PREFIX);

