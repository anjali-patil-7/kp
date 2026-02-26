

'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { PlusCircle, FileDown, Flame, Sun, Snowflake, X, Users, Mail, Phone, MessageSquare, SlidersHorizontal } from "lucide-react";
import { fetchLeads, fetchUsers } from "@/lib/api";
import type { Lead, User } from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import LeadsList from '@/components/leads/leads-list';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import AddLeadSheet from '@/components/leads/add-lead-sheet';
import ImportLeadsSheet from '@/components/leads/import-leads-sheet';
import { DatePickerWithRange } from '@/components/ui/date-range-picker';
import { DateRange } from 'react-day-picker';
import { isWithinInterval, parseISO, startOfDay, endOfDay } from 'date-fns';
import { Slider } from "@/components/ui/slider";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ArrowUpDown, Filter } from "lucide-react";

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);

  const [filters, setFilters] = useState({
    status: 'all',
    owner: 'all',
    source: 'all',
    followUp: 'all',
  });
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [sortBy, setSortBy] = useState('updated_desc');
  const [scoreRange, setScoreRange] = useState([0, 100]);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [leadsData, usersData] = await Promise.all([fetchLeads(), fetchUsers()]);
      setLeads(leadsData);
      setUsers(usersData);
    } catch (error) {
      console.error("Failed to load leads data", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadData();

    // Auto-refresh every 5 seconds (Real-time feel)
    const interval = setInterval(loadData, 5000);
    return () => clearInterval(interval);
  }, []);

  const filteredLeads = leads.filter(lead => {
    if (filters.status !== 'all' && lead.status !== filters.status) return false;
    if (filters.owner !== 'all' && lead.owner?.id !== filters.owner) return false;
    if (filters.source !== 'all' && lead.source !== filters.source) return false;
    const followUpStatus = lead.followUpStatus || 'None';
    if (filters.followUp !== 'all' && followUpStatus !== filters.followUp) return false;

    // Date Range Filter (Last Interaction)
    if (dateRange?.from) {
      const interactionDate = parseISO(lead.lastInteraction.date);
      const start = startOfDay(dateRange.from);
      const end = dateRange.to ? endOfDay(dateRange.to) : endOfDay(dateRange.from);

      if (!isWithinInterval(interactionDate, { start, end })) return false;
    }

    // Advanced Filter: Deal Score
    if (lead.dealScore < scoreRange[0] || lead.dealScore > scoreRange[1]) return false;

    return true;
  }).sort((a, b) => {
    if (sortBy === 'updated_desc') {
      return new Date(b.lastInteraction.date).getTime() - new Date(a.lastInteraction.date).getTime();
    }
    if (sortBy === 'score_desc') {
      return b.dealScore - a.dealScore;
    }
    if (sortBy === 'score_asc') {
      return a.dealScore - b.dealScore;
    }
    if (sortBy === 'name_asc') {
      return a.name.localeCompare(b.name);
    }
    return 0;
  });

  const hotLeads = filteredLeads.filter(l => l.temperature === 'Hot' && l.status !== 'Lost');
  const warmLeads = filteredLeads.filter(l => l.temperature === 'Warm' && l.status !== 'Lost');
  const coldLeads = filteredLeads.filter(l => l.temperature === 'Cold' && l.status !== 'Lost');

  const handleSelectLead = (leadId: string, isSelected: boolean) => {
    setSelectedLeads(prev =>
      isSelected ? [...prev, leadId] : prev.filter(id => id !== leadId)
    );
  };

  const totalValue = filteredLeads
    .filter(l => l.status !== 'Lost')
    .reduce((sum, lead) => sum + (lead.dealScore * 1000), 0)
    .toLocaleString('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 });

  const followUpsNeeded = filteredLeads.filter(l => l.followUpStatus === 'Overdue' || l.followUpStatus === 'None').length;

  const leadStatuses = ['New', 'Contacted', 'Qualified', 'Lost'];
  const leadSources = ['Organic', 'Referral', 'Paid', 'Social', 'Import', 'Website'];
  const followUpStatuses = ['Pending', 'Overdue', 'None'];

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      status: 'all',
      owner: 'all',
      source: 'all',
      followUp: 'all',
    });
    setDateRange(undefined);
    setSortBy('updated_desc');
    setScoreRange([0, 100]);
  };

  return (
    <div className="space-y-6 flex flex-col h-full">
      <div className="flex-shrink-0">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">Leads</h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-2">
              <span><span className="font-bold text-foreground">{filteredLeads.length}</span> total leads</span>
              <span><span className="font-bold text-foreground">{hotLeads.length}</span> hot leads</span>
              <span><span className="font-bold text-foreground">{followUpsNeeded}</span> need follow-up</span>
              <span>Est. Pipeline: <span className="font-bold text-foreground">{totalValue}</span></span>
            </div>
          </div>
          <div className="flex gap-2">
            <ImportLeadsSheet onSuccess={loadData}>
              <Button variant="outline">
                <FileDown className="mr-2 h-4 w-4" />
                Import CSV
              </Button>
            </ImportLeadsSheet>
            <AddLeadSheet onSuccess={loadData}>
              <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Lead
              </Button>
            </AddLeadSheet>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2 p-3 rounded-lg bg-muted/50 border-b">
        <h3 className="text-sm font-semibold mr-2 flex items-center gap-2 shrink-0">
          <SlidersHorizontal className="h-4 w-4" />
          Filters
        </h3>

        <Select value={filters.status} onValueChange={(value) => handleFilterChange('status', value)}>
          <SelectTrigger className="w-full sm:w-auto text-xs h-8">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            {leadStatuses.map(status => (
              <SelectItem key={status} value={status}>{status}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.owner} onValueChange={(value) => handleFilterChange('owner', value)}>
          <SelectTrigger className="w-full sm:w-auto text-xs h-8">
            <SelectValue placeholder="Owner" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Owners</SelectItem>
            {users.map(user => (
              <SelectItem key={user.id} value={user.id}>{user.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.source} onValueChange={(value) => handleFilterChange('source', value)}>
          <SelectTrigger className="w-full sm:w-auto text-xs h-8">
            <SelectValue placeholder="Source" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Sources</SelectItem>
            {leadSources.map(source => (
              <SelectItem key={source} value={source}>{source}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filters.followUp} onValueChange={(value) => handleFilterChange('followUp', value)}>
          <SelectTrigger className="w-full sm:w-auto text-xs h-8">
            <SelectValue placeholder="Follow-up" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Follow-ups</SelectItem>
            {followUpStatuses.map(status => (
              <SelectItem key={status} value={status}>{status}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <DatePickerWithRange date={dateRange} setDate={setDateRange} />

        <div className="h-6 border-l mx-2 hidden sm:block"></div>

        <Select value={sortBy} onValueChange={setSortBy}>
          <SelectTrigger className="w-full sm:w-auto text-xs h-8">
            <ArrowUpDown className="mr-2 h-3 w-3" />
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="updated_desc">Last Updated</SelectItem>
            <SelectItem value="score_desc">Deal Score: High to Low</SelectItem>
            <SelectItem value="score_asc">Deal Score: Low to High</SelectItem>
            <SelectItem value="name_asc">Name: A-Z</SelectItem>
          </SelectContent>
        </Select>

        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 text-xs border-dashed">
              <Filter className="mr-2 h-3 w-3" />
              Advanced
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="grid gap-4">
              <div className="space-y-2">
                <h4 className="font-medium leading-none">Deal Score Range</h4>
                <p className="text-xs text-muted-foreground">Filter leads by AI deal probability.</p>
              </div>
              <div className="pt-2">
                <Slider
                  defaultValue={[0, 100]}
                  max={100}
                  step={1}
                  value={scoreRange}
                  onValueChange={setScoreRange}
                  className="w-full"
                />
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>{scoreRange[0]}%</span>
                  <span>{scoreRange[1]}%</span>
                </div>
              </div>
            </div>
          </PopoverContent>
        </Popover>

        <Button variant="ghost" size="sm" onClick={clearFilters} className="ml-0 sm:ml-auto">
          <X className="mr-2 h-4 w-4" />
          Clear
        </Button>
      </div>

      {selectedLeads.length > 0 && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-muted border border-dashed animate-in fade-in-50">
          <p className="text-sm font-medium">{selectedLeads.length} lead{selectedLeads.length > 1 ? 's' : ''} selected</p>
          <div className="h-6 border-l mx-2"></div>
          <Button variant="ghost" size="sm"><Users className="mr-2 h-4 w-4" /> Assign</Button>
          <Button variant="ghost" size="sm"><Mail className="mr-2 h-4 w-4" /> Email</Button>
          <Button variant="ghost" size="sm"><Phone className="mr-2 h-4 w-4" /> Call</Button>
          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
            <X className="mr-2 h-4 w-4" /> Mark as Lost
          </Button>
          <Button variant="ghost" size="icon" className="ml-auto h-8 w-8" onClick={() => setSelectedLeads([])}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      )}

      <Tabs defaultValue="hot" className="flex-grow flex flex-col">
        <TabsList className="w-full sm:w-auto self-start">
          <TabsTrigger value="hot"><Flame className="mr-2 h-4 w-4 text-red-500" /> Hot ({hotLeads.length})</TabsTrigger>
          <TabsTrigger value="warm"><Sun className="mr-2 h-4 w-4 text-yellow-500" /> Warm ({warmLeads.length})</TabsTrigger>
          <TabsTrigger value="cold"><Snowflake className="mr-2 h-4 w-4 text-blue-500" /> Cold ({coldLeads.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="hot" className="flex-grow mt-4">
          <LeadsList leads={hotLeads} selectedLeads={selectedLeads} onSelectLead={handleSelectLead} onRefresh={loadData} />
        </TabsContent>
        <TabsContent value="warm" className="flex-grow mt-4">
          <LeadsList leads={warmLeads} selectedLeads={selectedLeads} onSelectLead={handleSelectLead} onRefresh={loadData} />
        </TabsContent>
        <TabsContent value="cold" className="flex-grow mt-4">
          <LeadsList leads={coldLeads} selectedLeads={selectedLeads} onSelectLead={handleSelectLead} onRefresh={loadData} />
        </TabsContent>
      </Tabs>

    </div>
  );
}
