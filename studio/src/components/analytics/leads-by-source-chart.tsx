"use client"

import { Pie, PieChart, Tooltip, Cell, ResponsiveContainer } from "recharts"
import { type ChartConfig, ChartContainer, ChartTooltipContent } from "@/components/ui/chart"
import { Lead } from "@/lib/types"

const leadsWithSource: Lead[] = [];

const data = leadsWithSource.reduce((acc, lead) => {
  const sourceItem = acc.find(item => item.source === lead.source);
  if (sourceItem) {
    sourceItem.count++;
  } else {
    acc.push({ source: lead.source || 'Unknown', count: 1 });
  }
  return acc;
}, [] as { source: string, count: number }[]);


const chartConfig = {
  count: {
    label: "Leads",
  },
  Organic: {
    label: "Organic",
    color: "hsl(var(--chart-1))",
  },
  Referral: {
    label: "Referral",
    color: "hsl(var(--chart-2))",
  },
  Paid: {
    label: "Paid",
    color: "hsl(var(--chart-3))",
  },
  Social: {
    label: "Social",
    color: "hsl(var(--chart-4))",
  },
} satisfies ChartConfig

export default function LeadsBySourceChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Tooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Pie
            data={data}
            dataKey="count"
            nameKey="source"
            innerRadius={60}
            strokeWidth={5}
          >
            {data.map((entry, index) => {
              const config = chartConfig[entry.source as keyof typeof chartConfig];
              const fill = config && 'color' in config ? config.color : 'var(--chart-1)';
              return <Cell key={`cell-${index}`} fill={fill} />;
            })}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
    </ChartContainer>
  )
}
