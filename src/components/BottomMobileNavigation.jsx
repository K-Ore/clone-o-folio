import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, User, Briefcase, FileText, Mail } from 'lucide-react';
import GlassSurface from '../Animations/GlassSurface/GlassSurface'; 
import './BottomMobileNavigation.css';

const BottomMobileNavigation = () => {
  const location = useLocation();

  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/skills', icon: User, label: 'Skills' },
    { path: '/projects', icon: Briefcase, label: 'Projects' },
    { path: '/resume', icon: FileText, label: 'Resume' },
    { path: '/contact', icon: Mail, label: 'Contact' }
  ];

  return (
    <GlassSurface
      className="bottom-mobile-nav"
      borderRadius={25}
      opacity={0.98}
      max-width={600}
      brightness={15}
      blur={20}
      backgroundOpacity={0.45}
      saturation={0.8}
      distortionScale={0}
      displace={0}
    >
      <div className="bottom-nav-container">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`bottom-nav-item ${isActive ? 'active' : ''}`}
            >
              <div className="nav-icon-container">
                <IconComponent size={20} className="nav-icon" />
                {isActive && <div className="active-indicator"></div>}
              </div>
              <span className="nav-label">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </GlassSurface>
  );
};

export default BottomMobileNavigation;
