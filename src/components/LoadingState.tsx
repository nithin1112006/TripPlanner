export function LoadingState() {
  return (
    <div role="status" aria-label="Loading" className="loading-state">
      <div className="spinner" />
      <p>Loading...</p>
    </div>
  );
}
