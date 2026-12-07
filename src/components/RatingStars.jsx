import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'
import { formatRating } from '@/lib/format'

export function RatingStars({ value = 0, size = 'sm', className }) {
  const rounded = Math.round(Number(value) || 0)
  const starSize = size === 'lg' ? 'size-4' : 'size-3.5'

  return (
    <span className={cn('inline-flex items-center gap-0.5', className)} aria-hidden="true">
      {[1, 2, 3, 4, 5].map((index) => (
        <Star
          key={index}
          className={cn(
            starSize,
            index <= rounded ? 'fill-gold text-gold' : 'fill-slate-200 text-slate-200',
          )}
        />
      ))}
    </span>
  )
}

export function RatingInline({ value, reviews, className }) {
  return (
    <span className={cn('inline-flex items-center gap-1.5 text-sm font-semibold text-ink', className)}>
      <Star className="size-4 fill-gold text-gold" />
      <span dir="ltr">{formatRating(value)}</span>
      {reviews ? <span className="text-xs font-medium text-muted">({reviews})</span> : null}
    </span>
  )
}
