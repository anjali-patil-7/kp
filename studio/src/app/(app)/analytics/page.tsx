
import { fetchAnalytics, fetchLeads, fetchDashboardStats } from '@/lib/api';
import AnalyticsView from '@/components/analytics/analytics-view';

export default async function AnalyticsPage() {
  const [analytics, leads, dashboardStats] = await Promise.all([
    fetchAnalytics(),
    fetchLeads(),
    fetchDashboardStats()
  ]);

  return (
    <AnalyticsView
      analytics={analytics}
      leads={leads}
      pipelineData={dashboardStats.pipelineByStage}
    />
  );
}
