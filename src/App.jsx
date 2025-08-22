import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Home from './pages/Home';
import Navigation from './components/common/Navigation';
import BottomMobileNavigation from './components/BottomMobileNavigation';
import ScrollToTop from './components/common/ScrollToTop';
import LazyComponentWrapper from './components/common/LazyComponentWrapper';
import Footer from './components/common/Footer';
import { ArrowUp } from 'lucide-react';

// Lazy imports
import LazyProjects from './pages/lazy/LazyProjects';
import LazyDemo from './pages/lazy/LazyDemo';
import './components/styles/LazyComponent.css';

// Direct imports for smaller components
import ResumePage from './pages/Resume';
import SkillsPage from './pages/Skills';
import VisionPage from './pages/Vision';
import ContactPage from './pages/Contact';

// Memoized PageLoader component
const PageLoader = React.memo(() => (
  <div className="page-loader">
    <div className="portfolio-container">
      <div className="loading-page">
        <div className="glass-card loading-page-card">
          <div className="loading-content">
            <div className="loading-spinner"></div>
            <p className="loading-text">Loading page...</p>
          </div>
        </div>
      </div>
    </div>
  </div>
));

function App() {
  const [isVisible, setIsVisible] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  useEffect(() => {
    const toggleVisibility = () => {
      setIsVisible(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', toggleVisibility, { passive: true });
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  // Memoize button class to prevent unnecessary re-renders
  const backToTopClass = useMemo(() => 
    `back-to-top ${isVisible ? 'visible' : ''}`, [isVisible]
  );

  return (
    <Router>
      <div className="app-wrapper">
        <ScrollToTop />
        <Navigation />
        <BottomMobileNavigation />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resume" element={<ResumePage />} />
            <Route path="/skills" element={<SkillsPage />} />
            <Route path="/vision" element={<VisionPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route 
              path="/projects" 
              element={
                <LazyComponentWrapper fallback={<PageLoader />}>
                  <LazyProjects />
                </LazyComponentWrapper>
              } 
            />
            <Route 
              path="/demo/:id" 
              element={
                <LazyComponentWrapper fallback={<PageLoader />}>
                  <LazyDemo />
                </LazyComponentWrapper>
              } 
            />
            {/* 404 Route */}
            <Route path="*" element={<div>Page Not Found</div>} />
          </Routes>
        </main>
        <Footer />
        
        <button 
          className={backToTopClass}
          onClick={scrollToTop}
          aria-label="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      </div>
    </Router>
  );
}

export default App;
