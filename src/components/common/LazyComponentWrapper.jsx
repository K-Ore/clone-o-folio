import React, { Suspense } from 'react';

const ComponentLoader = ({ className = '' }) => (
  <div className={`component-loader ${className}`}>
    <div className="glass-card loading-card">
      <div className="loading-content">
        <div className="loading-spinner"></div>
        <p className="loading-text">Loading...</p>
      </div>
    </div>
  </div>
);

const LazyComponentWrapper = ({ children, className = '', fallback = null }) => {
  return (
    <Suspense fallback={fallback || <ComponentLoader className={className} />}>
      {children}
    </Suspense>
  );
};

export default LazyComponentWrapper;
