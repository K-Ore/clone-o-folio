import { lazy } from 'react';

const LazyProjects = lazy(() => import('../projects/Projects'));

export default LazyProjects;
