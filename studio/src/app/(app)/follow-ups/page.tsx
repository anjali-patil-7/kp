import { fetchFollowUps, fetchTasks } from "@/lib/api";
import type { FollowUp, Task, FollowUpStatus } from "@/lib/types";
import { isToday, isPast, isFuture } from 'date-fns';
import FollowUpPageClient from "@/components/follow-ups/follow-up-page-client";

function getStatus(dueDate: string, completed: boolean): FollowUpStatus {
    if (completed) return 'Completed';
    const date = new Date(dueDate);
    if (isToday(date)) return 'Due';
    if (isPast(date)) return 'Overdue';
    return 'Upcoming';
}

export default async function FollowUpsPage() {

    const [followUps, tasks] = await Promise.all([fetchFollowUps(), fetchTasks()]);

    // Unify tasks and follow-ups into a single format
    const allItems: FollowUp[] = [
        ...followUps,
        ...tasks.map((task): FollowUp => ({
            id: `task-${task.id}`,
            title: task.title,
            lead: (task as any).lead || null, // Tasks might not have full lead details nested same way
            deal: task.relatedDeal,
            dueDate: task.dueDate,
            priorityScore: 30, // Lower default priority for manual tasks
            status: getStatus(task.dueDate, task.completed),
            isAiGenerated: false,
            lastInteractionSummary: 'Manually created task',
            actionType: 'Task',
        })),
    ];

    // Sort all items by priority score (descending)
    const sortedItems = allItems.sort((a, b) => b.priorityScore - a.priorityScore);

    return (
        <FollowUpPageClient initialItems={sortedItems} />
    );
}
