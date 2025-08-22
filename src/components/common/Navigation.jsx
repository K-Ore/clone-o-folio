import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import ShinyText from './ShinyText';
import GlassSurface from '../../Animations/GlassSurface/GlassSurface';
import '../styles/Navigation.css';

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  const handleScroll = useCallback(() => {
    const scrollPosition = window.scrollY;
    const shouldBeScrolled = scrollPosition > 100;
    
    setIsScrolled(prev => prev !== shouldBeScrolled ? shouldBeScrolled : prev);
  }, []);

  useEffect(() => {
    let timeoutId = null;
    
    const throttledScroll = () => {
      if (timeoutId === null) {
        timeoutId = requestAnimationFrame(() => {
          handleScroll();
          timeoutId = null;
        });
      }
    };

    handleScroll();
    window.addEventListener('scroll', throttledScroll, { passive: true });
    
    return () => {
      window.removeEventListener('scroll', throttledScroll);
      if (timeoutId) {
        cancelAnimationFrame(timeoutId);
      }
    };
  }, [handleScroll]);

  return (
    <GlassSurface
      className={`nav-glass ${isScrolled ? 'nav-scrolled' : ''}`}
      width="auto"
      height="auto"
      borderRadius={50}
      brightness={55}
      opacity={0.92}
      blur={12}
      backgroundOpacity={0.09}
      saturation={1.2}
      distortionScale={-140}
      displace={9}
    >
      <div className="nav-content">
        <Link
          to="/"
          className="nav-logo"
        >
          <div className="logo-container">
            <div className={`logo-text ${isScrolled ? 'logo-text-hidden' : 'logo-text-visible'}`}>
              <ShinyText text="GenAlpha x Ai" speed={2} />
            </div>
            
            <div className={`logo-image ${isScrolled ? 'logo-image-visible' : 'logo-image-hidden'}`}>
              <img 
                src="/LogoNoBG.png" 
                alt="GAi" 
                className="logo-icon-image"
              />
            </div>
          </div>
        </Link>
        
        <div className="nav-links">
          <Link to="/skills">
            <ShinyText text="Skills" speed={2} />
          </Link>
          <Link to="/projects">
            <ShinyText text="Projects" speed={2} />
          </Link>
          <Link to="/resume">
            <ShinyText text="Resume" speed={2} />
          </Link>
          <Link to="/contact">
            <ShinyText text="Contact" speed={2} />
          </Link>
        </div>
      </div>
    </GlassSurface>
  );
};

export default Navigation;
