import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import LocomotiveScroll from 'locomotive-scroll';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Rewards from './components/Rewards';
import Schools from './components/Schools';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import Benefits from './components/Benefits';
import CoreModules from './components/CoreModules';
import Footer from './components/Footer';
import AboutUs from './components/AboutUs';
import ScrollToTop from './components/ScrollToTop';
import ForSchools from './pages/ForSchools';
import ProductDetail from './pages/ProductDetail';
import Services from './pages/Services';
import Blogs from './pages/Blogs';
import BlogDetail from './pages/BlogDetail';
import Contact from './pages/Contact';
import InstitutionTerms from './pages/InstitutionTerms';

// Admin Routes
import AdminLayout from './pages/admin/AdminLayout';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminContacts from './pages/admin/AdminContacts';
import AdminVisitors from './pages/admin/AdminVisitors';
import AdminLogin from './pages/admin/AdminLogin';
import AdminBlogs from './pages/admin/AdminBlogs';
import AdminAddBlog from './pages/admin/AdminAddBlog';
import AdminEditBlog from './pages/admin/AdminEditBlog';
import AdminBlogHistory from './pages/admin/AdminBlogHistory';

// Auth Protection
const ProtectedRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAdminAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/webadmin/login" replace />;
};

const Home = () => (
  <div className="page-wrapper">
    <Navbar />
    <main className="main-wrapper">
      <Hero />
      <Features />
      <Rewards />
      <Schools />
      <HowItWorks />
      <Testimonials />
      <Benefits />
    </main>
    <Footer />
  </div>
);

const AboutUsPage = () => (
  <div className="page-wrapper">
    <Navbar />
    <main className="main-wrapper">
      <AboutUs />
    </main>
    <Footer />
  </div>
);

const SmoothScrollContext = () => {
  const location = useLocation();

  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.1,
        duration: 1.2,
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
      }
    });

    // Extremely robust hack to force Lenis/Locomotive to perfectly track layout shifts (images loading, Swiper instantiating, GSAP splitting).
    // This forcibly catches any late-render height alterations and tells the browser to process it instantly.
    const pageWrapper = document.querySelector('.page-wrapper') || document.body;
    const resizeObserver = new ResizeObserver(() => {
      window.dispatchEvent(new Event('resize'));
    });
    if (pageWrapper) {
      resizeObserver.observe(pageWrapper);
    }

    return () => {
      resizeObserver.disconnect();
      if (locomotiveScroll) locomotiveScroll.destroy();
    };
  }, [location.pathname]);

  return null;
}


function App() {
  return (
    <Router>
      <ScrollToTop />
      <SmoothScrollContext />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/for-schools" element={<ForSchools />} />
        <Route path="/products/:productId" element={<ProductDetail />} />
        <Route path="/services" element={<Services />} />
        <Route path="/blogs" element={<Blogs />} />
        <Route path="/blogs/:id/:slug" element={<BlogDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/institution-terms" element={<InstitutionTerms />} />

        {/* WebAdmin Route */}
        <Route path="/webadmin/login" element={<AdminLogin />} />
        
        <Route path="/webadmin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
           <Route index element={<AdminDashboard />} />
           <Route path="contacts" element={<AdminContacts />} />
           <Route path="visitors" element={<AdminVisitors />} />
           <Route path="blogs" element={<AdminBlogs />} />
           <Route path="blogs/new" element={<AdminAddBlog />} />
           <Route path="blogs/edit/:id" element={<AdminEditBlog />} />
           <Route path="blogs/history" element={<AdminBlogHistory />} />
           {/* Catch all other admin routes with the dashboard for right now as they aren't fully implemented */}
           <Route path="*" element={<AdminDashboard />} />
        </Route>
      </Routes>

    </Router>
  );
}
export default App;
