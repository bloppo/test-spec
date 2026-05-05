export const NAVIGATION_ROUTES = {
  NOTES: '/',
  ABOUT: '/about',
  TOS: '/tos',
  PRIVACY: '/privacy',
  WEATHER: '/weather',
  MARKDOWN: '/markdown',
} as const;

export type NavigationRoute = (typeof NAVIGATION_ROUTES)[keyof typeof NAVIGATION_ROUTES];
