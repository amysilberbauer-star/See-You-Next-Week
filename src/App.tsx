import type { ReactNode } from 'react';
import { BrowserRouter, HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useT } from './i18n';
import { LogIn, SignUp, Welcome } from './pages/Auth';
import { Help, NotFound, OurContent, Privacy } from './pages/Info';
import { Feelings } from './pages/Feelings';
import { CoursePage, Home, LessonPage, MySessions, ReflectPage } from './pages/Learn';
import { Settings } from './pages/Settings';
import { Subscribe, SupportList, TopicPage } from './pages/Support';
import { useUser } from './state/user';

function RequireUser({ children }: { children: ReactNode }) {
  const { user, loading } = useUser();
  const { t } = useT();
  if (loading) return <p className="small">{t('loading')}</p>;
  return user ? <>{children}</> : <Navigate to="/welcome" replace />;
}

function GuestOnly({ children }: { children: ReactNode }) {
  const { user, loading } = useUser();
  const { t } = useT();
  if (loading) return <p className="small">{t('loading')}</p>;
  return user ? <Navigate to="/" replace /> : <>{children}</>;
}

// Hash URLs for static previews that can't rewrite paths; normal URLs on Vercel.
const Router = import.meta.env.VITE_HASH_ROUTER ? HashRouter : BrowserRouter;

export function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/welcome" element={<GuestOnly><Welcome /></GuestOnly>} />
          <Route path="/sign-up" element={<GuestOnly><SignUp /></GuestOnly>} />
          <Route path="/log-in" element={<GuestOnly><LogIn /></GuestOnly>} />

          <Route path="/" element={<RequireUser><Home /></RequireUser>} />
          <Route path="/course/:courseId" element={<RequireUser><CoursePage /></RequireUser>} />
          <Route path="/lesson/:lessonId" element={<RequireUser><LessonPage /></RequireUser>} />
          <Route path="/lesson/:lessonId/reflect" element={<RequireUser><ReflectPage /></RequireUser>} />
          <Route path="/my-sessions" element={<RequireUser><MySessions /></RequireUser>} />
          <Route path="/my-work" element={<Navigate to="/my-sessions" replace />} />
          <Route path="/feelings" element={<RequireUser><Feelings /></RequireUser>} />
          <Route path="/support" element={<RequireUser><SupportList /></RequireUser>} />
          <Route path="/support/:topicId" element={<RequireUser><TopicPage /></RequireUser>} />
          <Route path="/subscribe" element={<RequireUser><Subscribe /></RequireUser>} />
          <Route path="/settings" element={<RequireUser><Settings /></RequireUser>} />

          {/* Open to everyone, logged in or not */}
          <Route path="/help" element={<Help />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/our-content" element={<OurContent />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Router>
  );
}
