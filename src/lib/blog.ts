/** Fixed zone so static builds show the same calendar day everywhere. */
export const BLOG_DATE_TIMEZONE = 'UTC'

export function blogPostPath(slug: string) {
  return `/blog/${slug}`
}

export function formatBlogDate(
  date: Date,
  options: Intl.DateTimeFormatOptions
): string {
  return date.toLocaleDateString('en-US', {
    ...options,
    timeZone: BLOG_DATE_TIMEZONE,
  })
}
