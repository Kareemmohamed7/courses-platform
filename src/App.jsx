import React, { useEffect, useState } from 'react'
import { useStore, ADMIN } from './store.js'

const useHash = () => {
  const [h, setH] = useState(location.hash || '#/')
  useEffect(() => { const f = () => { setH(location.hash || '#/'); window.scrollTo(0, 0) }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f) }, [])
  return h.slice(1)
}
const go = p => { location.hash = p }
const EGP = n => `${n.toLocaleString('en-US')} ج`

function Nav({ s }) {
  const { session } = s
  return (
    <header className="nav">
      <a className="logo" href="#/">أكاديمية كورسات</a>
      <nav>
        <a href="#/">الكورسات</a>
        {session?.role === 'student' && <a href="#/my">كورساتي</a>}
        {session?.role === 'admin' && <a href="#/admin">لوحة الأدمن</a>}
        {session ? <><span className="who">{session.name}</span><button className="btn ghost" onClick={() => { s.logout(); go('/') }}>خروج</button></> : <a className="btn primary" href="#/login">تسجيل الدخول</a>}
      </nav>
    </header>
  )
}

function Thumb({ c }) { return <div className="thumb" style={{ background: c.color }}>{c.badge}</div> }

function Card({ c }) {
  return (
    <a className="card" href={`#/course/${c.id}`}>
      <Thumb c={c} />
      <div className="cbody">
        <b>{c.title}</b>
        <small>⭐ {c.rating} · {c.lessons.length} دروس · {c.category}</small>
        <div className="price">{EGP(c.price)}</div>
      </div>
    </a>
  )
}

function Home({ s }) {
  const [q, setQ] = useState(''); const [cat, setCat] = useState('الكل')
  const cats = ['الكل', ...new Set(s.courses.map(c => c.category))]
  const list = s.courses.filter(c => c.published && (cat === 'الكل' || c.category === cat) && c.title.toLowerCase().includes(q.toLowerCase()))
  return <>
    <section className="hero"><div><h1>اتعلم برمجة وتصميم<br />من الصفر للاحتراف</h1><p>كورسات بالعربي، فيديوهات + تتبع تقدمك</p>
      <input className="search" placeholder="ابحث عن كورس..." value={q} onChange={e => setQ(e.target.value)} /></div><div className="code">&lt;/&gt;</div></section>
    <section className="sec">
      <div className="chips">{cats.map(c => <button key={c} className={'chip' + (c === cat ? ' on' : '')} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="grid">{list.map(c => <Card key={c.id} c={c} />)}</div>
      {!list.length && <p className="empty">لا توجد كورسات مطابقة</p>}
    </section>
  </>
}

function Course({ s, id }) {
  const c = s.courses.find(x => x.id === id)
  if (!c) return <div className="sec"><p className="empty">الكورس غير موجود</p></div>
  const enrolled = s.isEnrolled(c.id)
  const buy = () => { if (!s.session) return go('/login'); if (s.session.role === 'admin') return alert('الأدمن لا يشترك'); if (confirm(`تأكيد الاشتراك في "${c.title}" مقابل ${EGP(c.price)}؟ (دفع تجريبي)`)) { s.enroll(c.id); go('/learn/' + c.id) } }
  return <section className="sec detail">
    <div className="dmain"><Thumb c={c} /><h1>{c.title}</h1><p>{c.description}</p>
      <h3>محتوى الكورس ({c.lessons.length} دروس)</h3>
      <ol className="lessons">{c.lessons.map(l => <li key={l.id}><span>{l.title}</span><small>{l.minutes} د</small></li>)}</ol></div>
    <aside className="buy"><div className="price big">{EGP(c.price)}</div><small>⭐ {c.rating} · {c.category}</small>
      {enrolled ? <button className="btn primary full" onClick={() => go('/learn/' + c.id)}>كمّل التعلم</button> : <button className="btn primary full" onClick={buy}>اشترك الآن</button>}
      <ul><li>وصول دائم</li><li>فيديوهات بالعربي</li><li>تتبع تقدمك</li></ul></aside>
  </section>
}

function Learn({ s, id }) {
  const c = s.courses.find(x => x.id === id)
  const [cur, setCur] = useState(0)
  if (!c) return null
  if (!s.session) { go('/login'); return null }
  if (!s.isEnrolled(c.id)) return <div className="sec"><p className="empty">لازم تشترك في الكورس الأول. <a href={`#/course/${c.id}`}>صفحة الكورس</a></p></div>
  const d = s.done(c.id), pct = Math.round(d.length / c.lessons.length * 100), l = c.lessons[cur]
  const yt = l.video && (l.video.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{11})/) || [])[1]
  return <section className="sec learn">
    <div className="player"><div className="video">{yt ? <iframe title={l.title} src={`https://www.youtube.com/embed/${yt}`} allowFullScreen /> : <div className="ph">▶<small>لا يوجد فيديو لهذا الدرس بعد</small></div>}</div>
      <h2>{cur + 1}. {l.title}</h2>
      <div className="actions"><button className={'btn ' + (d.includes(l.id) ? 'ghost' : 'primary')} onClick={() => s.toggleLesson(c.id, l.id)}>{d.includes(l.id) ? '✓ تم (إلغاء)' : 'تحديد كمكتمل'}</button>
        {cur < c.lessons.length - 1 && <button className="btn ghost" onClick={() => setCur(cur + 1)}>الدرس التالي</button>}</div></div>
    <aside className="side"><b>{c.title}</b><small>{pct}% مكتمل</small><div className="bar"><i style={{ width: pct + '%' }} /></div>
      {c.lessons.map((x, i) => <button key={x.id} className={'ls' + (i === cur ? ' on' : '')} onClick={() => setCur(i)}>{d.includes(x.id) ? '✓' : i === cur ? '▶' : '○'} {i + 1}. {x.title}</button>)}
      {pct === 100 && <div className="cert">🎉 أنهيت الكورس!</div>}</aside>
  </section>
}

