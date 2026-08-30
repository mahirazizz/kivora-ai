function GenerationLoader() {
  return (
    <div className="space-y-4 rounded-2xl border border-indigo-100 bg-indigo-50/70 p-6 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white shadow-sm">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-600 border-t-transparent" aria-hidden="true" />
      </div>
      <div>
        <h3 className="text-lg font-semibold text-slate-900">Generating your experience</h3>
        <p className="mt-2 text-sm text-slate-600">Analyzing your message, audience, and tone to shape a premium preview.</p>
      </div>
    </div>
  );
}

export default GenerationLoader;
