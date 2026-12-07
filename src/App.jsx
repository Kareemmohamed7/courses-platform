import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { StoreProvider } from '@/store/AppStore'
import { SiteHeader } from '@/components/layout/SiteHeader'
import { SiteFooter } from '@/components/layout/SiteFooter'
import { Toaster } from '@/components/ui/sonner'
import { TooltipProvider } from '@/components/ui/tooltip'
import Home from '@/pages/Home'
import Courses from '@/pages/Courses'
import CourseDetail from '@/pages/CourseDetail'
import Learn from '@/pages/Learn'
import MyCourses from '@/pages/MyCourses'
import Login from '@/pages/Login'
import Admin from '@/pages/Admin'
import Contact from '@/pages/Contact'
import NotFound from '@/pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export default function App() {
  const { pathname } = useLocation()

  return (
    <StoreProvider>
      <TooltipProvider delayDuration={200}>
        <div className="flex min-h-screen flex-col bg-surface">
          <ScrollToTop />
          <SiteHeader />
          <main key={pathname} className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/courses" element={<Courses />} />
              <Route path="/course/:courseId" element={<CourseDetail />} />
              <Route path="/learn/:courseId" element={<Learn />} />
              <Route path="/my-courses" element={<MyCourses />} />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={<Admin />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <SiteFooter />
          <Toaster />
        </div>
      </TooltipProvider>
    </StoreProvider>
  )
}
