import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowUpLeft, CheckCircle2, Eye, EyeOff, Lock, Mail, UserRound } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useStore, DEMO_ADMIN } from '@/store/AppStore'
import { images } from '@/lib/data'

const benefits = [
  'كل كورساتك وتقدّمك في حساب واحد',
  'ترجع تكمّل من نفس الدرس اللي وقفت عنده',
  'شهادة إتمام بعد ما تخلص الكورس',
]

export default function Login() {
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const { login, register, session, isAdmin } = useStore()

  const initialMode = params.get('mode') === 'register' ? 'register' : 'login'
  const [mode, setMode] = useState(initialMode)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  const redirect = params.get('redirect') ?? ''

  useEffect(() => {
    if (session) navigate(isAdmin ? '/admin' : redirect || '/', { replace: true })
  }, [session, isAdmin, navigate, redirect])

  const changeMode = (value) => {
    setMode(value)
    setError('')
    const next = new URLSearchParams(params)
    if (value === 'register') next.set('mode', 'register')
    else next.delete('mode')
    setParams(next, { replace: true })
  }

  const update = (key) => (event) => setForm((prev) => ({ ...prev, [key]: event.target.value }))

  const submit = (event) => {
    event.preventDefault()
    setError('')

    if (mode === 'login') {
      const message = login(form.email, form.password)
      if (message) {
        setError(message)
        return
      }
      toast.success('تم تسجيل الدخول')
      return
    }

    const message = register(form)
    if (message) {
      setError(message)
      return
    }
    toast.success('تم إنشاء حسابك')
  }

  return (
    <section className="container-page py-10 lg:py-16">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-line bg-card shadow-lift lg:grid-cols-2">
        <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 p-8 text-white lg:flex">
          <div className="pointer-events-none absolute inset-0 opacity-20 grid-lines" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-bold">
              أكاديمية كورسات
            </span>
            <h2 className="mt-5 text-2xl font-extrabold leading-relaxed">
              حساب واحد يفتح لك كل الكورسات
            </h2>
            <ul className="mt-6 space-y-3">
              {benefits.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm leading-7 text-brand-50">
                  <CheckCircle2 className="mt-1 size-4 shrink-0 text-white" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-8 overflow-hidden rounded-2xl">
            <img src={images.student} alt="طالبة بتتعلم أونلاين" className="aspect-[4/3] w-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-4">
              <p className="text-sm font-bold">ابدأ من أي مستوى</p>
              <p className="mt-1 text-xs text-white/80">مسار كامل لكل تصنيف على المنصة</p>
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <Tabs value={mode} onValueChange={changeMode}>
            <TabsList className="w-full">
              <TabsTrigger value="login" className="flex-1">
                تسجيل الدخول
              </TabsTrigger>
              <TabsTrigger value="register" className="flex-1">
                حساب جديد
              </TabsTrigger>
            </TabsList>

            <TabsContent value="login" className="mt-6">
              <h1 className="text-xl font-extrabold text-ink">أهلًا بيك تاني</h1>
              <p className="mt-1 text-sm text-muted">ادخل ببريدك وكلمة المرور وكمّل من حيث ما وقفت.</p>

              <form onSubmit={submit} className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="login-email">البريد الإلكتروني</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
                    <Input
                      id="login-email"
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="name@example.com"
                      className="pr-10"
                      autoComplete="email"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="login-password">كلمة المرور</Label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
                    <Input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={update('password')}
                      placeholder="••••••"
                      className="px-10"
                      autoComplete="current-password"
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:bg-slate-100 hover:text-ink"
                      aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                {error ? (
                  <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                    {error}
                  </p>
                ) : null}

                <Button type="submit" size="lg" className="w-full">
                  دخول
                  <ArrowUpLeft className="size-4" />
                </Button>
              </form>

              <div className="mt-5 rounded-xl border border-dashed border-line bg-surface px-4 py-3">
                <p className="text-xs font-bold text-ink">دخول لوحة التحكم للتجربة</p>
                <p className="mt-1 text-xs text-muted" dir="ltr">
                  {DEMO_ADMIN.email} / {DEMO_ADMIN.password}
                </p>
              </div>

              <p className="mt-5 text-center text-sm text-muted">
                مفيش حساب؟{' '}
                <button
                  type="button"
                  onClick={() => changeMode('register')}
                  className="font-bold text-brand-700 hover:underline"
                >
                  اعمل حساب جديد
                </button>
              </p>
            </TabsContent>

            <TabsContent value="register" className="mt-6">
              <h1 className="text-xl font-extrabold text-ink">اعمل حسابك في دقيقة</h1>
              <p className="mt-1 text-sm text-muted">اسمك وبريدك وكلمة مرور، وتبدأ أول كورس فورًا.</p>

              <form onSubmit={submit} className="mt-6 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="register-name">الاسم</Label>
                  <div className="relative">
                    <UserRound className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
                    <Input
                      id="register-name"
                      value={form.name}
                      onChange={update('name')}
                      placeholder="اسمك بالكامل"
                      className="pr-10"
                      autoComplete="name"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="register-email">البريد الإلكتروني</Label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
                    <Input
                      id="register-email"
                      type="email"
                      value={form.email}
                      onChange={update('email')}
                      placeholder="name@example.com"
                      className="pr-10"
                      autoComplete="email"
                      dir="ltr"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="register-password">كلمة المرور</Label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
                    <Input
                      id="register-password"
                      type={showPassword ? 'text' : 'password'}
                      value={form.password}
                      onChange={update('password')}
                      placeholder="6 أحرف على الأقل"
                      className="px-10"
                      autoComplete="new-password"
                      dir="ltr"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      className="absolute top-1/2 left-3 -translate-y-1/2 rounded-md p-1 text-muted transition-colors hover:bg-slate-100 hover:text-ink"
                      aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                    >
                      {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                    </button>
                  </div>
                </div>

                {error ? (
                  <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                    {error}
                  </p>
                ) : null}

                <Button type="submit" size="lg" className="w-full">
                  إنشاء الحساب
                  <ArrowUpLeft className="size-4" />
                </Button>
              </form>

              <p className="mt-5 text-center text-sm text-muted">
                عندك حساب؟{' '}
                <button
                  type="button"
                  onClick={() => changeMode('login')}
                  className="font-bold text-brand-700 hover:underline"
                >
                  ادخل من هنا
                </button>
              </p>
            </TabsContent>
          </Tabs>

          <p className="mt-6 text-center text-xs leading-6 text-muted">
            بالدخول أنت موافق على استخدام المنصة لأغراض التعلم.{' '}
            <Link to="/contact" className="font-semibold text-brand-700 hover:underline">
              عندك سؤال؟
            </Link>
          </p>
        </div>
      </div>
    </section>
  )
}
