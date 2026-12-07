const numberFormat = new Intl.NumberFormat('en-US')

export const formatNumber = (value) => numberFormat.format(Number(value) || 0)

export const formatPrice = (value) => `${numberFormat.format(Number(value) || 0)} ج.م`

export const formatRating = (value) => (Number(value) || 0).toFixed(1)

export const formatDuration = (minutes) => {
  const total = Number(minutes) || 0
  const hours = Math.floor(total / 60)
  const rest = total % 60
  if (!hours) return `${rest} دقيقة`
  if (!rest) return `${hours} ساعة`
  return `${hours} ساعة و${rest} دقيقة`
}

export const formatDate = (value) => {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return '—'
  return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' }).format(date)
}

export const initials = (name = '') =>
  name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
