import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpLeft, CheckCircle2, Clock3, HelpCircle, Mail, MessageSquare, Send } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { PageHeader } from '@/components/Section'
import { useStore } from '@/store/AppStore'
import { faqs } from '@/lib/data'

const subjects = [
  'استفسار عن كورس',
  'مشكلة في الحساب',
  'اقتراح كورس جديد',
  'شراكة أو تعاون',
  'استفسار آخر',
]

const initialForm = { name: '', email: '', subject: subjects[0], body: '' }

export default function Contact() {
  const { sendMessage } = useStore()
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    setError('')

    if (form.name.trim().length < 3) return setError('اكتب اسمك بالكامل')
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) return setError('اكتب بريد إلكتروني صحيح')
    if (form.body.trim().length < 10) return setError('اكتب رسالة من 10 أحرف على الأقل')

    sendMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject,
      body: form.body.trim(),
    })
    setForm(initialForm)
    toast.success('تم إرسال رسالتك، هنرجع لك على بريدك')
  }

  return (
    <>
      <PageHeader
        eyebrow="تواصل معنا"
        title="عندك سؤال أو اقتراح؟"
        description="ابعتلنا رسالة من الفورم، أو شوف الأسئلة الشائعة تحت. كل الرسائل بتوصل لفريق المنصة."
      />

      <section className="container-page py-10 lg:py-14">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div className="rounded-2xl border border-line bg-card p-6 shadow-soft sm:p-8">
            <div className="flex items-center gap-2">
              <span className="flex size-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <MessageSquare className="size-5" />
              </span>
              <div>
                <h2 className="text-base font-extrabold text-ink">ابعت رسالتك</h2>
                <p className="text-xs text-muted">كل الحقول مطلوبة</p>
              </div>
            </div>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="contact-name">الاسم</Label>
                  <Input
                    id="contact-name"
                    value={form.name}
                    onChange={update('name')}
                    placeholder="اسمك بالكامل"
                    autoComplete="name"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="contact-email">البريد الإلكتروني</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={update('email')}
                    placeholder="name@example.com"
                    autoComplete="email"
                    dir="ltr"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <Label>موضوع الرسالة</Label>
                <Select value={form.subject} onValueChange={(value) => setForm((prev) => ({ ...prev, subject: value }))}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {subjects.map((item) => (
                      <SelectItem key={item} value={item}>
                        {item}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label htmlFor="contact-body">الرسالة</Label>
                <Textarea
                  id="contact-body"
                  value={form.body}
                  onChange={update('body')}
                  placeholder="اكتب تفاصيل سؤالك أو اقتراحك"
                  className="min-h-36"
                />
              </div>

              {error ? (
                <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                  {error}
                </p>
              ) : null}

              <Button type="submit" size="lg" className="w-full sm:w-auto">
                إرسال الرسالة
                <Send className="size-4" />
              </Button>
            </form>
          </div>

          <div className="space-y-4">
            <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-ink">
                <Clock3 className="size-4 text-brand-600" />
                وقت الرد
              </h3>
              <p className="mt-2 text-sm leading-7 text-body">
                بنراجع الرسائل كل يوم، وبنرد على بريدك الإلكتروني اللي كتبته في الفورم.
              </p>
            </div>

            <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-ink">
                <Mail className="size-4 text-brand-600" />
                قبل ما تبعت
              </h3>
              <ul className="mt-3 space-y-2.5">
                {[
                  'لو سؤالك عن كورس، اكتب اسم الكورس في الرسالة.',
                  'لو مشكلة في الحساب، اكتب البريد اللي سجلت بيه.',
                  'الأسئلة الشائعة تحت فيها إجابات أسرع.',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm leading-7 text-body">
                    <CheckCircle2 className="mt-1.5 size-4 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-card p-6 shadow-soft">
              <h3 className="flex items-center gap-2 text-base font-extrabold text-ink">
                <HelpCircle className="size-4 text-brand-600" />
                أسئلة شائعة
              </h3>
              <ul className="mt-3 space-y-3">
                {faqs.slice(0, 3).map((item) => (
                  <li key={item.id} className="border-b border-line pb-3 last:border-b-0 last:pb-0">
                    <p className="text-sm font-bold text-ink">{item.q}</p>
                    <p className="mt-1 text-xs leading-6 text-muted">{item.a}</p>
                  </li>
                ))}
              </ul>
              <Button variant="outline" size="sm" className="mt-4 w-full" asChild>
                <Link to="/courses">
                  تصفّح الكورسات
                  <ArrowUpLeft className="size-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
