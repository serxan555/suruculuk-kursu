import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/layout/SiteLayout';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage'));
const InstructorsPage = lazy(() => import('./pages/InstructorsPage'));
const TestimonialsPage = lazy(() => import('./pages/TestimonialsPage'));
const ExamPage = lazy(() => import('./pages/ExamPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="/kurs-haqqinda" element={<AboutPage />} />
        <Route path="/telim-proqrami" element={<ProgramsPage />} />
        <Route path="/telimciler" element={<InstructorsPage />} />
        <Route path="/reyler" element={<TestimonialsPage />} />
        <Route path="/online-imtahan" element={<ExamPage />} />
        <Route path="/elaqe" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
