import { Link } from 'react-router-dom'
import { ArrowUpLeft, Clock3, PlayCircle } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { RatingInline } from '@/components/RatingStars'
import { categories, getInstructor, totalLessons, totalMinutes } from '@/lib/data'
import { formatDuration, formatPrice } from '@/lib/format'
import { cn } from '@/lib/utils'

export function CourseCard({ course, className }) {
  const instructor = getInstructor(course.instructorId)
  const category = categories.find((item) => item.id === course.category)
  const lessons = totalLessons(course)

  return (
    <article
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift',
        className,
      )}
    >
      <Link to={`/course/${course.id}`} className="flex h-full flex-col focus:outline-none">
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={course.image}
            alt={course.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/5 to-transparent" />
          <div className="absolute inset-x-3 top-3 flex items-start justify-between gap-2">
            <Badge variant="solid" className="bg-white/95 text-brand-700 backdrop-blur">
              {category?.label ?? 'كورس'}
            </Badge>
            <Badge variant="outline" className="border-white/40 bg-ink/45 text-white backdrop-blur">
              {course.level}
            </Badge>
          </div>
          <div className="absolute inset-x-3 bottom-3 flex items-center justify-between text-xs font-semibold text-white">
            <span className="inline-flex items-center gap-1.5">
              <PlayCircle className="size-4" />
              {lessons} درس
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-4" />
              {formatDuration(totalMinutes(course))}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-4">
          <RatingInline value={course.rating} reviews={course.reviews} className="mb-2" />
          <h3 className="line-clamp-2 text-[15px] font-bold leading-7 text-ink transition-colors group-hover:text-brand-700">
            {course.title}
          </h3>
          <p className="mt-1.5 line-clamp-2 text-[13px] leading-6 text-muted">{course.tagline}</p>

          <div className="mt-auto flex items-end justify-between gap-2 pt-4">
            <div className="flex items-center gap-2">
              <img
                src={instructor?.image}
                alt={instructor?.name}
                loading="lazy"
                className="size-7 rounded-full object-cover"
              />
              <span className="text-xs font-semibold text-body">{instructor?.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold text-ink">{formatPrice(course.price)}</span>
              <span className="flex size-8 items-center justify-center rounded-full bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                <ArrowUpLeft className="size-4" />
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  )
}
