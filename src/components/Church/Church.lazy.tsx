import { lazy, Suspense } from 'react';
import { JSX } from "react/jsx-runtime";

const LazyChurch = lazy(() => import('./Church'));

const Church = (props: JSX.IntrinsicAttributes) => (
  <Suspense fallback={null}>
    <LazyChurch {...props} />
  </Suspense>
);

export default Church;
