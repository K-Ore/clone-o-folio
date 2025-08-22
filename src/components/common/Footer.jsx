import React from 'react';
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from 'lucide-react';
import ShinyText from './ShinyText';

import '../styles/Footer.css'; 

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      icon: <Github size={20} />,
      href: 'https://github.com/K-Ore',
      label: 'GitHub'
    },
    {
      icon: <Linkedin size={20} />,
      href: 'https://linkedin.com/in/vipul-sahdev-750312353',
      label: 'LinkedIn'
    },
    {
      icon: <Mail size={20} />,
      href: 'mailto:ipstat.care@gmail.com',
      label: 'Email'
    }
  ];

  return (
    <footer className="footer">
      <div className="footer-container">
         <div className="footer-content">
            <div className="footer-main">
              <div className="footer-section">
                <h3 className="footer-title">
                  <ShinyText text="Connect" speed={3} />
                </h3>
                <div className="social-links">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.href}
                      className="social-link "
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>

            </div>

            <div className="footer-bottom">
              <div className="footer-copyright">
                <ShinyText 
                  text={`© ${currentYear} GenAlpha x Ai. Made with`}
                  speed={1.5}
                />
                <Heart size={14} className="heart-icon" />
                <ShinyText 
                  text="and modern technology by Vipul Sahdev"
                  speed={1.5}
                />
              </div>
            </div>
          </div>
      </div>
    </footer>
  );
};

export default Footer;
