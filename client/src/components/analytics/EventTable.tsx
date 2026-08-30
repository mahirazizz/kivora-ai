import type { RecentEvent } from "../../types/analytics";

interface EventTableProps {
  events: RecentEvent[];
}

const eventColors: Record<RecentEvent["type"], string> = {
  VIEW: "bg-sky-50 text-sky-700",
  HOVER: "bg-violet-50 text-violet-700",
  INTERACTION: "bg-indigo-50 text-indigo-700",
  CTA_CLICK: "bg-emerald-50 text-emerald-700",
  REGENERATE: "bg-amber-50 text-amber-700",
};

function EventTable({ events }: EventTableProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card">
      <h3 className="mb-5 text-xl font-semibold text-slate-900">
        Recent events
      </h3>
      <div className="space-y-3">
        {events.map((event) => (
          <div
            key={event.id}
            className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3"
          >
            <div className="flex items-center gap-3">
              <span
                className={`rounded-full px-2 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ${eventColors[event.type]}`}
              >
                {event.type}
              </span>
              <div>
                <div className="text-sm font-medium text-slate-900">
                  {event.title}
                </div>
                <div className="text-xs text-slate-500">{event.timestamp}</div>
              </div>
            </div>
            <div className="text-sm font-semibold text-slate-700">
              {event.value}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default EventTable;
