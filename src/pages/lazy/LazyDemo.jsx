import React, { lazy, Suspense } from 'react';
import { useParams } from 'react-router-dom';

const PortalDemo = lazy(() => import('../projects/PortalDemo'));

const LazyDemo = () => {
  const { id } = useParams(); // Now matches the route param

  return (
    <Suspense fallback={<div>Loading Demo...</div>}>
      <PortalDemo demoId={id} />
    </Suspense>
  );
};

export default LazyDemo;
