interface StatsCardProps {
  label: string;
  value: string;
  change?: string;
}

function StatsCard({ label, value, change = "+12.4%" }: StatsCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="text-sm text-slate-500">{label}</div>
      <div className="mt-5 flex items-end justify-between gap-4">
        <div className="text-3xl font-semibold tracking-tight text-slate-900">
          {value}
        </div>
        <div className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
          {change}
        </div>
      </div>
    </div>
  );
}

export default StatsCard;
