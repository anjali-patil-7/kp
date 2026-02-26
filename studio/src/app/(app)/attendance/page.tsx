'use client';

import { useState, useEffect } from "react";
import TeamOverview from "@/components/attendance/team-overview";
import AttendanceCard from "@/components/attendance/attendance-card";
import { useAuth } from "@/hooks/use-auth";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { CheckCircle, LogOut } from "lucide-react";
import { fetchAttendance } from "@/lib/api";
import { AttendanceRecord, EmployeePerformance } from "@/lib/types";

export default function AttendancePage() {
  // const { user, hasRole } = useAuth(); // This would be used in a real app
  const hasRole = (roles: string[]) => roles.includes('admin'); // Mock for display

  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [performanceData, setPerformanceData] = useState<EmployeePerformance[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchAttendance();
        setAttendance(data);

        // Transform to EmployeePerformance (Basic Aggregation)
        // Group by User
        const userMap = new Map<string, { user: any; present: number; absent: number; late: number }>();

        data.forEach(record => {
          if (!userMap.has(record.user.id)) {
            userMap.set(record.user.id, { user: record.user, present: 0, absent: 0, late: 0 });
          }
          const stats = userMap.get(record.user.id)!;
          if (record.status === 'Present') stats.present++;
          if (record.status === 'Absent') stats.absent++;
          if (record.status === 'Late') stats.late++;
        });

        const perfData: EmployeePerformance[] = Array.from(userMap.values()).map(stat => ({
          user: stat.user,
          attendance: {
            daysPresent: stat.present,
            absences: stat.absent,
            lateArrivals: stat.late,
            averageHours: 8 // Mock average
          },
          performance: {
            tasksCompleted: 0,
            followUpsCompleted: 0,
            dealsProgressed: 0,
            dealsClosed: 0,
            missedFollowUps: 0
          },
          burnoutRisk: 'Low'
        }));

        setPerformanceData(perfData);

      } catch (error) {
        console.error(error);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">Attendance & Performance</h1>
          <p className="text-muted-foreground">Track team availability and productivity insights.</p>
        </div>
        <div className="flex items-center gap-2">
          <p className="text-sm font-medium text-green-600 flex items-center gap-1.5"><CheckCircle className="h-4 w-4" /> Checked In (9:03 AM)</p>
          <Button variant="outline"><LogOut className="mr-2 h-4 w-4" /> Check Out</Button>
        </div>
      </div>

      {hasRole(['admin', 'super_admin']) ? (
        <Tabs defaultValue="team-view">
          <TabsList>
            <TabsTrigger value="team-view">Team View</TabsTrigger>
            <TabsTrigger value="my-view">My View</TabsTrigger>
          </TabsList>
          <TabsContent value="team-view" className="space-y-6">
            <TeamOverview performanceData={performanceData} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {performanceData.map(employee => (
                <AttendanceCard key={employee.user.id} employee={employee} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="my-view">
            <div className="max-w-2xl">
              {performanceData.length > 0 ? (
                <AttendanceCard employee={performanceData[0]} />
              ) : (
                <p className="text-muted-foreground">No attendance data available.</p>
              )}
            </div>
          </TabsContent>
        </Tabs>
      ) : (
        <div className="max-w-2xl">
          {performanceData.length > 0 ? (
            <AttendanceCard employee={performanceData.find(p => p.user.id === '3') || performanceData[0]} />
          ) : (
            <p className="text-muted-foreground">Loading attendance data...</p>
          )}
        </div>
      )}
    </div>
  );
}
