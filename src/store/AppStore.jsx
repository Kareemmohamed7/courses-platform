import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { seedCourses } from '@/lib/data'

const STORAGE_VERSION = '3'

const KEYS = {
  version: 'cp:version',
  courses: 'cp:courses',
  users: 'cp:users',
  session: 'cp:session',
  enrolled: 'cp:enrolled',
  progress: 'cp:progress',
  messages: 'cp:messages',
}

export const DEMO_ADMIN = { email: 'admin@courses.com', password: 'admin123' }

const seedUsers = [
  {
    id: 'u-admin',
    name: 'إدارة المنصة',
    email: DEMO_ADMIN.email,
    password: DEMO_ADMIN.password,
    role: 'admin',
    joinedAt: '2026-08-01T09:00:00.000Z',
  },
  { id: 'u-1', name: 'سارة محمود', email: null, role: 'student', joinedAt: '2026-09-14T09:00:00.000Z', demo: true },
  { id: 'u-2', name: 'يوسف عادل', email: null, role: 'student', joinedAt: '2026-10-02T09:00:00.000Z', demo: true },
  { id: 'u-3', name: 'نهى إبراهيم', email: null, role: 'student', joinedAt: '2026-10-21T09:00:00.000Z', demo: true },
  { id: 'u-4', name: 'محمود حسن', email: null, role: 'student', joinedAt: '2026-11-03T09:00:00.000Z', demo: true },
]

const seedEnrolled = {
  'u-1': { react: { at: '2026-09-20T09:00:00.000Z' }, javascript: { at: '2026-10-04T09:00:00.000Z' } },
  'u-2': { react: { at: '2026-10-06T09:00:00.000Z' }, uiux: { at: '2026-10-28T09:00:00.000Z' } },
  'u-3': { figma: { at: '2026-10-22T09:00:00.000Z' } },
  'u-4': { video: { at: '2026-11-04T09:00:00.000Z' }, react: { at: '2026-11-10T09:00:00.000Z' } },
}

const seedProgress = {
  'u-1': { react: ['react-1', 'react-2', 'react-3', 'react-4'], javascript: ['js-1', 'js-2'] },
  'u-2': { react: ['react-1'], uiux: ['ux-1', 'ux-2', 'ux-3', 'ux-4', 'ux-5'] },
  'u-3': { figma: ['fig-1', 'fig-2'] },
  'u-4': { video: ['vid-1', 'vid-2', 'vid-3'], react: ['react-1', 'react-2'] },
}

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) ?? fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* التخزين غير متاح (تصفح خاص) — التطبيق يكمل في الذاكرة */
  }
}

function bootstrap() {
  const storedVersion = read(KEYS.version, null)
  if (storedVersion !== STORAGE_VERSION) {
    write(KEYS.version, STORAGE_VERSION)
    write(KEYS.courses, seedCourses)
    write(KEYS.users, seedUsers)
    write(KEYS.enrolled, seedEnrolled)
    write(KEYS.progress, seedProgress)
    write(KEYS.messages, [])
    return {
      courses: seedCourses,
      users: seedUsers,
      enrolled: seedEnrolled,
      progress: seedProgress,
      messages: [],
    }
  }
  return {
    courses: read(KEYS.courses, seedCourses),
    users: read(KEYS.users, seedUsers),
    enrolled: read(KEYS.enrolled, seedEnrolled),
    progress: read(KEYS.progress, seedProgress),
    messages: read(KEYS.messages, []),
  }
}

const StoreContext = createContext(null)

