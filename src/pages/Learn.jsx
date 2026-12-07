import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpLeft,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Clock3,
  Lock,
  PlayCircle,
  Printer,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { useStore } from '@/store/AppStore'
import { formatDate } from '@/lib/format'
import { cn } from '@/lib/utils'

function getYoutubeId(url) {
  if (!url) return null
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/)
  return match ? match[1] : null
}

export default function Learn() {
  const { courseId } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { courses, session, user, isEnrolled, completedLessons, toggleLesson, courseProgress } = useStore()

  const course = courses.find((item) => item.id === courseId)
  const enrolled = course ? isEnrolled(course.id) : false

  const lessons = course?.lessons ?? []
  const completed = useMemo(() => (course ? completedLessons(course.id) : []), [course, completedLessons])
  const progress = course ? courseProgress(course) : 0

  const initialIndex = useMemo(() => {
    const requested = params.get('lesson')
    if (requested) {
      const found = lessons.findIndex((item) => item.id === requested)
      if (found >= 0) return found
    }
    const firstUndone = lessons.findIndex((item) => !completed.includes(item.id))
    return firstUndone >= 0 ? firstUndone : 0
  }, [params, lessons, completed])

  const [index, setIndex] = useState(initialIndex)

  useEffect(() => {
    setIndex(initialIndex)
  }, [initialIndex])

  useEffect(() => {
    if (!session) {
      navigate(`/login?redirect=${encodeURIComponent(`/learn/${courseId ?? ''}`)}`, { replace: true })
    }
  }, [session, navigate, courseId])

  if (!course) {
    return (
      <section className="container-page py-20 text-center">
        <h1 className="text-2xl font-extrabold text-ink">الكورس غير موجود</h1>
        <Button className="mt-6" asChild>
          <Link to="/courses">تصفّح الكورسات</Link>
        </Button>
      </section>
    )
  }

  if (!session) return null

  if (!enrolled) {
    return (
      <section className="container-page py-20">
        <div className="mx-auto max-w-lg rounded-2xl border border-line bg-card p-8 text-center shadow-soft">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <Lock className="size-7" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold text-ink">الكورس ده مش مفعّل في حسابك</h1>
          <p className="mt-2 text-sm leading-7 text-body">
            اشترك في الكورس الأول عشان تفتح كل الدروس وتقدر تتابع تقدّمك.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row sm:justify-center">
            <Button asChild>
              <Link to={`/course/${course.id}`}>صفحة الكورس</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/courses">كورسات تانية</Link>
            </Button>
          </div>
        </div>
      </section>
    )
  }

  const lesson = lessons[index]
  const youtubeId = getYoutubeId(lesson?.video)
  const isDone = lesson ? completed.includes(lesson.id) : false
  const finished = progress === 100

  const selectLesson = (nextIndex) => {
    setIndex(nextIndex)
    const next = new URLSearchParams(params)
    next.set('lesson', lessons[nextIndex].id)
    setParams(next, { replace: true })
  }

  const markDone = () => {
    if (!lesson) return
    toggleLesson(course.id, lesson.id)
    if (!isDone) {
      toast.success('تم تعليم الدرس كمكتمل')
      if (index < lessons.length - 1) selectLesson(index + 1)
    }
  }

  return (
    <div className="bg-surface">
      <div className="border-b border-line bg-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" asChild aria-label="رجوع للكورس">
              <Link to={`/course/${course.id}`}>
                <ArrowLeft className="size-5" />
              </Link>
            </Button>
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-ink">{course.title}</p>
              <p className="text-xs text-muted">
                الدرس {index + 1} من {lessons.length}
              </p>
            </div>
          </div>

          <div className="flex w-full items-center gap-3 sm:w-auto">
            <div className="hidden w-40 sm:block">
              <Progress value={progress} />
            </div>
            <span className="text-xs font-bold text-brand-700">{progress}% مكتمل</span>
          </div>
        </div>
      </div>

      <div className="container-page grid gap-6 py-6 lg:grid-cols-[1.6fr_1fr] lg:gap-8 lg:py-8">
        <div>
          <div className="overflow-hidden rounded-2xl border border-line bg-ink shadow-lift">
            {youtubeId ? (
              <div className="aspect-video w-full">
                <iframe
                  title={lesson.title}
                  src={`https://www.youtube.com/embed/${youtubeId}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="size-full"
                />
              </div>
            ) : (
              <div className="relative aspect-video w-full">
                <img
                  src={course.image}
                  alt={lesson?.title}
                  className="size-full object-cover opacity-70"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-ink/45 text-center">
                  <span className="flex size-16 items-center justify-center rounded-full bg-white/95 text-brand-700 shadow-lift">
                    <PlayCircle className="size-8" />
                  </span>
                  <p className="px-6 text-sm font-bold text-white">{lesson?.title}</p>
                  <p className="text-xs text-white/75">الفيديو بيتضاف من لوحة التحكم</p>
                </div>
              </div>
            )}
          </div>

          <div className="mt-5 rounded-2xl border border-line bg-card p-5 shadow-soft">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-brand-700">الدرس {index + 1}</p>
                <h1 className="mt-1 text-lg font-extrabold text-ink sm:text-xl">{lesson?.title}</h1>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-muted">
                  <Clock3 className="size-3.5" />
                  {lesson?.minutes} دقيقة
                </p>
              </div>
              <Button
                onClick={markDone}
                variant={isDone ? 'outline' : 'default'}
                className={cn(isDone && 'text-emerald-700')}
              >
                {isDone ? (
                  <>
                    <CheckCircle2 className="size-4" />
                    مكتمل
                  </>
                ) : (
                  <>
                    <Circle className="size-4" />
                    علّم كمكتمل
                  </>
                )}
              </Button>
            </div>

            <Separator className="my-5" />

            <div className="flex items-center justify-between gap-3">
              <Button
                variant="outline"
                disabled={index === 0}
                onClick={() => selectLesson(index - 1)}
              >
                <ChevronRight className="size-4" />
                الدرس السابق
              </Button>
              <Button
                variant="outline"
                disabled={index === lessons.length - 1}
                onClick={() => selectLesson(index + 1)}
              >
                الدرس التالي
                <ChevronLeft className="size-4" />
              </Button>
            </div>
          </div>

          {finished ? (
            <div className="mt-5 overflow-hidden rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Award className="size-6" />
                </span>
                <div>
                  <h2 className="text-base font-extrabold text-ink">مبروك، خلصت الكورس</h2>
                  <p className="text-xs text-emerald-800">
                    شهادة إتمام باسمك جاهزة تحت.
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-emerald-200 bg-white p-6 text-center">
                <p className="text-xs font-bold tracking-wide text-muted">شهادة إتمام</p>
                <p className="mt-3 text-xl font-extrabold text-ink">{user?.name}</p>
                <p className="mt-1 text-sm text-body">أكمل كورس «{course.title}» بنسبة 100%</p>
                <p className="mt-3 text-xs text-muted">{formatDate(new Date().toISOString())}</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={() => window.print()}>
                  <Printer className="size-4" />
                  اطبع الشهادة
                </Button>
              </div>
            </div>
          ) : null}
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
            <div className="border-b border-line p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-ink">دروس الكورس</h2>
                <span className="text-xs font-semibold text-muted">
                  {completed.filter((id) => lessons.some((item) => item.id === id)).length}/
                  {lessons.length}
                </span>
              </div>
              <Progress value={progress} className="mt-3" />
            </div>

            <ul className="max-h-[420px] overflow-y-auto p-2 lg:max-h-[calc(100vh-16rem)]">
              {lessons.map((item, itemIndex) => {
                const done = completed.includes(item.id)
                const active = itemIndex === index
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => selectLesson(itemIndex)}
                      className={cn(
                        'flex w-full items-start gap-3 rounded-xl p-3 text-start transition-colors',
                        active ? 'bg-brand-50' : 'hover:bg-slate-50',
                      )}
                    >
                      <span
                        className={cn(
                          'mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold',
                          done
                            ? 'bg-emerald-100 text-emerald-700'
                            : active
                              ? 'bg-brand-600 text-white'
                              : 'bg-slate-100 text-muted',
                        )}
                      >
                        {done ? <CheckCircle2 className="size-3.5" /> : itemIndex + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            'block text-sm font-semibold leading-6',
                            active ? 'text-brand-800' : 'text-body',
                          )}
                        >
                          {item.title}
                        </span>
                        <span className="mt-0.5 block text-[11px] text-muted">{item.minutes} دقيقة</span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>

            <div className="border-t border-line p-4">
              <Button variant="outline" className="w-full" asChild>
                <Link to={`/course/${course.id}`}>
                  صفحة الكورس
                  <ArrowUpLeft className="size-4" />
                </Link>
              </Button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
