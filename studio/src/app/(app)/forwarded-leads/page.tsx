'use client';

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, UserPlus, Inbox, Send, StickyNote, CheckCircle, XCircle, Clock } from "lucide-react";
import LeadCard from "@/components/leads/lead-card";
import { Lead, ActivityLog } from "@/lib/types";
import { format, parseISO, differenceInHours } from "date-fns";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Pagination,
    PaginationContent,
    PaginationEllipsis,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from "@/components/ui/pagination";

export default function ForwardedLeadsPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState("received");
    const [leads, setLeads] = useState<Lead[]>([]);
    const [activityLogs, setActivityLogs] = useState<ActivityLog[]>([]);
    const [loading, setLoading] = useState(true);

    // Mock current user ID (In real app, get from auth context)
    const currentUserId = "user-1";

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const { fetchLeads, fetchActivityLogs } = await import('@/lib/api');
            const [leadsData, logsData] = await Promise.all([fetchLeads(), fetchActivityLogs()]);

            if (leadsData) setLeads(leadsData);
            if (logsData) setActivityLogs(logsData);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (leadId: string, action: 'accept' | 'return') => {
        try {
            const { updateLead } = await import('@/lib/api');
            if (action === 'accept') {
                await updateLead(leadId, { transfer_status: 'Accepted' });
            } else {
                // Return logic: Set status to Rejected OR unassign. 
                // For now, setting status to Rejected and clearing owner implies "Returned to Pool" or just marked rejected.
                // Let's mark as Rejected so it stays in list but inactive, or clear owner.
                // To prevent it disappearing immediately effectively "loss", let's just mark Rejected.
                await updateLead(leadId, { transfer_status: 'Rejected' }); // Or owner_id: null
            }
            await fetchData(); // Refresh data
            router.refresh();
        } catch (error) {
            alert("Action failed");
        }
    };

    // Filter: Leads Received (Assigned to Me)
    // Showing all for demo, but prioritizing Pending ones
    const receivedLeads = leads.sort((a, b) => {
        // Show Pending first
        if (a.transfer_status === 'Pending' && b.transfer_status !== 'Pending') return -1;
        if (a.transfer_status !== 'Pending' && b.transfer_status === 'Pending') return 1;
        return 0;
    });

    // Filter: Sent (Forwarded by Me)
    const forwardedLogs = activityLogs.filter(log => log.action === 'ASSIGN' || log.summary.includes('Forwarded'));

    // Pagination for Forwarded Logs
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;
    const totalPages = Math.ceil(forwardedLogs.length / itemsPerPage);
    const paginatedLogs = forwardedLogs.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

    return (
        <div className="space-y-6 p-8 pt-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Forwarded Leads</h2>
                    <p className="text-muted-foreground">Manage leads shared with you and by you.</p>
                </div>
            </div>

            <Tabs defaultValue="received" className="space-y-4" onValueChange={setActiveTab}>
                <TabsList>
                    <TabsTrigger value="received" className="flex items-center gap-2">
                        <Inbox className="h-4 w-4" /> Received
                        {receivedLeads.filter(l => l.transfer_status === 'Pending').length > 0 &&
                            <Badge className="ml-1 bg-blue-600 hover:bg-blue-600">{receivedLeads.filter(l => l.transfer_status === 'Pending').length}</Badge>
                        }
                    </TabsTrigger>
                    <TabsTrigger value="sent" className="flex items-center gap-2">
                        <Send className="h-4 w-4" /> Sent Check
                    </TabsTrigger>
                </TabsList>

                <TabsContent value="received" className="space-y-4">
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {receivedLeads.length > 0 ? (
                            receivedLeads.map(lead => {
                                const isPending = lead.transfer_status === 'Pending';
                                const isStalled = isPending && lead.transfer_date && differenceInHours(new Date(), parseISO(lead.transfer_date)) > 24;

                                return (
                                    <div key={lead.id} className="relative group">
                                        {/* Sticky Note */}
                                        {lead.transfer_note && (
                                            <div className="absolute -top-3 -right-2 z-10 max-w-[200px] bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 text-xs p-2 rounded shadow-sm border border-yellow-200 rotate-2 transform transition-transform group-hover:rotate-0">
                                                <div className="flex items-center gap-1 font-semibold mb-1">
                                                    <StickyNote className="h-3 w-3" /> Note
                                                </div>
                                                "{lead.transfer_note}"
                                            </div>
                                        )}

                                        {/* Stalled Alert */}
                                        {isStalled && (
                                            <div className="absolute -top-3 left-2 z-10 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-xs px-2 py-1 rounded-full font-bold border border-red-200 flex items-center gap-1 animate-pulse">
                                                <Clock className="h-3 w-3" /> Stalled (&gt;24h)
                                            </div>
                                        )}

                                        <div className={isPending ? "ring-2 ring-primary/20 rounded-lg" : ""}>
                                            <LeadCard lead={lead} />

                                            {/* Accept/Return Actions */}
                                            {isPending && (
                                                <div className="mt-2 flex gap-2">
                                                    <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white" size="sm" onClick={() => handleAction(lead.id, 'accept')}>
                                                        <CheckCircle className="mr-2 h-4 w-4" /> Accept
                                                    </Button>
                                                    <Button className="flex-1" variant="destructive" size="sm" onClick={() => handleAction(lead.id, 'return')}>
                                                        <XCircle className="mr-2 h-4 w-4" /> Return
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                )
                            })
                        ) : (
                            <div className="col-span-full text-center py-12 text-muted-foreground">
                                No leads received yet.
                            </div>
                        )}
                    </div>
                </TabsContent>

                <TabsContent value="sent">
                    <Card>
                        <CardHeader>
                            <CardTitle>Forwarding History</CardTitle>
                            <CardDescription>History of leads you have assigned to others.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="rounded-md border">
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead className="w-[180px]">Date</TableHead>
                                            <TableHead>Action</TableHead>
                                            <TableHead>Lead</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {paginatedLogs.length > 0 ? (
                                            paginatedLogs.map(log => (
                                                <TableRow key={log.id}>
                                                    <TableCell className="font-medium">
                                                        {format(parseISO(log.timestamp), "MMM d, yyyy h:mm a")}
                                                    </TableCell>
                                                    <TableCell>
                                                        {log.summary}
                                                    </TableCell>
                                                    <TableCell>
                                                        {log.target && log.target.type === 'Lead' ? (
                                                            <Link href={`/leads/${log.target.id}`} className="hover:underline text-primary font-semibold">
                                                                {log.target.name || "Unknown Lead"}
                                                            </Link>
                                                        ) : (
                                                            <span className="text-muted-foreground">N/A</span>
                                                        )}
                                                    </TableCell>
                                                </TableRow>
                                            ))
                                        ) : (
                                            <TableRow>
                                                <TableCell colSpan={3} className="h-24 text-center">
                                                    No forwarding history found.
                                                </TableCell>
                                            </TableRow>
                                        )}
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Pagination Controls */}
                            {totalPages > 1 && (
                                <div className="mt-4">
                                    <Pagination>
                                        <PaginationContent>
                                            <PaginationItem>
                                                <PaginationPrevious
                                                    href="#"
                                                    onClick={(e) => { e.preventDefault(); if (currentPage > 1) setCurrentPage(c => c - 1); }}
                                                    className={currentPage === 1 ? 'pointer-events-none opacity-50' : ''}
                                                />
                                            </PaginationItem>

                                            {Array.from({ length: totalPages }).map((_, i) => (
                                                <PaginationItem key={i}>
                                                    <PaginationLink
                                                        href="#"
                                                        isActive={currentPage === i + 1}
                                                        onClick={(e) => { e.preventDefault(); setCurrentPage(i + 1); }}
                                                    >
                                                        {i + 1}
                                                    </PaginationLink>
                                                </PaginationItem>
                                            ))}

                                            <PaginationItem>
                                                <PaginationNext
                                                    href="#"
                                                    onClick={(e) => { e.preventDefault(); if (currentPage < totalPages) setCurrentPage(c => c + 1); }}
                                                    className={currentPage === totalPages ? 'pointer-events-none opacity-50' : ''}
                                                />
                                            </PaginationItem>
                                        </PaginationContent>
                                    </Pagination>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
