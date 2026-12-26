const ukDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC'
})

/**
 * Format an ISO-8601 date string into UK editorial format (e.g. "1 December 2026").
 */
export function formatUkDate(value?: string | null): string {
  if (!value) {
    return ''
  }
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) {
    return value
  }
  return ukDateFormatter.format(parsed)
}
