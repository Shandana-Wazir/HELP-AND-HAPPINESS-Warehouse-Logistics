import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';
import { AuthProvider } from './context/AuthContext';
import { SiteDataProvider } from './context/SiteDataContext';
import ScrollToTop from './components/common/ScrollToTop';
import PublicLayout from './components/layout/PublicLayout';
import AdminLayout from './components/layout/AdminLayout';
import ProtectedRoute from './components/common/ProtectedRoute';

// Public Pages
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailPage from './pages/ServiceDetailPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import ClientsPage from './pages/ClientsPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';

// Admin Pages
import AdminLoginPage from './pages/admin/AdminLoginPage';
import AdminDashboardPage from './pages/admin/AdminDashboardPage';
import AdminInquiriesPage from './pages/admin/AdminInquiriesPage';
import AdminServicesPage from './pages/admin/AdminServicesPage';
import AdminCaseStudiesPage from './pages/admin/AdminCaseStudiesPage';
import AdminClientsPage from './pages/admin/AdminClientsPage';
import AdminContentPage from './pages/admin/AdminContentPage';
import AdminSeoPage from './pages/admin/AdminSeoPage';
import AdminMediaPage from './pages/admin/AdminMediaPage';

const withPublicLayout = (Component) => (
  <PublicLayout>
    <Component />
  </PublicLayout>
);

function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <AuthProvider>
          <SiteDataProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={withPublicLayout(HomePage)} />
                <Route path="/about" element={withPublicLayout(AboutPage)} />
                <Route path="/services" element={withPublicLayout(ServicesPage)} />
                <Route path="/services/:slug" element={withPublicLayout(ServiceDetailPage)} />
                <Route path="/case-studies" element={withPublicLayout(CaseStudiesPage)} />
                <Route path="/clients" element={withPublicLayout(ClientsPage)} />
                <Route path="/contact" element={withPublicLayout(ContactPage)} />

                {/* Admin Auth & Protected Dashboard */}
                <Route path="/admin/login" element={<AdminLoginPage />} />
                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute>
                      <AdminLayout />
                    </ProtectedRoute>
                  }
                >
                  <Route index element={<AdminDashboardPage />} />
                  <Route path="inquiries" element={<AdminInquiriesPage />} />
                  <Route path="services" element={<AdminServicesPage />} />
                  <Route path="case-studies" element={<AdminCaseStudiesPage />} />
                  <Route path="clients" element={<AdminClientsPage />} />
                  <Route path="content" element={<AdminContentPage />} />
                  <Route path="seo" element={<AdminSeoPage />} />
                  <Route path="media" element={<AdminMediaPage />} />
                </Route>

                {/* 404 Fallback */}
                <Route path="*" element={withPublicLayout(NotFoundPage)} />
              </Routes>
            </BrowserRouter>
          </SiteDataProvider>
        </AuthProvider>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export default App;
