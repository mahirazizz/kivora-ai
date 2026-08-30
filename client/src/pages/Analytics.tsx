import AnalyticsCard from '../components/analytics/AnalyticsCard';
import AnalyticsChart from '../components/analytics/AnalyticsChart';
import EventTable from '../components/analytics/EventTable';
import { useEffect, useState } from 'react';
import { getProjectAnalytics, getRecentEvents } from '../services/analyticsService';
import type { Analytics as AnalyticsData, RecentEvent } from '../types/analytics';

const chartData = [38, 42, 36, 58, 64, 78, 72, 90];

function Analytics() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [events, setEvents] = useState<RecentEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [analyticsData, eventData] = await Promise.all([
          getProjectAnalytics(),
          getRecentEvents(),
        ]);
        setAnalytics(analyticsData);
        setEvents(eventData);
      } finally {
        setLoading(false);
      }
    };

    void fetchData();
  }, []);

  if (loading || !analytics) {
    return <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-500">Loading analytics…</div>;
  }

  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-card sm:p-6">
        <div className="text-xs font-semibold uppercase tracking-[0.2em] text-indigo-600">Performance</div>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900">Analytics overview</h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <AnalyticsCard label="Views" value={analytics.views.toLocaleString()} accent="indigo" />
        <AnalyticsCard label="Interactions" value={analytics.interactions.toLocaleString()} accent="sky" />
        <AnalyticsCard label="CTA Clicks" value={analytics.ctaClicks.toLocaleString()} accent="emerald" />
        <AnalyticsCard label="Engagement Rate" value={`${analytics.engagementRate}%`} accent="violet" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_0.75fr]">
        <AnalyticsChart data={chartData} />
        <EventTable events={events} />
      </div>
    </div>
  );
}

export default Analytics;
