import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { CourseCard } from '@/components/course/CourseCard'
import { EmptyState, PageHeader } from '@/components/Section'
import { Stagger, StaggerItem } from '@/components/Reveal'
import { useStore } from '@/store/AppStore'
import { categories } from '@/lib/data'
import { cn } from '@/lib/utils'

const levels = ['كل المستويات', 'مبتدئ', 'متوسط', 'متقدم']

const sortOptions = [
  { value: 'popular', label: 'الأكثر طلبًا' },
  { value: 'rating', label: 'الأعلى تقييمًا' },
  { value: 'price-asc', label: 'السعر: الأقل أولًا' },
  { value: 'price-desc', label: 'السعر: الأعلى أولًا' },
]

export default function Courses() {
  const { courses } = useStore()
  const [params, setParams] = useSearchParams()

  const query = params.get('q') ?? ''
  const activeCategory = params.get('category') ?? 'all'
  const level = params.get('level') ?? 'كل المستويات'
  const sort = params.get('sort') ?? 'popular'

  const update = (key, value) => {
    const next = new URLSearchParams(params)
    if (!value || value === 'all' || value === 'كل المستويات') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase()
    const list = courses
      .filter((course) => course.published)
      .filter((course) => activeCategory === 'all' || course.category === activeCategory)
      .filter((course) => level === 'كل المستويات' || course.level === level)
      .filter((course) => {
        if (!term) return true
        return `${course.title} ${course.tagline} ${course.description}`.toLowerCase().includes(term)
      })

    const sorted = [...list]
    if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    else if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    else sorted.sort((a, b) => b.students - a.students)

    return sorted
  }, [courses, query, activeCategory, level, sort])

  const hasFilters = Boolean(query) || activeCategory !== 'all' || level !== 'كل المستويات'

  const reset = () => setParams(new URLSearchParams(), { replace: true })

  return (
    <>
      <PageHeader
        eyebrow="الكورسات"
        title="كل الكورسات في مكان واحد"
        description="اختار التصنيف والمستوى، وابحث بالاسم. كل كورس فيه محتوى الدروس والسعر والتقييم قبل ما تشترك."
      >
        <div className="relative max-w-xl">
          <Search className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
          <Input
            value={query}
            onChange={(event) => update('q', event.target.value)}
            placeholder="ابحث باسم الكورس أو التقنية"
            aria-label="ابحث عن كورس"
            className="h-12 bg-white pr-10 shadow-soft"
          />
          {query ? (
            <button
              type="button"
              onClick={() => update('q', '')}
              aria-label="مسح البحث"
              className="absolute top-1/2 left-3 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:bg-slate-100 hover:text-ink"
            >
              <X className="size-4" />
            </button>
          ) : null}
        </div>
      </PageHeader>

      <section className="container-page py-10 lg:py-14">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="hide-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1 pb-1">
            <button
              type="button"
              onClick={() => update('category', 'all')}
              className={cn(
                'shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                activeCategory === 'all'
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-line bg-white text-body hover:border-brand-200 hover:text-ink',
              )}
            >
              الكل
            </button>
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                onClick={() => update('category', category.id)}
                className={cn(
                  'shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition-colors',
                  activeCategory === category.id
                    ? 'border-brand-600 bg-brand-600 text-white'
                    : 'border-line bg-white text-body hover:border-brand-200 hover:text-ink',
                )}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1 sm:w-40 sm:flex-none">
              <Select value={level} onValueChange={(value) => update('level', value)}>
                <SelectTrigger aria-label="المستوى">
                  <SelectValue placeholder="المستوى" />
                </SelectTrigger>
                <SelectContent>
                  {levels.map((item) => (
                    <SelectItem key={item} value={item}>
                      {item}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex-1 sm:w-48 sm:flex-none">
              <Select value={sort} onValueChange={(value) => update('sort', value)}>
                <SelectTrigger aria-label="ترتيب النتائج">
                  <SlidersHorizontal className="size-4 shrink-0 text-muted" />
                  <SelectValue placeholder="الترتيب" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-line pt-5">
          <p className="text-sm font-semibold text-body">
            <span className="text-ink">{filtered.length}</span> كورس
            {hasFilters ? ' مطابق للفلتر' : ' متاح'}
          </p>
          {hasFilters ? (
            <Button variant="ghost" size="sm" onClick={reset}>
              <X className="size-3.5" />
              مسح الفلاتر
            </Button>
          ) : null}
        </div>

        {filtered.length ? (
          <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course) => (
              <StaggerItem key={course.id} className="h-full">
                <CourseCard course={course} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <EmptyState
            className="mt-8"
            icon={Search}
            title="مفيش كورسات مطابقة"
            description="جرّب كلمة بحث تانية أو امسح الفلاتر وشوف كل الكورسات المتاحة."
            action={
              <Button variant="outline" onClick={reset}>
                مسح الفلاتر
              </Button>
            }
          />
        )}
      </section>
    </>
  )
}
