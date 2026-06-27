import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import VisionMissionPage from './pages/VisionMissionPage';
import ToolingSolutionsPage from './pages/ToolingSolutionsPage';
import ToolDesignPage from './pages/ToolDesignPage';
import FastenerDevelopmentPage from './pages/FastenerDevelopmentPage';
import IndustriesPage from './pages/IndustriesPage';
import MachineSupportPage from './pages/MachineSupportPage';
import TechnologyPage from './pages/TechnologyPage';
import EnquiryPage from './pages/EnquiryPage';
import ConsultationPage from './pages/ConsultationPage';
import ContactPage from './pages/ContactPage';
import OurProductsPage from './pages/OurProductsPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/vision-mission" element={<VisionMissionPage />} />
          <Route path="/tooling-solutions" element={<ToolingSolutionsPage />} />
          <Route path="/tool-design" element={<ToolDesignPage />} />
          <Route path="/fastener-development" element={<FastenerDevelopmentPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/machine-support" element={<MachineSupportPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/enquiry" element={<EnquiryPage />} />
          <Route path="/consultation" element={<ConsultationPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/our-products" element={<OurProductsPage />} />
        </Route>
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
      </Routes>
    </BrowserRouter>
  );
}
