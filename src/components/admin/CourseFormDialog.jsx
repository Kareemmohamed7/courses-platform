import { useEffect, useMemo, useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { categories, courseImages, instructors } from '@/lib/data'
import { useStore } from '@/store/AppStore'

const levels = ['مبتدئ', 'متوسط', 'متقدم']

const blankCourse = () => ({
  id: `c-${Date.now()}`,
  title: '',
  tagline: '',
  category: 'programming',
  level: 'مبتدئ',
  price: 299,
  oldPrice: 0,
  rating: 5,
  reviews: 0,
  students: 0,
  imageId: courseImages[0].id,
  instructorId: instructors[0].id,
  featured: false,
  published: true,
  description: '',
  outcomesText: '',
  requirementsText: '',
  lessons: [{ id: `l-${Date.now()}`, title: '', minutes: 15, video: '' }],
})

function toForm(course) {
  if (!course) return blankCourse()
  const imageId = courseImages.find((item) => item.src === course.image)?.id ?? courseImages[0].id
  return {
    ...course,
    imageId,
    outcomesText: (course.outcomes ?? []).join('\n'),
    requirementsText: (course.requirements ?? []).join('\n'),
    lessons: (course.lessons ?? []).map((item) => ({ ...item })),
  }
}

export function CourseFormDialog({ open, onOpenChange, course }) {
  const { saveCourse } = useStore()
  const [form, setForm] = useState(() => toForm(course))
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setForm(toForm(course))
      setError('')
    }
  }, [open, course])

  const title = useMemo(() => (course ? 'تعديل كورس' : 'إضافة كورس جديد'), [course])

  const update = (key, value) => setForm((prev) => ({ ...prev, [key]: value }))

  const updateLesson = (index, key, value) =>
    setForm((prev) => ({
      ...prev,
      lessons: prev.lessons.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    }))

  const addLesson = () =>
    setForm((prev) => ({
      ...prev,
      lessons: [...prev.lessons, { id: `l-${Date.now()}`, title: '', minutes: 15, video: '' }],
    }))

  const removeLesson = (index) =>
    setForm((prev) => ({ ...prev, lessons: prev.lessons.filter((_, i) => i !== index) }))

  const submit = (event) => {
    event.preventDefault()
    const lessons = form.lessons
      .filter((item) => item.title.trim())
      .map((item) => ({ ...item, minutes: Number(item.minutes) || 0 }))

    if (form.title.trim().length < 4) return setError('اسم الكورس لازم 4 أحرف على الأقل')
    if (!(Number(form.price) >= 0)) return setError('اكتب سعر صحيح')
    if (!lessons.length) return setError('أضف درس واحد على الأقل')

    const image = courseImages.find((item) => item.id === form.imageId)?.src ?? courseImages[0].src

    saveCourse({
      id: form.id,
      title: form.title.trim(),
      tagline: form.tagline.trim(),
      category: form.category,
      level: form.level,
      price: Number(form.price),
      oldPrice: Number(form.oldPrice) || 0,
      rating: Number(form.rating) || 5,
      reviews: Number(form.reviews) || 0,
      students: Number(form.students) || 0,
      image,
      instructorId: form.instructorId,
      featured: Boolean(form.featured),
      published: Boolean(form.published),
      description: form.description.trim(),
      outcomes: form.outcomesText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      requirements: form.requirementsText
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean),
      lessons,
    })

    toast.success(course ? 'تم تحديث الكورس' : 'تم إضافة الكورس')
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            البيانات بتتحفظ على المتصفح، وتظهر فورًا في صفحة الكورسات.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="course-title">اسم الكورس</Label>
            <Input
              id="course-title"
              value={form.title}
              onChange={(event) => update('title', event.target.value)}
              placeholder="مثال: React من الصفر للاحتراف"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="course-tagline">سطر تعريفي</Label>
            <Input
              id="course-tagline"
              value={form.tagline}
              onChange={(event) => update('tagline', event.target.value)}
              placeholder="جملة قصيرة توضح هدف الكورس"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>التصنيف</Label>
              <Select value={form.category} onValueChange={(value) => update('category', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>المستوى</Label>
              <Select value={form.level} onValueChange={(value) => update('level', value)}>
                <SelectTrigger>
                  <SelectValue />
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
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="course-price">السعر (ج.م)</Label>
              <Input
                id="course-price"
                type="number"
                min="0"
                value={form.price}
                onChange={(event) => update('price', event.target.value)}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="course-old-price">السعر قبل الخصم (اختياري)</Label>
              <Input
                id="course-old-price"
                type="number"
                min="0"
                value={form.oldPrice}
                onChange={(event) => update('oldPrice', event.target.value)}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label>المدرب</Label>
              <Select
                value={form.instructorId}
                onValueChange={(value) => update('instructorId', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {instructors.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <Label>صورة الغلاف</Label>
              <Select value={form.imageId} onValueChange={(value) => update('imageId', value)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {courseImages.map((item) => (
                    <SelectItem key={item.id} value={item.id}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="course-description">الوصف</Label>
            <Textarea
              id="course-description"
              value={form.description}
              onChange={(event) => update('description', event.target.value)}
              placeholder="وصف الكورس ومحتواه"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="course-outcomes">اللي هتتعلمه (سطر لكل نقطة)</Label>
              <Textarea
                id="course-outcomes"
                value={form.outcomesText}
                onChange={(event) => update('outcomesText', event.target.value)}
                className="min-h-24 text-xs"
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="course-requirements">المتطلبات (سطر لكل نقطة)</Label>
              <Textarea
                id="course-requirements"
                value={form.requirementsText}
                onChange={(event) => update('requirementsText', event.target.value)}
                className="min-h-24 text-xs"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 rounded-xl border border-line bg-surface px-4 py-3">
            <label className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Switch checked={form.published} onCheckedChange={(value) => update('published', value)} />
              منشور
            </label>
            <label className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Switch checked={form.featured} onCheckedChange={(value) => update('featured', value)} />
              الأكثر طلبًا
            </label>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>الدروس</Label>
              <Button type="button" variant="outline" size="sm" onClick={addLesson}>
                <Plus className="size-3.5" />
                إضافة درس
              </Button>
            </div>

            <div className="space-y-2">
              {form.lessons.map((item, index) => (
                <div key={item.id} className="flex items-center gap-2">
                  <span className="w-6 shrink-0 text-center text-xs font-bold text-muted">
                    {index + 1}
                  </span>
                  <Input
                    value={item.title}
                    onChange={(event) => updateLesson(index, 'title', event.target.value)}
                    placeholder={`عنوان الدرس ${index + 1}`}
                  />
                  <Input
                    type="number"
                    min="1"
                    value={item.minutes}
                    onChange={(event) => updateLesson(index, 'minutes', event.target.value)}
                    className="w-20 shrink-0 text-center"
                    aria-label="مدة الدرس بالدقائق"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => removeLesson(index)}
                    aria-label="حذف الدرس"
                    className="shrink-0 text-rose-600 hover:bg-rose-50"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

          {error ? (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">{error}</p>
          ) : null}

          <DialogFooter>
            <Button type="submit">{course ? 'حفظ التعديلات' : 'إضافة الكورس'}</Button>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              إلغاء
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
