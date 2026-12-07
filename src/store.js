import { useEffect, useState, useCallback } from 'react'

const seed = [
  ['React من الصفر', 'React', 'برمجة', 499, 4.9, '#ccfbf1', 'تعلم React من الأساسيات: المكونات، الـState، الـHooks وبناء مشروع كامل.', ['مقدمة', 'JSX', 'Components', 'State', 'Hooks', 'مشروع التطبيق']],
  ['JavaScript للمبتدئين', 'JS', 'برمجة', 399, 4.8, '#fef3c7', 'أساسيات جافاسكريبت من المتغيرات للدوال والـDOM والـAPIs.', ['المتغيرات', 'الدوال', 'المصفوفات', 'DOM', 'Fetch']],
  ['Node.js و API', 'Node', 'برمجة', 449, 4.7, '#dcfce7', 'بناء API كامل بـNode.js وExpress وقاعدة بيانات.', ['مقدمة Node', 'Express', 'Routes', 'Database', 'Auth']],
  ['بايثون للمبتدئين', 'Python', 'برمجة', 349, 4.8, '#e0e7ff', 'ابدأ برمجة بلغة بايثون بسهولة.', ['التثبيت', 'الأساسيات', 'الدوال', 'الملفات']],
  ['تصميم جرافيك', 'Design', 'جرافيك', 299, 4.7, '#fce7f3', 'أساسيات التصميم والألوان والخطوط وصناعة هوية بصرية.', ['مبادئ التصميم', 'الألوان', 'الخطوط', 'الشعارات']],
  ['مونتاج الفيديو', 'Video', 'مونتاج', 349, 4.8, '#dbeafe', 'مونتاج فيديوهات احترافية للسوشيال ميديا.', ['الواجهة', 'القص', 'الصوت', 'المؤثرات', 'التصدير']],
  ['تصميم UI/UX', 'UI/UX', 'جرافيك', 399, 4.9, '#ffedd5', 'تصميم واجهات وتجربة مستخدم باستخدام Figma.', ['مقدمة', 'Wireframes', 'Figma', 'Prototype']],
  ['Git و GitHub', 'Git', 'برمجة', 149, 4.6, '#f3f4f6', 'تحكم في نسخ مشروعك وشارك شغلك.', ['Git الأساسي', 'Branches', 'GitHub']],
].map((c, i) => ({
  id: 'c' + (i + 1), title: c[0], badge: c[1], category: c[2], price: c[3], rating: c[4], color: c[5], description: c[6], published: true,
  lessons: c[7].map((t, j) => ({ id: `c${i + 1}l${j + 1}`, title: t, video: '', minutes: 8 + ((i + j) * 3) % 14 })),
}))

const read = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch { return d } }
const write = (k, v) => localStorage.setItem(k, JSON.stringify(v))

export const ADMIN = { email: 'admin@courses.com', password: 'admin123' }

export function useStore() {
  const [courses, setCourses] = useState(() => read('cp_courses', seed))
  const [users, setUsers] = useState(() => read('cp_users', []))
  const [session, setSession] = useState(() => read('cp_session', null))
  const [progress, setProgress] = useState(() => read('cp_progress', {}))   // { email: { courseId: [lessonId] } }
  const [enrolled, setEnrolled] = useState(() => read('cp_enrolled', {}))   // { email: [courseId] }
  useEffect(() => write('cp_courses', courses), [courses])
  useEffect(() => write('cp_users', users), [users])
  useEffect(() => write('cp_session', session), [session])
  useEffect(() => write('cp_progress', progress), [progress])
  useEffect(() => write('cp_enrolled', enrolled), [enrolled])

  const login = useCallback((email, password) => {
    if (email === ADMIN.email && password === ADMIN.password) { setSession({ email, name: 'الأدمن', role: 'admin' }); return null }
    const u = users.find(x => x.email === email && x.password === password)
    if (!u) return 'البريد أو كلمة المرور غير صحيحة'
    setSession({ email: u.email, name: u.name, role: 'student' }); return null
  }, [users])
  const register = useCallback((name, email, password) => {
    if (!name || !email || password.length < 6) return 'اكتب الاسم والبريد وكلمة مرور 6 أحرف على الأقل'
    if (users.some(u => u.email === email) || email === ADMIN.email) return 'البريد مستخدم من قبل'
    setUsers([...users, { name, email, password }]); setSession({ email, name, role: 'student' }); return null
  }, [users])
  const logout = () => setSession(null)
  const enroll = id => session && setEnrolled(e => ({ ...e, [session.email]: [...new Set([...(e[session.email] || []), id])] }))
  const isEnrolled = id => !!session && (enrolled[session.email] || []).includes(id)
  const done = id => (session && progress[session.email]?.[id]) || []
  const toggleLesson = (cid, lid) => setProgress(p => {
    const mine = p[session.email] || {}; const cur = mine[cid] || []
    return { ...p, [session.email]: { ...mine, [cid]: cur.includes(lid) ? cur.filter(x => x !== lid) : [...cur, lid] } }
  })
  const saveCourse = c => setCourses(cs => cs.some(x => x.id === c.id) ? cs.map(x => x.id === c.id ? c : x) : [...cs, c])
  const deleteCourse = id => setCourses(cs => cs.filter(c => c.id !== id))
  return { courses, session, login, register, logout, enroll, isEnrolled, done, toggleLesson, saveCourse, deleteCourse, users, enrolled }
}
