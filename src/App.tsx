import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout';
import { pageRoutes } from './i18n/routing';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage'));
const InstructorsPage = lazy(() => import('./pages/InstructorsPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const ExamPage = lazy(() => import('./pages/ExamPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

const az = pageRoutes.az;
const ru = pageRoutes.ru;

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path={az.about} element={<AboutPage />} />
        <Route path={az.programs} element={<ProgramsPage />} />
        <Route path={az.instructors} element={<InstructorsPage />} />
        <Route path={az.testimonials} element={<TestimonialsPage />} />
        <Route path={az.exam} element={<ExamPage />} />
        <Route path={az.contact} element={<ContactPage />} />

        <Route path={ru.home} element={<HomePage />} />
        <Route path={ru.about} element={<AboutPage />} />
        <Route path={ru.programs} element={<ProgramsPage />} />
        <Route path={ru.instructors} element={<InstructorsPage />} />
        <Route path={ru.testimonials} element={<TestimonialsPage />} />
        <Route path={ru.exam} element={<ExamPage />} />
        <Route path={ru.contact} element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