function My({ s }) {
  if (!s.session) { go('/login'); return null }
  const mine = s.courses.filter(c => s.isEnrolled(c.id))
  return <section className="sec"><h2>كورساتي</h2>
    {!mine.length && <p className="empty">لم تشترك في أي كورس بعد. <a href="#/">تصفح الكورسات</a></p>}
    <div className="grid">{mine.map(c => { const p = Math.round(s.done(c.id).length / c.lessons.length * 100); return <a key={c.id} className="card" href={`#/learn/${c.id}`}><Thumb c={c} /><div className="cbody"><b>{c.title}</b><div className="bar"><i style={{ width: p + '%' }} /></div><small>{p}% مكتمل</small></div></a> })}</div></section>
}

function Login({ s }) {
  const [mode, setMode] = useState('login'); const [f, setF] = useState({ name: '', email: '', password: '' }); const [err, setErr] = useState('')
  const submit = e => { e.preventDefault(); const r = mode === 'login' ? s.login(f.email, f.password) : s.register(f.name, f.email, f.password); if (r) setErr(r); else go('/') }
  return <section className="sec"><form className="authbox" onSubmit={submit}>
    <h2>{mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب'}</h2>
    {mode === 'register' && <input placeholder="الاسم" value={f.name} onChange={e => setF({ ...f, name: e.target.value })} />}
    <input type="email" placeholder="البريد الإلكتروني" value={f.email} onChange={e => setF({ ...f, email: e.target.value })} />
    <input type="password" placeholder="كلمة المرور" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
    {err && <div className="err">{err}</div>}
    <button className="btn primary full">{mode === 'login' ? 'دخول' : 'إنشاء الحساب'}</button>
    <p className="switch" onClick={() => { setMode(mode === 'login' ? 'register' : 'login'); setErr('') }}>{mode === 'login' ? 'ليس لديك حساب؟ سجّل' : 'لديك حساب؟ ادخل'}</p>
    <small className="hint">دخول الأدمن: {ADMIN.email} / {ADMIN.password}</small></form></section>
}

const blank = () => ({ id: 'c' + Date.now(), title: '', description: '', price: '', category: 'برمجة', badge: '', color: '#ccfbf1', rating: 5, published: true, lessons: [{ id: 'l' + Date.now(), title: '', video: '', minutes: 10 }] })
const colors = ['#ccfbf1', '#fef3c7', '#dcfce7', '#e0e7ff', '#fce7f3', '#dbeafe', '#ffedd5']

function Admin({ s }) {
  const [c, setC] = useState(blank()); const [msg, setMsg] = useState('')
  if (s.session?.role !== 'admin') return <section className="sec"><p className="empty">هذه الصفحة للأدمن فقط. <a href="#/login">تسجيل الدخول</a></p></section>
  const upd = (k, v) => setC({ ...c, [k]: v })
  const updL = (i, k, v) => upd('lessons', c.lessons.map((l, j) => j === i ? { ...l, [k]: v } : l))
  const save = publish => {
    if (!c.title.trim() || !(+c.price >= 0) || c.price === '') return setMsg('اكتب اسم الكورس والسعر')
    const lessons = c.lessons.filter(l => l.title.trim())
    if (!lessons.length) return setMsg('أضف درسًا واحدًا على الأقل')
    s.saveCourse({ ...c, price: +c.price, badge: c.badge || c.title.split(' ')[0], published: publish, lessons })
    setMsg(publish ? 'تم نشر الكورس ✓' : 'تم الحفظ كمسودة ✓'); setC(blank())
  }
  return <section className="admin">
    <div className="box form"><h3>{s.courses.some(x => x.id === c.id) ? 'تعديل كورس' : 'إضافة كورس جديد'}</h3>
      <label>اسم الكورس<input value={c.title} onChange={e => upd('title', e.target.value)} placeholder="مثال: Node.js و API" /></label>
      <label>الوصف<textarea value={c.description} onChange={e => upd('description', e.target.value)} rows={3} /></label>
      <div className="two"><label>السعر (ج)<input type="number" min="0" value={c.price} onChange={e => upd('price', e.target.value)} /></label>
        <label>التصنيف<select value={c.category} onChange={e => upd('category', e.target.value)}><option>برمجة</option><option>جرافيك</option><option>مونتاج</option></select></label></div>
      <label>لون الغلاف<div className="colors">{colors.map(x => <i key={x} className={c.color === x ? 'on' : ''} style={{ background: x }} onClick={() => upd('color', x)} />)}</div></label>
      <h4>الدروس</h4>
      {c.lessons.map((l, i) => <div key={l.id} className="lrow"><input placeholder={`عنوان الدرس ${i + 1}`} value={l.title} onChange={e => updL(i, 'title', e.target.value)} /><input placeholder="رابط يوتيوب (اختياري)" value={l.video} onChange={e => updL(i, 'video', e.target.value)} /><button className="x" onClick={() => upd('lessons', c.lessons.filter((_, j) => j !== i))}>✕</button></div>)}
      <button className="btn ghost" onClick={() => upd('lessons', [...c.lessons, { id: 'l' + Date.now(), title: '', video: '', minutes: 10 }])}>+ إضافة درس</button>
      {msg && <div className="ok">{msg}</div>}
      <div className="actions"><button className="btn primary" onClick={() => save(true)}>نشر الكورس</button><button className="btn ghost" onClick={() => save(false)}>حفظ كمسودة</button>{s.courses.some(x => x.id === c.id) && <button className="btn ghost" onClick={() => setC(blank())}>إلغاء</button>}</div></div>
    <div className="box list"><h3>كورساتي ({s.courses.length})</h3>
      {s.courses.map(x => <div key={x.id} className="r"><span>{x.title}{!x.published && <em> (مسودة)</em>}</span><span><button className="lnk" onClick={() => { setC(JSON.parse(JSON.stringify(x))); setMsg(''); window.scrollTo(0, 0) }}>تعديل</button> · <button className="lnk" onClick={() => confirm('حذف الكورس؟') && s.deleteCourse(x.id)}>حذف</button></span></div>)}
      <div className="kpis"><div><b>{s.users.length}</b>طلاب</div><div><b>{Object.values(s.enrolled).flat().length}</b>اشتراكات</div></div></div>
  </section>
}

export default function App() {
  const s = useStore(); const h = useHash()
  const [, p, id] = h.split('/')
  let page
  if (p === 'course') page = <Course s={s} id={id} />
  else if (p === 'learn') page = <Learn s={s} id={id} />
  else if (p === 'my') page = <My s={s} />
  else if (p === 'login') page = <Login s={s} />
  else if (p === 'admin') page = <Admin s={s} />
  else page = <Home s={s} />
  return <><Nav s={s} />{page}<footer className="foot">أكاديمية كورسات · جميع الحقوق محفوظة</footer></>
}
