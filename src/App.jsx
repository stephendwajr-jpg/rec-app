import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import InstallPrompt from './components/ui/InstallPrompt';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LoginPage from './pages/portal/LoginPage';
import ClientDashboard from './pages/portal/ClientDashboard';
import AdminDashboard from './pages/portal/AdminDashboard';

function Layout({ children }) {
  const location = useLocation();
  const isPortal = location.pathname.startsWith('/portal');
  return (
    <>
      {!isPortal && <Navbar />}
      <main style={{ flex: 1 }}>
        {children}
      </main>
      {!isPortal && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <InstallPrompt />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/portal/login" element={<LoginPage />} />
          <Route path="/portal/dashboard" element={<ClientDashboard />} />
          <Route path="/portal/admin" element={<AdminDashboard />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
