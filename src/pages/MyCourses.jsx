import { useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowUpLeft, BookOpen, GraduationCap, PlayCircle, Trophy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { EmptyState, PageHeader } from '@/components/Section'
import { Stagger, StaggerItem } from '@/components/Reveal'
import { useStore } from '@/store/AppStore'
import { getInstructor, totalLessons } from '@/lib/data'

export default function MyCourses() {
  const navigate = useNavigate()
  const { session, user, myCourses, courseProgress, completedLessons } = useStore()

  useEffect(() => {
    if (!session) navigate('/login?redirect=%2Fmy-courses', { replace: true })
  }, [session, navigate])

  const summary = useMemo(() => {
    const totalLessonsCount = myCourses.reduce((sum, course) => sum + totalLessons(course), 0)
    const doneLessons = myCourses.reduce((sum, course) => sum + completedLessons(course.id).length, 0)
    const finished = myCourses.filter((course) => courseProgress(course) === 100).length
    return {
      courses: myCourses.length,
      lessons: totalLessonsCount,
      done: doneLessons,
      finished,
      average: myCourses.length
        ? Math.round(
            myCourses.reduce((sum, course) => sum + courseProgress(course), 0) / myCourses.length,
          )
        : 0,
    }
  }, [myCourses, completedLessons, courseProgress])

  if (!session) return null

  return (
    <>
      <PageHeader
        eyebrow="حسابي"
        title={`أهلًا ${user?.name ?? ''}`}
        description="من هنا تكمّل الكورسات اللي اشتركت فيها، وتتابع نسبتك في كل واحد."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'كورسات مشترك فيها', value: summary.courses, icon: BookOpen },
            { label: 'دروس مكتملة', value: `${summary.done}/${summary.lessons}`, icon: PlayCircle },
            { label: 'كورسات خلصتها', value: summary.finished, icon: Trophy },
            { label: 'متوسط التقدّم', value: `${summary.average}%`, icon: GraduationCap },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-soft"
            >
              <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <item.icon className="size-5" />
              </span>
              <div>
                <p className="text-lg font-extrabold text-ink">{item.value}</p>
                <p className="text-xs font-medium text-muted">{item.label}</p>
              </div>
            </div>
          ))}
        </div>
      </PageHeader>

      <section className="container-page py-10 lg:py-14">
        {myCourses.length ? (
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {myCourses.map((course) => {
              const progress = courseProgress(course)
              const instructor = getInstructor(course.instructorId)
              return (
                <StaggerItem key={course.id} className="h-full">
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
                    <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
                      <img
                        src={course.image}
                        alt={course.title}
                        loading="lazy"
                        className="size-full object-cover"
                      />
                      <Badge
                        variant={progress === 100 ? 'success' : 'solid'}
                        className="absolute top-3 end-3"
                      >
                        {progress === 100 ? 'مكتمل' : `${progress}%`}
                      </Badge>
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="line-clamp-2 text-[15px] font-bold leading-7 text-ink">
                        {course.title}
                      </h3>
                      <p className="mt-1 text-xs text-muted">المدرب: {instructor?.name}</p>
                      <Progress value={progress} className="mt-3" />
                      <p className="mt-2 text-[11px] font-semibold text-muted">
                        {completedLessons(course.id).length} من {totalLessons(course)} درس مكتمل
                      </p>
                      <Button className="mt-4 w-full" asChild>
                        <Link to={`/learn/${course.id}`}>
                          {progress === 100 ? 'راجع الكورس' : progress === 0 ? 'ابدأ الكورس' : 'كمّل التعلم'}
                          <ArrowUpLeft className="size-4" />
                        </Link>
                      </Button>
                    </div>
                  </article>
                </StaggerItem>
              )
            })}
          </Stagger>
        ) : (
          <EmptyState
            icon={BookOpen}
            title="لسه مشترك في أي كورس"
            description="اختار كورس من المنصة وابدأ أول درس، وتقدّمك هيتحفظ هنا."
            action={
              <Button asChild>
                <Link to="/courses">
                  تصفّح الكورسات
                  <ArrowUpLeft className="size-4" />
                </Link>
              </Button>
            }
          />
        )}
      </section>
    </>
  )
}
