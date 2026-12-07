import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  BookOpen,
  ChevronDown,
  Code2,
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Search,
  UserRound,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { useStore } from '@/store/AppStore'
import { cn } from '@/lib/utils'
import { initials } from '@/lib/format'

const baseLinks = [
  { to: '/', label: 'الرئيسية' },
  { to: '/courses', label: 'الكورسات' },
  { to: '/contact', label: 'تواصل معنا' },
]

export function Brand({ onClick }) {
  return (
    <Link to="/" onClick={onClick} className="flex items-center gap-2.5">
      <span className="flex size-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-soft">
        <Code2 className="size-5" strokeWidth={2.4} />
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-base font-extrabold text-ink">أكاديمية كورسات</span>
        <span className="text-[11px] font-medium text-muted">تعلّم · طبّق · اشتغل</span>
      </span>
    </Link>
  )
}

function navClass({ isActive }) {
  return cn(
    'relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
    isActive ? 'text-brand-700' : 'text-body hover:text-ink',
    isActive && 'after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-brand-600',
  )
}

function MobileDrawer() {
  const { session, user, isAdmin, logout } = useStore()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const links = [...baseLinks]
  if (session && !isAdmin) links.push({ to: '/my-courses', label: 'كورساتي' })
  if (isAdmin) links.push({ to: '/admin', label: 'لوحة التحكم' })

  const go = (to) => {
    setOpen(false)
    navigate(to)
  }

  const signOut = () => {
    setOpen(false)
    logout()
    navigate('/')
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" className="md:hidden" aria-label="فتح القائمة">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="p-0">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <Brand onClick={() => setOpen(false)} />
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <p className="px-3 pb-2 text-[11px] font-bold tracking-wide text-muted">التنقل</p>
          <ul className="space-y-1">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center justify-between rounded-xl px-3 py-3 text-sm font-semibold transition-colors',
                      isActive ? 'bg-brand-50 text-brand-700' : 'text-body hover:bg-slate-50 hover:text-ink',
                    )
                  }
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-line pt-4">
            <p className="px-3 pb-2 text-[11px] font-bold tracking-wide text-muted">حسابك</p>
            {session ? (
              <div className="rounded-xl border border-line bg-slate-50/70 p-3">
                <div className="flex items-center gap-3">
                  <Avatar className="size-10">
                    <AvatarFallback>{initials(user?.name ?? '')}</AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-ink">{user?.name}</p>
                    <p className="truncate text-xs text-muted">{isAdmin ? 'حساب إدارة' : 'طالب'}</p>
                  </div>
                </div>
                <Button variant="outline" className="mt-3 w-full" onClick={signOut}>
                  <LogOut className="size-4" />
                  تسجيل الخروج
                </Button>
              </div>
            ) : (
              <div className="space-y-2 px-1">
                <Button className="w-full" onClick={() => go('/login')}>
                  تسجيل الدخول
                </Button>
                <Button variant="outline" className="w-full" onClick={() => go('/login?mode=register')}>
                  إنشاء حساب جديد
                </Button>
              </div>
            )}
          </div>
        </nav>

        <div className="border-t border-line px-5 py-4">
          <p className="text-xs leading-6 text-muted">
            كورسات عربية بمشاريع عملية، متابعة تقدّم، وشهادة إتمام.
          </p>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export function SiteHeader() {
  const { session, user, isAdmin, logout } = useStore()
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setScrolled(window.scrollY > 8)
  }, [location.pathname])

  const links = [...baseLinks]
  if (session && !isAdmin) links.push({ to: '/my-courses', label: 'كورساتي' })
  if (isAdmin) links.push({ to: '/admin', label: 'لوحة التحكم' })

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-colors duration-200',
        scrolled
          ? 'border-line bg-white/85 backdrop-blur-md supports-[backdrop-filter]:bg-white/70'
          : 'border-transparent bg-surface/80 backdrop-blur-sm',
      )}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 lg:h-[72px]">
        <Brand />

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={navClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            variant="ghost"
            size="icon"
            aria-label="ابحث عن كورس"
            onClick={() => navigate('/courses')}
          >
            <Search className="size-5" />
          </Button>

          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-xl border border-line bg-white py-1.5 pe-2 ps-1.5 text-sm font-semibold text-ink transition-colors hover:border-brand-200 hover:bg-brand-50/40">
                  <Avatar className="size-8">
                    <AvatarFallback className="text-xs">{initials(user?.name ?? '')}</AvatarFallback>
                  </Avatar>
                  <span className="max-w-28 truncate">{user?.name}</span>
                  <ChevronDown className="size-4 text-muted" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>{isAdmin ? 'حساب إدارة' : 'حساب طالب'}</DropdownMenuLabel>
                {!isAdmin ? (
                  <DropdownMenuItem asChild>
                    <Link to="/my-courses">
                      <BookOpen className="size-4" />
                      كورساتي
                    </Link>
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem asChild>
                    <Link to="/admin">
                      <LayoutDashboard className="size-4" />
                      لوحة التحكم
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <Link to="/courses">
                    <GraduationCap className="size-4" />
                    تصفّح الكورسات
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/contact">
                    <Mail className="size-4" />
                    تواصل معنا
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => {
                    logout()
                    navigate('/')
                  }}
                  className="text-rose-600 data-[highlighted]:bg-rose-50 data-[highlighted]:text-rose-700"
                >
                  <LogOut className="size-4" />
                  تسجيل الخروج
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" asChild>
                <Link to="/login">
                  <UserRound className="size-4" />
                  تسجيل الدخول
                </Link>
              </Button>
              <Button asChild>
                <Link to="/login?mode=register">ابدأ التعلم</Link>
              </Button>
            </>
          )}
        </div>

        <MobileDrawer />
      </div>
    </header>
  )
}
