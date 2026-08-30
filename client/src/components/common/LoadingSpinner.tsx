function LoadingSpinner({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex min-h-[160px] items-center justify-center gap-3 text-slate-600">
      <span
        className="h-5 w-5 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent"
        aria-hidden="true"
      />
      <span className="text-sm font-medium">{message}</span>
    </div>
  );
}

export default LoadingSpinner;
