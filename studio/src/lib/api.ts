import { Deal, Task, Analytics, User, Lead, ActivityLog, AttendanceRecord, FollowUp, Notification, Invite, Role, WorkflowTemplate, ExecutionLog } from './types';

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export interface DashboardStats {
    pipelineValue: number;
    newLeads: number;
    dealsWon: number;
    closeRatio: number;
    recentTasks: Task[];
    pipelineByStage: { stage: string; count: number; value: number }[];
}

/**
 * Dashboard & Stats
 */
export async function fetchDashboardStats(): Promise<DashboardStats> {
    await delay(300);
    return {
        pipelineValue: 0,
        newLeads: 0,
        dealsWon: 0,
        closeRatio: 0,
        recentTasks: [],
        pipelineByStage: []
    };
}

export async function fetchAnalytics(): Promise<Analytics> {
    await delay(300);
    return {
        totalRevenue: 0,
        conversionRate: 0,
        avgDealSize: 0,
        totalLeads: 0,
        newLeads: 0,
        qualifiedLeads: 0,
        contactedLeads: 0,
        leadsBySource: [],
        tasks: { total: 0, completed: 0, overdue: 0, highPriority: 0 },
        followUps: { total: 0, completed: 0, overdue: 0 },
        pipelineByStage: [],
        salesRepPerformance: []
    };
}

/**
 * User Management
 */
export async function fetchUsers(): Promise<User[]> {
    await delay(300);
    return [];
}

export async function updateUser(id: string, data: Partial<User>): Promise<User> {
    await delay(300);
    throw new Error('Not implemented');
}

export async function deleteUser(id: string): Promise<void> {
    await delay(300);
}

export async function updateUserStatus(id: string, status: string): Promise<void> {
    await delay(300);
}

export async function reassignWork(id: string, targetUserId: string): Promise<void> {
    await delay(300);
}

/**
 * Leads & Deals
 */
export async function fetchLeads(): Promise<Lead[]> {
    await delay(300);
    return [];
}

export async function updateLead(id: string, data: Partial<Lead>): Promise<void> {
    await delay(300);
}

export async function deleteLead(id: string): Promise<void> {
    await delay(300);
}

export async function addNote(id: string, note: string): Promise<void> {
    await delay(300);
}

export async function fetchDeals(): Promise<Deal[]> {
    await delay(300);
    return [];
}

export async function createDeal(data: any): Promise<void> {
    await delay(300);
}

export async function updateDeal(id: string, data: any): Promise<void> {
    await delay(300);
}

export async function deleteDeal(id: string): Promise<void> {
    await delay(300);
}

/**
 * Tasks & Activities
 */
export async function fetchTasks(): Promise<Task[]> {
    await delay(300);
    return [];
}

export async function fetchActivityLogs(): Promise<ActivityLog[]> {
    await delay(300);
    return [];
}

export async function fetchAttendance(): Promise<AttendanceRecord[]> {
    await delay(300);
    return [];
}

export async function fetchFollowUps(): Promise<FollowUp[]> {
    await delay(300);
    return [];
}

export async function createFollowUp(data: any): Promise<void> {
    await delay(300);
}

export async function updateFollowUp(id: string, data: any): Promise<void> {
    await delay(300);
}

/**
 * Notifications
 */
export async function fetchNotifications(userId?: string): Promise<Notification[]> {
    await delay(300);
    return [];
}

export async function markNotificationAsRead(id: string): Promise<void> {
    await delay(200);
}

export async function markAllNotificationsAsRead(): Promise<void> {
    await delay(300);
}

/**
 * Settings & Invites
 */
export async function getInvites(): Promise<Invite[]> {
    await delay(300);
    return [];
}

export async function createInvite(data: any): Promise<void> {
    await delay(300);
}

export async function deleteInvite(id: string): Promise<void> {
    await delay(300);
}

export async function getRoles(): Promise<Role[]> {
    await delay(300);
    return [];
}

export async function createRole(data: any): Promise<void> {
    await delay(300);
}

export async function updateRole(id: string, data: any): Promise<void> {
    await delay(300);
}

export async function fetchSettings(key: string): Promise<any> {
    await delay(200);
    return {};
}

export async function saveSettings(key: string, data: any): Promise<void> {
    await delay(300);
}

/**
 * Lead Management Settings (Used in Settings pages)
 */
export async function getLeadStatuses(): Promise<any[]> {
    await delay(200);
    return [];
}

export async function addLeadStatus(label: string, orderIndex?: number): Promise<void> {
    await delay(300);
}

export async function updateLeadStatus(id: string, data: any): Promise<void> {
    await delay(300);
}

export async function deleteLeadStatus(id: string): Promise<void> {
    await delay(300);
}

export async function getPipelineStages(): Promise<any[]> {
    await delay(200);
    return [];
}

export async function addPipelineStage(label: string, orderIndex?: number): Promise<void> {
    await delay(300);
}

export async function updatePipelineStage(id: string, data: any): Promise<void> {
    await delay(300);
}

export async function deletePipelineStage(id: string): Promise<void> {
    await delay(300);
}

export async function getAssignmentRules(): Promise<any[]> {
    await delay(200);
    return [];
}

/**
 * Workflows
 */
export async function fetchWorkflows(): Promise<WorkflowTemplate[]> {
    await delay(300);
    return [];
}

export async function createWorkflow(data: any): Promise<void> {
    await delay(300);
}

export async function updateWorkflow(id: string, data: any): Promise<void> {
    await delay(300);
}

export async function deleteWorkflow(id: string): Promise<void> {
    await delay(300);
}

export async function fetchWorkflowLogs(params: string): Promise<ExecutionLog[]> {
    await delay(300);
    return [];
}

export async function generateWorkflowConfig(prompt: string): Promise<any> {
    await delay(1000);
    return {};
}
