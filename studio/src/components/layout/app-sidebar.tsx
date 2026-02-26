"use client"

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bot, CheckSquare, Kanban, LayoutDashboard, Mail, Settings, Users, BellRing, ClipboardList, History, LineChart, Share2 } from "lucide-react";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";

const menuItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/follow-ups", label: "Follow-ups", icon: BellRing },
  { href: "/leads", label: "Leads", icon: Users },
  { href: "/forwarded-leads", label: "Forwarded", icon: Share2 },
  { href: "/pipeline", label: "Pipeline", icon: Kanban },
  { href: "/notifications", label: "Notifications", icon: BellRing },
  { href: "/inbox", label: "Inbox", icon: Mail },
  { href: "/tasks", label: "Tasks", icon: CheckSquare },
  { href: "/analytics", label: "Analytics", icon: LineChart, roles: ['admin', 'super_admin'] },
  { href: "/attendance", label: "Attendance", icon: ClipboardList, roles: ['admin', 'super_admin'] },
  { href: "/activity-log", label: "Activity Log", icon: History, roles: ['admin', 'super_admin'] },
  { href: "/settings", label: "Settings", icon: Settings, roles: ['admin', 'super_admin'] },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const { hasRole } = useAuth();

  return (
    <Sidebar side="left" collapsible="icon" className="border-r border-sidebar-border">
      <SidebarHeader>
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-lg font-headline text-sidebar-foreground group-data-[collapsible=icon]:hidden">
          <Bot className="h-7 w-7 text-primary" />
          <span>ApexAI CRM</span>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => {
            if (item.roles && !hasRole(item.roles as any)) {
              return null;
            }
            const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive}
                  tooltip={item.label}
                >
                  <Link href={item.href}>
                    <item.icon className="h-5 w-5" />
                    <span className="group-data-[collapsible=icon]:hidden">{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <SidebarSeparator />
        <div className="p-4 text-xs text-muted-foreground">
          © {new Date().getFullYear()} ApexAI Inc.
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
