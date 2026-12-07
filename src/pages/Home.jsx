import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import {
  ArrowUpLeft,
  BadgeCheck,
  BookOpenCheck,
  Clock3,
  Code2,
  Film,
  GraduationCap,
  Infinity as InfinityIcon,
  Layers,
  MonitorPlay,
  Palette,
  PlayCircle,
  Search,
  Sparkles,
  Star,
  Users,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { CourseCard } from '@/components/course/CourseCard'
import { SectionHeading, EmptyState } from '@/components/Section'
import { Reveal, Stagger, StaggerItem } from '@/components/Reveal'
import { RatingStars } from '@/components/RatingStars'
import { useStore } from '@/store/AppStore'
import { categories, courseStats, faqs, images, instructors, testimonials } from '@/lib/data'
import { formatNumber } from '@/lib/format'

const categoryIcons = { code: Code2, palette: Palette, film: Film }

const features = [
  {
    icon: MonitorPlay,
    title: 'دروس فيديو منظمة',
    text: 'كل كورس مقسّم لدروس قصيرة، تشوفها بالترتيب وتعلّم الدرس كـ«خلصت» وتكمّل.',
  },
  {
    icon: Layers,
    title: 'مشاريع عملية',
    text: 'مشروع صغير في كل وحدة، ومشروع تخرج في الآخر تحطه في البورتفوليو.',
  },
  {
    icon: BookOpenCheck,
    title: 'متابعة تقدّمك',
    text: 'نسبة إتمامك محفوظة في حسابك، وترجع تكمّل من نفس الدرس اللي وقفت عنده.',
  },
  {
    icon: BadgeCheck,
    title: 'شهادة إتمام',
    text: 'لما توصل 100% في الكورس، شهادة إتمام بتظهر في حسابك باسمك.',
  },
  {
    icon: InfinityIcon,
    title: 'وصول دائم',
    text: 'الاشتراك بيفتح لك الكورس بشكل دائم، مع تحديثات الدروس اللي بتنزل بعد كده.',
  },
  {
    icon: GraduationCap,
    title: 'مسار واضح للمبتدئين',
    text: 'كل تصنيف فيه مسار مقترح يبدأ من الأساسيات ويوصلك للمستوى المتقدم.',
  },
]

const steps = [
  {
    title: 'اختار الكورس',
    text: 'ابدأ من التصنيف اللي يهمك، واقرأ محتوى الكورس والدروس قبل ما تشترك.',
  },
  {
    title: 'سجّل حسابك',
    text: 'حساب واحد بيفتح لك كل كورساتك وتقدّمك، من الموبايل أو الكمبيوتر.',
  },
  {
    title: 'ابدأ التعلم',
    text: 'شوف الدرس، علّمه كمكتمل، وتابع نسبتك لحد ما تخلص وتاخد الشهادة.',
  },
]

function Hero() {
  const { courses } = useStore()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const reduce = useReducedMotion()
  const stats = useMemo(() => courseStats(courses), [courses])

  const submit = (event) => {
    event.preventDefault()
    navigate(query.trim() ? `/courses?q=${encodeURIComponent(query.trim())}` : '/courses')
  }

  const motionProps = reduce
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 hero-glow" />
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" />

      <div className="container-page relative grid items-center gap-12 py-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-20">
        <motion.div {...motionProps}>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-white/80 px-3 py-1.5 text-xs font-bold text-brand-700 shadow-soft">
            <Sparkles className="size-3.5" />
            منصة عربية للتعليم التقني
          </span>

          <h1 className="mt-5 text-[32px] font-extrabold leading-[1.25] text-ink xs:text-4xl sm:text-5xl lg:text-[54px] lg:leading-[1.2]">
            تعلّم البرمجة والتصميم
            <span className="mt-1 block text-brand-700">من الصفر إلى الاحتراف</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-8 text-body sm:text-base">
            كورسات عربية بمشاريع عملية، متابعة تقدّم، وشهادة إتمام. ابدأ من أول درس ووصّل لمستوى
            الشغل الحقيقي في السوق.
          </p>

          <form onSubmit={submit} className="mt-7 flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-muted" />
              <Input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="ابحث عن كورس، مثل React أو Figma"
                aria-label="ابحث عن كورس"
                className="h-12 rounded-xl bg-white pr-10 text-sm shadow-soft"
              />
            </div>
            <Button type="submit" size="lg" className="h-12 shrink-0">
              ابحث
              <ArrowUpLeft className="size-4" />
            </Button>
          </form>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-4 text-brand-600" />
              {formatNumber(stats.students)} طالب
            </span>
            <span className="inline-flex items-center gap-1.5">
              <PlayCircle className="size-4 text-brand-600" />
              {stats.courses} كورس
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock3 className="size-4 text-brand-600" />
              {stats.hours} ساعة محتوى
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Star className="size-4 fill-gold text-gold" />
              <span dir="ltr">{stats.rating.toFixed(1)}</span> متوسط التقييم
            </span>
          </div>
        </motion.div>

        <motion.div
          className="relative"
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/60 bg-white shadow-lift">
            <img
              src={images.hero}
              alt="طالبة بتذاكر على لابتوب"
              className="aspect-[4/3] w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-5 pt-16">
              <p className="text-sm font-bold text-white">ابدأ من أي مستوى</p>
              <p className="mt-1 text-xs text-white/80">مسار كامل لكل تصنيف، من الأساسيات للتطبيق</p>
            </div>
          </div>

          <div className="absolute -top-4 -right-3 hidden rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-lift backdrop-blur sm:block">
            <div className="flex items-center gap-2">
              <RatingStars value={5} />
              <span className="text-sm font-extrabold text-ink" dir="ltr">
                {stats.rating.toFixed(1)}
              </span>
            </div>
            <p className="mt-1 text-[11px] font-medium text-muted">تقييم الطلبة على الكورسات</p>
          </div>

          <div className="absolute -bottom-5 -left-3 hidden w-52 rounded-2xl border border-line bg-white/95 p-4 shadow-lift backdrop-blur sm:block">
            <div className="flex items-center justify-between text-xs font-bold text-ink">
              <span>تقدّمك في الكورس</span>
              <span className="text-brand-700">68%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[68%] rounded-full bg-brand-600" />
            </div>
            <p className="mt-2 text-[11px] text-muted">5 من 9 دروس مكتملة</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function CategorySection() {
  const { courses } = useStore()

  return (
    <section className="container-page py-16 lg:py-20">
      <SectionHeading
        eyebrow="التصنيفات"
        title="ابدأ من المجال اللي يهمك"
        description="كل تصنيف فيه كورسات مرتبة من المبتدئ للمتقدم، تقدر تدخل عليه وتشوف المسار كامل."
        action={
          <Button variant="outline" asChild>
            <Link to="/courses">
              كل الكورسات
              <ArrowUpLeft className="size-4" />
            </Link>
          </Button>
        }
      />

      <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((category) => {
          const Icon = categoryIcons[category.icon] ?? Code2
          const count = courses.filter((course) => course.category === category.id).length

          return (
            <StaggerItem key={category.id}>
              <Link
                to={`/courses?category=${category.id}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-brand-200 hover:shadow-lift"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon className="size-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-ink">{category.label}</h3>
                <p className="mt-2 flex-1 text-sm leading-7 text-muted">{category.description}</p>
                <span className="mt-5 inline-flex items-center justify-between border-t border-line pt-4 text-sm font-bold text-brand-700">
                  {count} كورسات
                  <ArrowUpLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
                </span>
              </Link>
            </StaggerItem>
          )
        })}
      </Stagger>
    </section>
  )
}

function FeaturedCourses() {
  const { courses } = useStore()
  const featured = courses.filter((course) => course.published).slice(0, 6)

  return (
    <section className="border-y border-line bg-white py-16 lg:py-20">
      <div className="container-page">
        <SectionHeading
          eyebrow="الكورسات"
          title="الأكثر طلبًا على المنصة"
          description="كورسات بيبدأها الطلبة أكتر من غيرها، وكلها بمشاريع عملية ومتابعة تقدّم."
          action={
            <Button asChild>
              <Link to="/courses">
                تصفّح كل الكورسات
                <ArrowUpLeft className="size-4" />
              </Link>
            </Button>
          }
        />

        {featured.length ? (
          <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((course) => (
              <StaggerItem key={course.id} className="h-full">
                <CourseCard course={course} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <EmptyState
            className="mt-8"
            icon={PlayCircle}
            title="مفيش كورسات منشورة حاليًا"
            description="أول ما ينشر كورس جديد هيظهر هنا."
          />
        )}
      </div>
    </section>
  )
}

function FeatureSection() {
  return (
    <section className="container-page py-16 lg:py-20">
      <SectionHeading
        align="center"
        eyebrow="ليه تتعلم هنا"
        title="تجربة تعلم معمولة إنك تخلص، مش بس تبدأ"
        description="مش فيديوهات متفرقة. كل حاجة في مكانها: الدرس، التمرين، التقدّم، والشهادة."
      />

      <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <StaggerItem key={feature.title}>
            <div className="h-full rounded-2xl border border-line bg-card p-6 shadow-soft">
              <span className="flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
                <feature.icon className="size-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-ink">{feature.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted">{feature.text}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}

function HowItWorks() {
  return (
    <section className="border-y border-line bg-white py-16 lg:py-20">
      <div className="container-page grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700">
            إزاي بتبدأ
          </span>
          <h2 className="mt-4 text-2xl font-extrabold text-ink sm:text-3xl lg:text-[32px]">
            ثلاث خطوات وتكون بدأت أول درس
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-7 text-body sm:text-[15px]">
            مفيش تعقيد ولا خطوات زيادة. اختار، سجّل، وابدأ. تقدّمك بيتحفظ لوحده في حسابك.
          </p>

          <ol className="mt-8 space-y-5">
            {steps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-600 text-sm font-extrabold text-white">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-base font-bold text-ink">{step.title}</h3>
                  <p className="mt-1 text-sm leading-7 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>

          <Button className="mt-8" asChild>
            <Link to="/courses">
              ابدأ الآن
              <ArrowUpLeft className="size-4" />
            </Link>
          </Button>
        </Reveal>

        <Reveal delay={0.1} className="relative">
          <div className="overflow-hidden rounded-3xl border border-line bg-slate-100 shadow-lift">
            <img
              src={images.designer}
              alt="مصمم بيشتغل على واجهة على شاشة"
              className="aspect-[4/3] w-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 right-4 hidden items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-lift sm:flex">
            <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <BadgeCheck className="size-5" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink">شهادة إتمام</p>
              <p className="text-[11px] text-muted">بعد آخر درس في الكورس</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

function InstructorSection() {
  return (
    <section className="container-page py-16 lg:py-20">
      <SectionHeading
        eyebrow="المدربون"
        title="ناس بتشتغل فعلًا في المجال"
        description="كل مدرب بيشرح من خبرة عملية في مشاريع حقيقية، وبيركّز على اللي بتحتاجه في الشغل."
      />

      <Stagger className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {instructors.map((person) => (
          <StaggerItem key={person.id}>
            <article className="h-full overflow-hidden rounded-2xl border border-line bg-card shadow-soft">
              <img
                src={person.image}
                alt={person.name}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <h3 className="text-base font-bold text-ink">{person.name}</h3>
                <p className="mt-0.5 text-xs font-semibold text-brand-700">{person.title}</p>
                <p className="mt-3 text-sm leading-7 text-muted">{person.bio}</p>
                <div className="mt-4 flex items-center justify-between border-t border-line pt-4 text-xs font-semibold text-body">
                  <span className="inline-flex items-center gap-1.5">
                    <PlayCircle className="size-4 text-brand-600" />
                    {person.courses} كورسات
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="size-4 text-brand-600" />
                    {formatNumber(person.students)} طالب
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="size-4 fill-gold text-gold" />
                    <span dir="ltr">{person.rating}</span>
                  </span>
                </div>
              </div>
            </article>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}

function Testimonials() {
  return (
    <section className="border-y border-line bg-white py-16 lg:py-20">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="آراء الطلبة"
          title="اللي خلصوا كورسات بيقولوا إيه"
          description="آراء من طلبة اشتركوا في الكورسات وطبّقوا اللي اتعلموه في مشاريعهم."
        />

        <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {testimonials.map((item) => (
            <StaggerItem key={item.id}>
              <figure className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5">
                <RatingStars value={item.rating} />
                <blockquote className="mt-3 flex-1 text-sm leading-7 text-body">
                  «{item.quote}»
                </blockquote>
                <figcaption className="mt-4 flex items-center gap-3 border-t border-line pt-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="size-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="text-sm font-bold text-ink">{item.name}</p>
                    <p className="text-xs text-muted">{item.role}</p>
                  </div>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function FaqSection() {
  return (
    <section className="container-page py-16 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <Badge variant="default" className="mb-4">
            أسئلة شائعة
          </Badge>
          <h2 className="text-2xl font-extrabold text-ink sm:text-3xl lg:text-[32px]">
            عندك سؤال؟ غالبًا الإجابة هنا
          </h2>
          <p className="mt-3 text-sm leading-7 text-body sm:text-[15px]">
            ولو لقيت سؤال مش موجود، ابعتهولنا من صفحة «تواصل معنا» وهنرد عليك.
          </p>
          <Button variant="outline" className="mt-6" asChild>
            <Link to="/contact">
              تواصل معنا
              <ArrowUpLeft className="size-4" />
            </Link>
          </Button>
        </Reveal>

        <Reveal delay={0.1}>
          <Accordion type="single" collapsible className="rounded-2xl border border-line bg-card px-5 shadow-soft">
            {faqs.map((item) => (
              <AccordionItem key={item.id} value={item.id}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>{item.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  )
}

function CtaBand() {
  return (
    <section className="container-page pb-4">
      <Reveal className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 px-6 py-12 text-center shadow-lift sm:px-10 lg:py-16">
        <div className="pointer-events-none absolute inset-0 opacity-20 grid-lines" />
        <div className="relative mx-auto max-w-2xl">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl lg:text-[34px]">
            جاهز تبدأ أول خطوة؟
          </h2>
          <p className="mt-3 text-sm leading-7 text-brand-100 sm:text-base">
            اختار كورس واحد وابدأ النهاردة. أول درس مجاني للتصفح، والباقي بيمشي معاك خطوة بخطوة.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button size="lg" className="w-full bg-white text-brand-700 hover:bg-brand-50 sm:w-auto" asChild>
              <Link to="/courses">تصفّح الكورسات</Link>
            </Button>
            <Button
              size="lg"
              variant="ghost"
              className="w-full text-white hover:bg-white/10 hover:text-white sm:w-auto"
              asChild
            >
              <Link to="/login?mode=register">إنشاء حساب</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <CategorySection />
      <FeaturedCourses />
      <FeatureSection />
      <HowItWorks />
      <InstructorSection />
      <Testimonials />
      <FaqSection />
      <CtaBand />
    </>
  )
}
