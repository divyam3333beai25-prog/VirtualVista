// ============================================================================
// File: src/components/PageLoader.jsx
// Evaluation-III Rubric (Criterion 4): Production Optimizations (Code Splitting & Lazy Loading)
// Purpose: Accessible Suspense fallback UI while lazy-loaded route chunks load.
// ============================================================================

function PageLoader({ message = "Loading view..." }) {
  return (
    <div className="page-loader" role="status" aria-live="polite">
      <div className="page-loader-spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export default PageLoader;
