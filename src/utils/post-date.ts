export function formatPostDate(
  publishedAt: string,
  month: 'short' | 'long' = 'short'
): string {
  return new Date(publishedAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month,
    day: 'numeric',
    timeZone: 'UTC'
  })
}
