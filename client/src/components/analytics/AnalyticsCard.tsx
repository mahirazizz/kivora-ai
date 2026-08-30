interface AnalyticsCardProps {
  label: string;
  value: string;
  accent?: string;
}

function AnalyticsCard({
  label,
  value,
  accent = "indigo",
}: AnalyticsCardProps) {
  const accentClasses: Record<string, string> = {
    indigo: "bg-indigo-50 text-indigo-700",
    emerald: "bg-emerald-50 text-emerald-700",
    sky: "bg-sky-50 text-sky-700",
    violet: "bg-violet-50 text-violet-700",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div
        className={`mb-4 inline-flex rounded-xl px-2.5 py-2 ${accentClasses[accent]}`}
      >
        {label}
      </div>
      <div className="text-3xl font-semibold tracking-tight text-slate-900">
        {value}
      </div>
    </div>
  );
}

export default AnalyticsCard;