export function StoreProvider({ children }) {
  const [initial] = useState(bootstrap)
  const [courses, setCourses] = useState(initial.courses)
  const [users, setUsers] = useState(initial.users)
  const [enrolled, setEnrolled] = useState(initial.enrolled)
  const [progress, setProgress] = useState(initial.progress)
  const [messages, setMessages] = useState(initial.messages)
  const [session, setSession] = useState(() => read(KEYS.session, null))

  useEffect(() => write(KEYS.courses, courses), [courses])
  useEffect(() => write(KEYS.users, users), [users])
  useEffect(() => write(KEYS.enrolled, enrolled), [enrolled])
  useEffect(() => write(KEYS.progress, progress), [progress])
  useEffect(() => write(KEYS.messages, messages), [messages])
  useEffect(() => write(KEYS.session, session), [session])

  const user = useMemo(
    () => (session ? users.find((item) => item.id === session.id) ?? null : null),
    [session, users],
  )

  const login = useCallback(
    (email, password) => {
      const normalized = String(email ?? '').trim().toLowerCase()
      const found = users.find((item) => item.email && item.email.toLowerCase() === normalized)
      if (!found || found.password !== password) {
        return 'البريد الإلكتروني أو كلمة المرور غير صحيحة'
      }
      setSession({ id: found.id, name: found.name, email: found.email, role: found.role })
      return null
    },
    [users],
  )

  const register = useCallback(
    ({ name, email, password }) => {
      const trimmedName = String(name ?? '').trim()
      const normalized = String(email ?? '').trim().toLowerCase()
      if (trimmedName.length < 3) return 'اكتب الاسم بالكامل'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized)) return 'اكتب بريد إلكتروني صحيح'
      if (String(password ?? '').length < 6) return 'كلمة المرور لازم 6 أحرف على الأقل'
      if (users.some((item) => item.email && item.email.toLowerCase() === normalized)) {
        return 'البريد ده مسجّل بالفعل، جرّب تسجيل الدخول'
      }
      const newUser = {
        id: `u-${Date.now()}`,
        name: trimmedName,
        email: normalized,
        password,
        role: 'student',
        joinedAt: new Date().toISOString(),
      }
      setUsers((prev) => [...prev, newUser])
      setSession({ id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role })
      return null
    },
    [users],
  )

  const logout = useCallback(() => setSession(null), [])

  const enroll = useCallback(
    (courseId) => {
      if (!session) return
      setEnrolled((prev) => {
        const mine = prev[session.id] ?? {}
        if (mine[courseId]) return prev
        return { ...prev, [session.id]: { ...mine, [courseId]: { at: new Date().toISOString() } } }
      })
    },
    [session],
  )

  const isEnrolled = useCallback(
    (courseId) => Boolean(session && enrolled[session.id]?.[courseId]),
    [session, enrolled],
  )

  const completedLessons = useCallback(
    (courseId) => (session ? progress[session.id]?.[courseId] ?? [] : []),
    [session, progress],
  )

  const toggleLesson = useCallback(
    (courseId, lessonId) => {
      if (!session) return
      setProgress((prev) => {
        const mine = prev[session.id] ?? {}
        const current = mine[courseId] ?? []
        const next = current.includes(lessonId)
          ? current.filter((id) => id !== lessonId)
          : [...current, lessonId]
        return { ...prev, [session.id]: { ...mine, [courseId]: next } }
      })
    },
    [session],
  )

  const courseProgress = useCallback(
    (course) => {
      if (!course) return 0
      const total = course.lessons?.length ?? 0
      if (!total) return 0
      const done = completedLessons(course.id).filter((id) =>
        course.lessons.some((item) => item.id === id),
      ).length
      return Math.round((done / total) * 100)
    },
    [completedLessons],
  )

  const saveCourse = useCallback((course) => {
    setCourses((prev) =>
      prev.some((item) => item.id === course.id)
        ? prev.map((item) => (item.id === course.id ? course : item))
        : [course, ...prev],
    )
  }, [])

  const deleteCourse = useCallback((courseId) => {
    setCourses((prev) => prev.filter((item) => item.id !== courseId))
    setEnrolled((prev) => {
      const next = {}
      Object.entries(prev).forEach(([userId, list]) => {
        const { [courseId]: _removed, ...rest } = list
        next[userId] = rest
      })
      return next
    })
  }, [])

  const sendMessage = useCallback((message) => {
    setMessages((prev) => [
      { ...message, id: `m-${Date.now()}`, at: new Date().toISOString() },
      ...prev,
    ])
  }, [])

  const myCourses = useMemo(() => {
    if (!session) return []
    const mine = enrolled[session.id] ?? {}
    return courses.filter((course) => mine[course.id])
  }, [courses, enrolled, session])

  const value = useMemo(
    () => ({
      courses,
      users,
      messages,
      session,
      user,
      isAdmin: session?.role === 'admin',
      enrolled,
      login,
      register,
      logout,
      enroll,
      isEnrolled,
      completedLessons,
      toggleLesson,
      courseProgress,
      saveCourse,
      deleteCourse,
      sendMessage,
      myCourses,
    }),
    [
      courses,
      users,
      messages,
      session,
      user,
      enrolled,
      login,
      register,
      logout,
      enroll,
      isEnrolled,
      completedLessons,
      toggleLesson,
      courseProgress,
      saveCourse,
      deleteCourse,
      sendMessage,
      myCourses,
    ],
  )

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const context = useContext(StoreContext)
  if (!context) throw new Error('useStore must be used inside StoreProvider')
  return context
}
