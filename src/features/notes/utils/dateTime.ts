export const formatLocalDate = (
  value: Date,
  locale?: string,
  timeZone?: string,
): string =>
  new Intl.DateTimeFormat(locale, {
    dateStyle: 'full',
    ...(timeZone ? { timeZone } : {}),
  }).format(value);

export const formatLocalTime = (
  value: Date,
  locale?: string,
  timeZone?: string,
): string =>
  new Intl.DateTimeFormat(locale, {
    timeStyle: 'medium',
    ...(timeZone ? { timeZone } : {}),
  }).format(value);

