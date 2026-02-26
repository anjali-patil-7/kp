"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { DollarSign, Users, Activity, Target } from "lucide-react";
import StatCard from "@/components/dashboard/stat-card";
import DealPipelineOverview from "@/components/dashboard/deal-pipeline-overview";
import TasksList from "@/components/dashboard/tasks-list";
import { fetchDashboardStats } from "@/lib/api";
import { useCurrency } from "@/hooks/use-currency";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const { formatCurrency } = useCurrency();
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    const loadStats = async () => {
      const data = await fetchDashboardStats();
      setStats(data);
    };
    loadStats();
  }, []);

  if (!stats) {
    return <div>Loading...</div>;
  }

  // Transform API data for the chart
  const pipelineData = stats.pipelineByStage.map((item: any) => ({
    name: item.stage,
    value: Number(item.value)
  }));

  return (
    <div className="grid gap-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-semibold font-headline tracking-tight">
          Welcome Back, Alex!
        </h1>
        <p className="text-muted-foreground hidden md:block">Here's your sales overview for today.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Pipeline Value"
          value={formatCurrency(stats.pipelineValue).replace(/\s/g, '')}
          icon={<DollarSign className="h-5 w-5" />}
          description="+5.2% from last month"
        />
        <StatCard
          title="New Leads"
          value={`+${stats.newLeads}`}
          icon={<Users className="h-5 w-5" />}
          description="From all sources"
        />
        <StatCard
          title="Deals Won"
          value={`${stats.dealsWon}`}
          icon={<Activity className="h-5 w-5" />}
          description="+12% from last month"
        />
        <StatCard
          title="Close Ratio"
          value={`${stats.closeRatio}%`}
          icon={<Target className="h-5 w-5" />}
          description="vs. 21.8% last month"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Deal Pipeline Overview</CardTitle>
            <CardDescription>A summary of deals in each stage of your pipeline.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <DealPipelineOverview data={pipelineData} />
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline">Focus for Today</CardTitle>
            <CardDescription>Your AI-prioritized tasks.</CardDescription>
          </CardHeader>
          <CardContent>
            <TasksList tasks={stats.recentTasks} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
