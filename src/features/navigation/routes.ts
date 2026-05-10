export const NAVIGATION_ROUTES = {
  NOTES: '/',
  ABOUT: '/about',
  TOS: '/tos',
  PRIVACY: '/privacy',
  WEATHER: '/weather/phoenix',
  WEATHER_LEGACY: '/weather',
  WEATHER_PHOENIX: '/weather/phoenix',
  WEATHER_FLAGSTAFF: '/weather/flagstaff',
  WEATHER_PREFIX: '/weather/',
  MARKDOWN: '/markdown',
} as const;

export type NavigationRoute = (typeof NAVIGATION_ROUTES)[keyof typeof NAVIGATION_ROUTES];
