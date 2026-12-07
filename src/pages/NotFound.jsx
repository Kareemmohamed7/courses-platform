import { Link } from 'react-router-dom'
import { ArrowUpLeft, Compass } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
        <Compass className="size-8" />
      </span>
      <p className="mt-6 text-5xl font-extrabold text-ink">404</p>
      <h1 className="mt-2 text-xl font-extrabold text-ink sm:text-2xl">الصفحة مش موجودة</h1>
      <p className="mt-3 max-w-md text-sm leading-7 text-body">
        الرابط اللي فتحته مش موجود أو اتغيّر. تقدر ترجع للرئيسية أو تتصفّح الكورسات.
      </p>
      <div className="mt-7 flex flex-col gap-2 sm:flex-row">
        <Button asChild>
          <Link to="/">
            الرئيسية
            <ArrowUpLeft className="size-4" />
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link to="/courses">تصفّح الكورسات</Link>
        </Button>
      </div>
    </section>
  )
}
