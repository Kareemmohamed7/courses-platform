import { useMemo } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowUpLeft,
  BadgeCheck,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  Clock3,
  GraduationCap,
  Infinity as InfinityIcon,
  Layers,
  Lock,
  PlayCircle,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Progress } from '@/components/ui/progress'
import { CourseCard } from '@/components/course/CourseCard'
import { RatingInline, RatingStars } from '@/components/RatingStars'
import { EmptyState } from '@/components/Section'
import { useStore } from '@/store/AppStore'
import { categories, getInstructor, testimonials, totalLessons, totalMinutes } from '@/lib/data'
import { formatDuration, formatNumber, formatPrice } from '@/lib/format'

const includes = [
  { icon: PlayCircle, label: (course) => `${totalLessons(course)} درس فيديو` },
  { icon: Clock3, label: (course) => formatDuration(totalMinutes(course)) },
  { icon: Layers, label: (course) => `مستوى ${course.level}` },
  { icon: BadgeCheck, label: () => 'شهادة إتمام' },
  { icon: InfinityIcon, label: () => 'وصول دائم للكورس' },
  { icon: ShieldCheck, label: () => 'تحديثات مستمرة للدروس' },
]

export default function CourseDetail() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  const { courses, isEnrolled, enroll, courseProgress, completedLessons, session } = useStore()

  const course = courses.find((item) => item.id === courseId)
  const instructor = course ? getInstructor(course.instructorId) : null
  const category = categories.find((item) => item.id === course?.category)
  const related = useMemo(
    () =>
      courses
        .filter((item) => item.category === course?.category && item.id !== course?.id && item.published)
        .slice(0, 3),
    [courses, course],
  )

  if (!course) {
    return (
      <section className="container-page py-20">
        <EmptyState
          icon={BookOpen}
          title="الكورس غير موجود"
          description="ممكن يكون الرابط قديم أو الكورس اتشال من المنصة."
          action={
            <Button asChild>
              <Link to="/courses">تصفّح الكورسات</Link>
            </Button>
          }
        />
      </section>
    )
  }

  const enrolled = isEnrolled(course.id)
  const progress = courseProgress(course)
  const completed = completedLessons(course.id)

  const handleEnroll = () => {
    if (!session) {
      navigate(`/login?redirect=${encodeURIComponent(`/course/${course.id}`)}`)
      return
    }
    if (enrolled) {
      navigate(`/learn/${course.id}`)
      return
    }
    enroll(course.id)
    toast.success('تم تفعيل الكورس في حسابك')
    navigate(`/learn/${course.id}`)
  }

  return (
    <div className="pb-8">
      <section className="relative overflow-hidden border-b border-line bg-white">
        <div className="pointer-events-none absolute inset-0 hero-glow opacity-60" />
        <div className="container-page relative py-8 lg:py-12">
          <nav className="flex flex-wrap items-center gap-1.5 text-xs font-semibold text-muted">
            <Link to="/" className="transition-colors hover:text-brand-700">
              الرئيسية
            </Link>
            <ChevronLeft className="size-3.5" />
            <Link to="/courses" className="transition-colors hover:text-brand-700">
              الكورسات
            </Link>
            <ChevronLeft className="size-3.5" />
            <span className="text-body">{course.title}</span>
          </nav>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.55fr_1fr] lg:items-start lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">{category?.label}</Badge>
                <Badge variant="outline">{course.level}</Badge>
                {course.featured ? <Badge variant="gold">الأكثر طلبًا</Badge> : null}
              </div>

              <h1 className="mt-4 text-[28px] font-extrabold leading-tight text-ink sm:text-4xl lg:text-[40px]">
                {course.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-body sm:text-base">{course.tagline}</p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold text-body">
                <RatingInline value={course.rating} reviews={`${course.reviews} تقييم`} />
                <span className="inline-flex items-center gap-1.5">
                  <Users className="size-4 text-brand-600" />
                  {formatNumber(course.students)} طالب
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <PlayCircle className="size-4 text-brand-600" />
                  {totalLessons(course)} درس
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock3 className="size-4 text-brand-600" />
                  {formatDuration(totalMinutes(course))}
                </span>
              </div>

              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-line bg-surface p-3">
                <img
                  src={instructor?.image}
                  alt={instructor?.name}
                  className="size-11 rounded-full object-cover"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-ink">{instructor?.name}</p>
                  <p className="text-xs text-muted">{instructor?.title}</p>
                </div>
                <Button variant="ghost" size="sm" className="ms-auto" asChild>
                  <a href="#instructor">نبذة عن المدرب</a>
                </Button>
              </div>

              <div className="mt-6 overflow-hidden rounded-2xl border border-line">
                <img src={course.image} alt={course.title} className="aspect-[16/8] w-full object-cover" />
              </div>
            </div>

            <aside className="lg:sticky lg:top-24">
              <div className="rounded-2xl border border-line bg-card p-5 shadow-lift">
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-extrabold text-ink">{formatPrice(course.price)}</span>
                  {course.oldPrice ? (
                    <span className="pb-1 text-sm font-semibold text-muted line-through">
                      {formatPrice(course.oldPrice)}
                    </span>
                  ) : null}
                </div>
                {course.oldPrice ? (
                  <p className="mt-1 text-xs font-bold text-emerald-600">
                    وفّر {formatPrice(course.oldPrice - course.price)} لفترة محدودة
                  </p>
                ) : null}

                {enrolled ? (
                  <div className="mt-4">
                    <div className="flex items-center justify-between text-xs font-bold text-body">
                      <span>تقدّمك</span>
                      <span className="text-brand-700">{progress}%</span>
                    </div>
                    <Progress value={progress} className="mt-2" />
                  </div>
                ) : null}

                <Button size="lg" className="mt-4 w-full" onClick={handleEnroll}>
                  {enrolled ? 'كمّل التعلم' : 'اشترك الآن'}
                  <ArrowUpLeft className="size-4" />
                </Button>

                <p className="mt-2 text-center text-[11px] text-muted">
                  نسخة عرض: الاشتراك بيتسجل في حسابك على المتصفح، مفيش دفع حقيقي.
                </p>

                <Separator className="my-4" />

                <p className="text-xs font-bold text-ink">الكورس فيه</p>
                <ul className="mt-3 space-y-2.5">
                  {includes.map((item) => (
                    <li key={item.label(course)} className="flex items-center gap-2 text-sm text-body">
                      <item.icon className="size-4 shrink-0 text-brand-600" />
                      {item.label(course)}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="container-page py-10 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[1.55fr_1fr] lg:gap-12">
          <div>
            <Tabs defaultValue="overview">
              <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
                <TabsTrigger value="overview">نظرة عامة</TabsTrigger>
                <TabsTrigger value="content">المحتوى</TabsTrigger>
                <TabsTrigger value="instructor">المدرب</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-8">
                <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
                  <h2 className="text-lg font-extrabold text-ink">عن الكورس</h2>
                  <p className="mt-3 text-sm leading-8 text-body">{course.description}</p>
                </div>

                <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
                  <h2 className="text-lg font-extrabold text-ink">اللي هتتعلمه</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {course.outcomes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-body">
                        <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-600" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
                  <h2 className="text-lg font-extrabold text-ink">المتطلبات</h2>
                  <ul className="mt-4 space-y-2.5">
                    {course.requirements.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-body">
                        <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-brand-400" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </TabsContent>

              <TabsContent value="content">
                <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg font-extrabold text-ink">محتوى الكورس</h2>
                    <span className="text-xs font-semibold text-muted">
                      {totalLessons(course)} درس · {formatDuration(totalMinutes(course))}
                    </span>
                  </div>

                  <Accordion type="single" collapsible className="mt-4">
                    {course.lessons.map((lessonItem, index) => {
                      const done = completed.includes(lessonItem.id)
                      return (
                        <AccordionItem key={lessonItem.id} value={lessonItem.id}>
                          <AccordionTrigger>
                            <span className="flex items-center gap-3">
                              <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-xs font-bold text-body">
                                {index + 1}
                              </span>
                              <span className="text-start">{lessonItem.title}</span>
                            </span>
                          </AccordionTrigger>
                          <AccordionContent>
                            <div className="flex flex-wrap items-center justify-between gap-3 ps-10">
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                                <Clock3 className="size-3.5" />
                                {lessonItem.minutes} دقيقة
                              </span>
                              {enrolled ? (
                                <Button size="sm" variant="outline" asChild>
                                  <Link to={`/learn/${course.id}?lesson=${lessonItem.id}`}>
                                    {done ? 'شوف الدرس' : 'ابدأ الدرس'}
                                  </Link>
                                </Button>
                              ) : (
                                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                                  <Lock className="size-3.5" />
                                  متاح بعد الاشتراك
                                </span>
                              )}
                            </div>
                          </AccordionContent>
                        </AccordionItem>
                      )
                    })}
                  </Accordion>
                </div>
              </TabsContent>

              <TabsContent value="instructor">
                <div id="instructor" className="rounded-2xl border border-line bg-card p-6 shadow-soft">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <img
                      src={instructor?.image}
                      alt={instructor?.name}
                      className="size-20 rounded-2xl object-cover"
                    />
                    <div>
                      <h2 className="text-lg font-extrabold text-ink">{instructor?.name}</h2>
                      <p className="text-sm font-semibold text-brand-700">{instructor?.title}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-muted">
                        <span className="inline-flex items-center gap-1">
                          <Star className="size-3.5 fill-gold text-gold" />
                          <span dir="ltr">{instructor?.rating}</span> تقييم
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Users className="size-3.5" />
                          {formatNumber(instructor?.students)} طالب
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GraduationCap className="size-3.5" />
                          {instructor?.courses} كورسات
                        </span>
                      </div>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-8 text-body">{instructor?.bio}</p>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <aside className="space-y-6">
            <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
              <h3 className="text-base font-extrabold text-ink">تقييم الطلبة</h3>
              <div className="mt-3 flex items-center gap-4">
                <div className="text-center">
                  <p className="text-3xl font-extrabold text-ink" dir="ltr">
                    {course.rating.toFixed(1)}
                  </p>
                  <RatingStars value={course.rating} className="mt-1" />
                  <p className="mt-1 text-[11px] text-muted">{course.reviews} تقييم</p>
                </div>
                <Separator orientation="vertical" className="h-16" />
                <p className="text-xs leading-6 text-muted">
                  متوسط تقييم الطلبة على الكورس بعد إكمال الدروس.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
              <h3 className="text-base font-extrabold text-ink">آراء من المنصة</h3>
              <ul className="mt-4 space-y-4">
                {testimonials.slice(0, 2).map((item) => (
                  <li key={item.id} className="border-b border-line pb-4 last:border-b-0 last:pb-0">
                    <RatingStars value={item.rating} />
                    <p className="mt-2 text-sm leading-7 text-body">«{item.quote}»</p>
                    <p className="mt-2 text-xs font-bold text-ink">
                      {item.name} <span className="font-medium text-muted">· {item.role}</span>
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {related.length ? (
        <section className="container-page border-t border-line pt-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl font-extrabold text-ink sm:text-2xl">كورسات قريبة من التصنيف</h2>
            <Button variant="outline" size="sm" asChild>
              <Link to={`/courses?category=${course.category}`}>شوف الكل</Link>
            </Button>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <CourseCard key={item.id} course={item} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  )
}
