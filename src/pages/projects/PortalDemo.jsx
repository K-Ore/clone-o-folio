import React, { Suspense, lazy, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Github, ExternalLink } from 'lucide-react';
import ShinyText from '../../components/common/ShinyText';

// Lazy load demo components
const WeatherForecast = lazy(() => import('../../components/WeatherForecast'));
const QRCodeTools = lazy(() => import('../../components/demoComponents/QRCodeTools'));
const URLShortener = lazy(() => import('../../components/demoComponents/URLShortener'));

const LoadingFallback = React.memo(({ componentName }) => (
  <div className="demo-loading">
    <div className="loading-content">
      <div className="loading-spinner"></div>
      <p className="loading-text">
        <ShinyText text={`Loading ${componentName}...`} speed={2} />
      </p>
    </div>
  </div>
));

const PortalDemo = () => {
  const { id } = useParams(); // Changed from projectId to id to match your route
  
  // Memoize project data to prevent recreation on every render
  const projectData = useMemo(() => ({
    1: {
      title: "Weather Forecast Application",
      description: "Experience real-time weather forecasting with this interactive demo. Enter any city name to get accurate 5-day weather predictions with detailed hourly breakdowns.",
      technologies: ["React", "OpenWeather API", "JavaScript", "CSS"],
      component: (
        <Suspense fallback={<LoadingFallback componentName="Weather App" />}>
          <WeatherForecast />
        </Suspense>
      ),
      github: "https://github.com/K-Ore/weather-app.git", // Fixed incomplete URL
      live: null // Added for consistency
    },
    2: {
      title: "QR Code Generator & Reader",
      description: "Convert any URL or text into a QR code and scan codes using your device. Seamlessly bridge digital and physical information securely through a modern, easy-to-use interface.",
      technologies: ["React", "QRCode", "JavaScript", "CSS"],
      component: (
        <Suspense fallback={<LoadingFallback componentName="QR Code Tool" />}>
          <QRCodeTools />
        </Suspense>
      ),
      github: "https://github.com/K-Ore/qr-code-tools.git",
      live: null
    },
    3: {
      title: "URL Shortener",
      description: "Transform long URLs into short, shareable links. Track clicks, manage your shortened URLs, and monitor analytics with this modern URL shortening tool.",
      technologies: ["React", "URL APIs", "JavaScript", "CSS"],
      component: (
        <Suspense fallback={<LoadingFallback componentName="URL Shortener" />}>
          <URLShortener />
        </Suspense>
      ),
      github: "https://github.com/K-Ore/url-shortner.git",
      live: null
    }
  }), []);

  const project = projectData[id];
  
  if (!project) {
    return (
      <div className="portfolio-container">
        <div className="demo-not-found">
          <div className="glass-card not-found-card">
            <h2><ShinyText text="Demo Not Found" speed={3}/></h2>
            <p>The requested demo could not be found.</p>
            <Link to="/projects" className="back-link">
              <ArrowLeft size={20} />
              <span><ShinyText text="Back to Projects" speed={3}/></span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-container">
      <section className="demo-section">
        <div className="demo-container">
          {/* Demo Header */}
          <div className="glass-card demo-header">
            <div className="demo-nav">
              <Link to="/projects" className="back-button">
                <ArrowLeft size={20} />
                <span><ShinyText text="Back to Projects" speed={3}/></span>
              </Link>
            </div>
            <div className="demo-info">
              <h1 className="demo-title">
                <ShinyText text={project.title} speed={2} />
              </h1>
              <p className="demo-description">
                <ShinyText text={project.description} speed={1.5} />
              </p>
              <div className="demo-technologies">
                {project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    <ShinyText text={tech} speed={2} />
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Demo Content */}
          <div className="glass-card demo-content">
            <div className="demo-wrapper">
              {project.component}
            </div>
          </div>

          {/* Demo Links */}
          <div className="glass-card demo-links">
            <h3 className="links-title">
              <ShinyText text="Project Resources" speed={2}/>
            </h3>
            <div className="demo-actions">
              {project.github && (
                <a 
                  href={project.github} 
                  className="demo-action-link" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={`View source code for ${project.title}`}
                >
                  <Github size={20} />
                  <span><ShinyText text="View Source Code" speed={2} /></span>
                </a>
              )}
              {project.live && (
                <a 
                  href={project.live} 
                  className="demo-action-link" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  aria-label={`View live demo of ${project.title}`}
                >
                  <ExternalLink size={20}/>
                  <span><ShinyText text="Live Demo" speed={2} /></span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PortalDemo;
