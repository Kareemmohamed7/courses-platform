import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  CreditCard,
  Inbox,
  LayoutDashboard,
  Mail,
  Pencil,
  Plus,
  Trash2,
  TrendingUp,
  Users,
} from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { EmptyState, PageHeader } from '@/components/Section'
import { CourseFormDialog } from '@/components/admin/CourseFormDialog'
import { useStore } from '@/store/AppStore'
import { categories, totalLessons } from '@/lib/data'
import { formatDate, formatNumber, formatPrice } from '@/lib/format'

const categoryLabel = (id) => categories.find((item) => item.id === id)?.label ?? '—'

export default function Admin() {
  const { session, isAdmin, courses, users, enrolled, courseProgress, deleteCourse, messages } =
    useStore()
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [pendingDelete, setPendingDelete] = useState(null)

  const students = useMemo(() => users.filter((item) => item.role === 'student'), [users])

  const subscriptions = useMemo(() => {
    const rows = []
    Object.entries(enrolled).forEach(([userId, list]) => {
      const student = users.find((item) => item.id === userId)
      Object.entries(list).forEach(([courseId, meta]) => {
        const course = courses.find((item) => item.id === courseId)
        if (!course || !student) return
        rows.push({ userId, student, course, at: meta.at })
      })
    })
    return rows.sort((a, b) => new Date(b.at) - new Date(a.at))
  }, [enrolled, users, courses])

  const kpis = useMemo(() => {
    const revenue = subscriptions.reduce((sum, row) => sum + (Number(row.course.price) || 0), 0)
    return [
      {
        label: 'الكورسات',
        value: formatNumber(courses.length),
        hint: `${courses.filter((item) => item.published).length} منشور`,
        icon: BookOpen,
      },
      {
        label: 'الطلبة',
        value: formatNumber(students.length),
        hint: 'حسابات مسجّلة',
        icon: Users,
      },
      {
        label: 'الاشتراكات',
        value: formatNumber(subscriptions.length),
        hint: 'اشتراك مفعّل',
        icon: CreditCard,
      },
      {
        label: 'قيمة الاشتراكات',
        value: formatPrice(revenue),
        hint: 'مجموع أسعار الكورسات المشترك فيها',
        icon: TrendingUp,
      },
    ]
  }, [courses, students, subscriptions])

  if (!session || !isAdmin) {
    return (
      <section className="container-page py-20">
        <div className="mx-auto max-w-lg rounded-2xl border border-line bg-card p-8 text-center shadow-soft">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
            <LayoutDashboard className="size-7" />
          </span>
          <h1 className="mt-4 text-xl font-extrabold text-ink">لوحة التحكم للإدارة فقط</h1>
          <p className="mt-2 text-sm leading-7 text-body">
            ادخل بحساب الإدارة عشان تقدر تضيف كورسات وتتابع الطلبة.
          </p>
          <Button className="mt-6" asChild>
            <Link to="/login?redirect=%2Fadmin">تسجيل الدخول</Link>
          </Button>
        </div>
      </section>
    )
  }

  const openNew = () => {
    setEditing(null)
    setFormOpen(true)
  }

  const openEdit = (course) => {
    setEditing(course)
    setFormOpen(true)
  }

  const confirmDelete = () => {
    if (!pendingDelete) return
    deleteCourse(pendingDelete.id)
    toast.success('تم حذف الكورس')
    setPendingDelete(null)
  }

  return (
    <>
      <PageHeader
        eyebrow="لوحة التحكم"
        title="إدارة المنصة"
        description="من هنا تضيف كورسات ودروس، وتشوف الطلبة والاشتراكات والرسائل."
      >
        <div className="grid gap-3 xs:grid-cols-2 lg:grid-cols-4">
          {kpis.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-line bg-white p-4 shadow-soft"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                  <item.icon className="size-4.5" />
                </span>
              </div>
              <p className="mt-3 text-xl font-extrabold text-ink">{item.value}</p>
              <p className="text-xs font-semibold text-body">{item.label}</p>
              <p className="mt-0.5 text-[11px] text-muted">{item.hint}</p>
            </div>
          ))}
        </div>
      </PageHeader>

      <section className="container-page py-8 lg:py-12">
        <Tabs defaultValue="courses">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
              <TabsTrigger value="courses">الكورسات</TabsTrigger>
              <TabsTrigger value="students">الطلبة</TabsTrigger>
              <TabsTrigger value="subs">الاشتراكات</TabsTrigger>
              <TabsTrigger value="messages">الرسائل</TabsTrigger>
            </TabsList>

            <Button onClick={openNew} className="shrink-0">
              <Plus className="size-4" />
              إضافة كورس
            </Button>
          </div>

          <TabsContent value="courses">
            <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>الكورس</TableHead>
                    <TableHead>التصنيف</TableHead>
                    <TableHead>المستوى</TableHead>
                    <TableHead>السعر</TableHead>
                    <TableHead>الدروس</TableHead>
                    <TableHead>الحالة</TableHead>
                    <TableHead className="text-end">إجراءات</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {courses.map((course) => (
                    <TableRow key={course.id}>
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <img
                            src={course.image}
                            alt={course.title}
                            className="size-10 shrink-0 rounded-lg object-cover"
                          />
                          <div className="min-w-40">
                            <p className="line-clamp-1 text-sm font-bold text-ink">{course.title}</p>
                            <p className="line-clamp-1 text-xs text-muted">{course.tagline}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-xs font-semibold">
                        {categoryLabel(course.category)}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-xs">{course.level}</TableCell>
                      <TableCell className="whitespace-nowrap text-sm font-bold text-ink">
                        {formatPrice(course.price)}
                      </TableCell>
                      <TableCell className="whitespace-nowrap text-xs">{totalLessons(course)}</TableCell>
                      <TableCell>
                        <Badge variant={course.published ? 'success' : 'muted'}>
                          {course.published ? 'منشور' : 'مسودة'}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="تعديل الكورس"
                            onClick={() => openEdit(course)}
                          >
                            <Pencil className="size-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label="حذف الكورس"
                            className="text-rose-600 hover:bg-rose-50"
                            onClick={() => setPendingDelete(course)}
                          >
                            <Trash2 className="size-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="students">
            {students.length ? (
              <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الطالب</TableHead>
                      <TableHead>تاريخ الانضمام</TableHead>
                      <TableHead>كورسات مشترك فيها</TableHead>
                      <TableHead>متوسط التقدّم</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {students.map((student) => {
                      const list = enrolled[student.id] ?? {}
                      const mine = courses.filter((course) => list[course.id])
                      const average = mine.length
                        ? Math.round(
                            mine.reduce((sum, course) => sum + courseProgress(course), 0) / mine.length,
                          )
                        : 0

                      return (
                        <TableRow key={student.id}>
                          <TableCell>
                            <p className="text-sm font-bold text-ink">{student.name}</p>
                            <p className="text-xs text-muted">
                              {student.demo ? 'حساب تجريبي' : student.email}
                            </p>
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-xs">
                            {formatDate(student.joinedAt)}
                          </TableCell>
                          <TableCell className="text-xs font-semibold">{mine.length}</TableCell>
                          <TableCell>
                            <div className="flex w-40 items-center gap-2">
                              <Progress value={average} />
                              <span className="w-9 text-xs font-bold text-body">{average}%</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <EmptyState icon={Users} title="مفيش طلبة مسجّلين" description="أول ما حد يعمل حساب هيظهر هنا." />
            )}
          </TabsContent>

          <TabsContent value="subs">
            {subscriptions.length ? (
              <div className="overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>الطالب</TableHead>
                      <TableHead>الكورس</TableHead>
                      <TableHead>تاريخ الاشتراك</TableHead>
                      <TableHead>التقدّم</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {subscriptions.map((row) => {
                      const progress = courseProgress(row.course)
                      return (
                        <TableRow key={`${row.userId}-${row.course.id}`}>
                          <TableCell className="whitespace-nowrap text-sm font-bold text-ink">
                            {row.student.name}
                          </TableCell>
                          <TableCell>
                            <Link
                              to={`/course/${row.course.id}`}
                              className="text-sm font-semibold text-brand-700 hover:underline"
                            >
                              {row.course.title}
                            </Link>
                          </TableCell>
                          <TableCell className="whitespace-nowrap text-xs">{formatDate(row.at)}</TableCell>
                          <TableCell>
                            <div className="flex w-40 items-center gap-2">
                              <Progress value={progress} />
                              <span className="w-9 text-xs font-bold text-body">{progress}%</span>
                            </div>
                          </TableCell>
                        </TableRow>
                      )
                    })}
                  </TableBody>
                </Table>
              </div>
            ) : (
              <EmptyState
                icon={CreditCard}
                title="مفيش اشتراكات لسه"
                description="أول ما طالب يشترك في كورس، الاشتراك هيظهر هنا."
              />
            )}
          </TabsContent>

          <TabsContent value="messages">
            {messages.length ? (
              <ul className="space-y-3">
                {messages.map((message) => (
                  <li key={message.id} className="rounded-2xl border border-line bg-card p-5 shadow-soft">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="flex size-9 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                          <Mail className="size-4" />
                        </span>
                        <div>
                          <p className="text-sm font-bold text-ink">{message.name}</p>
                          <p className="text-xs text-muted" dir="ltr">
                            {message.email}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs text-muted">{formatDate(message.at)}</span>
                    </div>
                    <p className="mt-3 text-sm font-bold text-ink">{message.subject}</p>
                    <p className="mt-1 text-sm leading-7 text-body">{message.body}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                icon={Inbox}
                title="مفيش رسائل جديدة"
                description="رسائل صفحة «تواصل معنا» بتظهر هنا."
              />
            )}
          </TabsContent>
        </Tabs>
      </section>

      <CourseFormDialog open={formOpen} onOpenChange={setFormOpen} course={editing} />

      <Dialog open={Boolean(pendingDelete)} onOpenChange={(open) => !open && setPendingDelete(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>حذف الكورس؟</DialogTitle>
            <DialogDescription>
              هيتحذف «{pendingDelete?.title}» من المنصة، وكل الاشتراكات المرتبطة بيه. الخطوة دي مش
              بترجع.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="destructive" onClick={confirmDelete}>
              حذف
            </Button>
            <Button variant="outline" onClick={() => setPendingDelete(null)}>
              إلغاء
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
