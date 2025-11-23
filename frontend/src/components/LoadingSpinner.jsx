const LoadingSpinner = ({ label = 'Loading...' }) => (
  <div className="flex flex-col items-center justify-center py-10 text-slate-500">
    <span
      className="mb-3 inline-block h-10 w-10 animate-spin rounded-full border-4 border-campus-green/30 border-t-campus-green"
      role="status"
    />
    <p>{label}</p>
  </div>
);

export default LoadingSpinner;

