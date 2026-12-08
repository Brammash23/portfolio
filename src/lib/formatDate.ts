/** Format `YYYY-MM` or `YYYY-MM-DD` for display. */
export function formatMonthYear(value: string): string {
  if (value.toUpperCase().startsWith('TODO')) return 'TODO'
  const match = /^(\d{4})-(\d{2})/.exec(value)
  if (!match) return value
  const year = Number(match[1])
  const month = Number(match[2])
  const date = new Date(Date.UTC(year, month - 1, 1))
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
    date,
  )
}

export function formatDateRange(startDate: string, endDate: string | null): string {
  const start = formatMonthYear(startDate)
  const end = endDate ? formatMonthYear(endDate) : 'Present'
  return `${start} – ${end}`
}
