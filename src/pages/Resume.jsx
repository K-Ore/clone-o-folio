import React, { useState, useEffect } from 'react';
import { FileText, Lock, Eye, Download, X, ShipIcon } from 'lucide-react';
import GlassCard from '../components/common/GlassCard';
import AuthModal from '../components/common/AuthModal';
import Portal from '../components/common/Portal';
import ShinyText from '../components/common/ShinyText';
import '../components/styles/Resume.css';

const ResumePage = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showResume, setShowResume] = useState(false);

  const resumeUrl = '/src/assets/VipulSahdevResume.pdf';

  useEffect(() => {
    if (showResume || showAuthModal) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [showResume, showAuthModal]);

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setShowAuthModal(false);
    setShowResume(true);
  };

  const handleViewResume = () => {
    if (isAuthenticated) {
      setShowResume(true);
    } else {
      setShowAuthModal(true);
    }
  };

  const handleDownloadResume = () => {
    if (isAuthenticated) {
        const link = document.createElement('a');
      link.href = resumeUrl;
      link.download = 'VipulSahdevResume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } else {
      setShowAuthModal(true);
    }
  };

  const handleCloseResume = () => {
    setShowResume(false);
  };

  const handleCloseAuth = () => {
    setShowAuthModal(false);
  };

  return (
    <div className="portfolio-container">
      <section className="page-header">
        <div className="page-hero">
          <h1 className="page-title">
            <ShinyText text="My Resume" speed={4} />
          </h1>
          <p className="page-subtitle"> 
              <ShinyText text="Professional experience and qualifications - Authentication required for access" speed={3} />
          </p>
        </div>
      </section>

      <section className="resume-section">
        <GlassCard className="resume-card">
          <div className="card-header">
            <FileText className="card-icon" />
            <h2>
              <ShinyText text="Resume Access" speed={3} />
            </h2>
          </div>
          
          {!isAuthenticated ? (
            <div className="resume-locked">
              <div className="lock-icon-container">
                <Lock size={64} />
              </div>
              <h3 className="lock-title">
                <ShinyText text="Resume Access Restricted" speed={3} />
              </h3>
              <p className="lock-description">
                <ShinyText text="This resume contains professional and personal information. Please authenticate to view or download the complete resume." speed={3} /> 
              </p>
              <div className="resume-actions">
                <button onClick={handleViewResume} className="resume-btn view-btn ">
                  <Eye size={18} />
                  <span>
                    <ShinyText text="View Resume" speed={2} />
                  </span>
                </button>
                <button onClick={handleDownloadResume} className="resume-btn download-btn ">
                  <Download size={18} />
                  <span>
                    <ShinyText text="Download PDF" speed={2} />
                  </span>
                </button>
              </div>
              <div className="auth-hint">
                <p>
                  <ShinyText text="Contact me for access credentials" speed={2} />
                </p>
              </div>
            </div>
          ) : (
            <div className="resume-unlocked">
              <div className="resume-preview">
                <h3 className="preview-title">
                  <ShinyText text="✅ Resume Access Granted" speed={3} />
                </h3>
                <p className="preview-description">
                  Thank you for your authorization! You can now view and download my complete resume.
                </p>
                <div className="resume-actions">
                  <button onClick={handleViewResume} className="resume-btn view-btn ">
                    <Eye size={18} />
                    <span>
                      <ShinyText text="View Resume" speed={2} />
                    </span>
                  </button>
                  <button onClick={handleDownloadResume} className="resume-btn download-btn ">
                    <Download size={18} />
                    <span>
                      <ShinyText text="Download PDF" speed={2} />
                    </span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {showResume && isAuthenticated && (
            <Portal>
              <div className="resume-modal" onClick={handleCloseResume}>
                <div className="resume-modal-content" onClick={(e) => e.stopPropagation()}>
                  <div className="resume-modal-header">
                    <h3>
                      <ShinyText text="Vipul Sahdev - Resume" speed={3} />
                    </h3>
                    <button 
                      onClick={handleCloseResume}
                      className="close-modal-btn "
                    >
                      <X size={24} />
                    </button>
                  </div>
                  <div className="resume-viewer">
                    <iframe
                      src={resumeUrl}
                      width="100%"
                      height="600px"
                      title="Resume"
                      style={{ border: 'none', borderRadius: '10px' }}
                    />
                  </div>
                  <div className="resume-modal-footer">
                    <button onClick={handleDownloadResume} className="resume-btn download-btn ">
                      <Download size={18} />
                      <span>
                       Download PDF
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </Portal>
          )}

          {showAuthModal && (
            <Portal>
              <AuthModal 
                onClose={handleCloseAuth}
                onSuccess={handleAuthSuccess}
              />
            </Portal>
          )}
        </GlassCard>
      </section>
    </div>
  );
};

export default ResumePage;
