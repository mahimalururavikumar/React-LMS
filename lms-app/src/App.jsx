import { HashRouter, Route, Routes } from 'react-router-dom'
import { LMSProvider } from './context/LMSContext'
import Layout from './components/Layout'
import Dashboard from './pages/Dashboard'
import Catalog from './pages/Catalog'
import CourseDetail from './pages/CourseDetail'
import Lesson from './pages/Lesson'
import Quiz from './pages/Quiz'
import Certificate from './pages/Certificate'
import Settings from './pages/Settings'
import Profile from './pages/Profile'
import Assignments from './pages/Assignments'
import CourseStudio from './pages/CourseStudio'
import RequirePermission from './components/RequirePermission'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <LMSProvider>
      <HashRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="courses" element={<Catalog />} />
            <Route path="courses/:courseId" element={<CourseDetail />} />
            <Route path="courses/:courseId/lessons/:lessonId" element={<Lesson />} />
            <Route path="courses/:courseId/quiz" element={<Quiz />} />
            <Route path="courses/:courseId/certificate" element={<Certificate />} />
            <Route path="assignments" element={<Assignments />} />
            <Route
              path="studio"
              element={
                <RequirePermission permission="studio:access">
                  <CourseStudio />
                </RequirePermission>
              }
            />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </HashRouter>
    </LMSProvider>
  )
}