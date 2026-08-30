interface AnalyticsChartProps {
  data: number[];
}

function AnalyticsChart({ data }: AnalyticsChartProps) {
  const max = Math.max(...data, 1);
  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - (value / max) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-xl font-semibold text-slate-900">
          Engagement trend
        </h3>
        <span className="text-xs font-medium uppercase tracking-[0.12em] text-emerald-600">
          +14.8%
        </span>
      </div>

      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className="h-48 w-full rounded-xl bg-slate-50 p-2"
      >
        <defs>
          <linearGradient id="areaFill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity="0.36" />
            <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <polyline
          points={points}
          fill="none"
          stroke="#4f46e5"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polygon points={`0,100 ${points} 100,100`} fill="url(#areaFill)" />
      </svg>
    </div>
  );
}

export default AnalyticsChart;
