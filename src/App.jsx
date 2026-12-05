import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ActivitiesPage from './pages/ActivitiesPage';
import ProgramsPage from './pages/ProgramsPage';
import ManagementPage from './pages/ManagementPage';
import WomenEmpowermentPage from './pages/WomenEmpowermentPage';
import HealthcareWelfarePage from './pages/HealthcareWelfarePage';
import TeamPage from './pages/TeamPage';
import GalleryPage from './pages/GalleryPage';
import ContactPage from './pages/ContactPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/programs" element={<ProgramsPage />} />
          <Route path="/our-areas" element={<ProgramsPage />} />
          <Route path="/our-areas/regional-area" element={<ProgramsPage areaFilter="regional" />} />
          <Route path="/our-areas/working-area" element={<ProgramsPage areaFilter="working" />} />
          <Route path="/management" element={<ManagementPage />} />
          <Route path="/women-empowerment" element={<WomenEmpowermentPage />} />
          <Route path="/healthcare-welfare" element={<HealthcareWelfarePage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
