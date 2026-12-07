import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Code2, Send } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { toast } from 'sonner'
import { categories } from '@/lib/data'

export function SiteFooter() {
  const [email, setEmail] = useState('')

  const subscribe = (event) => {
    event.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      toast.error('اكتب بريد إلكتروني صحيح')
      return
    }
    setEmail('')
    toast.success('تم تسجيل بريدك في النشرة البريدية')
  }

  return (
    <footer className="mt-24 border-t border-line bg-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
              <Code2 className="size-5" strokeWidth={2.4} />
            </span>
            <span className="text-base font-extrabold text-ink">أكاديمية كورسات</span>
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-7 text-body">
            منصة عربية بتجمع كورسات البرمجة والتصميم والمونتاج في مكان واحد، بدروس فيديو ومشاريع
            عملية ومتابعة لتقدّمك في كل كورس.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1.5 text-xs font-semibold text-muted">
            نسخة عرض — البيانات محفوظة على متصفحك
          </p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-ink">المنصة</h4>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link to="/" className="text-body transition-colors hover:text-brand-700">
                الرئيسية
              </Link>
            </li>
            <li>
              <Link to="/courses" className="text-body transition-colors hover:text-brand-700">
                كل الكورسات
              </Link>
            </li>
            <li>
              <Link to="/my-courses" className="text-body transition-colors hover:text-brand-700">
                كورساتي
              </Link>
            </li>
            <li>
              <Link to="/contact" className="text-body transition-colors hover:text-brand-700">
                تواصل معنا
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-ink">التصنيفات</h4>
          <ul className="mt-4 space-y-3 text-sm">
            {categories.map((category) => (
              <li key={category.id}>
                <Link
                  to={`/courses?category=${category.id}`}
                  className="text-body transition-colors hover:text-brand-700"
                >
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-ink">النشرة البريدية</h4>
          <p className="mt-3 text-sm leading-6 text-body">
            أول ما ينزل كورس جديد، يوصلك على بريدك.
          </p>
          <form onSubmit={subscribe} className="mt-4 flex flex-col gap-2 sm:flex-row">
            <Input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="بريدك الإلكتروني"
              aria-label="بريدك الإلكتروني"
              className="h-11"
            />
            <Button type="submit" size="icon" aria-label="اشترك في النشرة" className="shrink-0">
              <Send className="size-4" />
            </Button>
          </form>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} أكاديمية كورسات. جميع الحقوق محفوظة.</p>
          <p className="flex items-center gap-1.5">
            <span>مبنية بـ React و Tailwind CSS</span>
            <ArrowLeft className="size-3.5" />
          </p>
        </div>
      </div>
    </footer>
  )
}
