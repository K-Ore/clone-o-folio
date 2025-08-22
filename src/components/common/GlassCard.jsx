import React, { useEffect, useRef } from 'react';
import '../styles/Portfolio.css';

const GlassCard = ({ children, className = '', ...props }) => {
  const cardRef = useRef(null);
  
  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.style.opacity = '0.999';
      setTimeout(() => {
        if (cardRef.current) {
          cardRef.current.style.opacity = '1';
        }
      }, 10);
    }
  }, []);

  return (
    <div ref={cardRef} className={`glass-card ${className}`} {...props}>
      {children}
    </div>
  );
};

export default GlassCard;
