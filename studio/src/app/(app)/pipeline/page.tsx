import KanbanBoard from "@/components/pipeline/kanban-board";
import { fetchDeals } from "@/lib/api";
import { DealStage } from "@/lib/types";

const DEFAULT_STAGES: DealStage[] = [
  "Prospecting",
  "Qualification",
  "Proposal",
  "Negotiation",
  "Closed - Won",
  "Closed - Lost",
];
import AddDealSheet from "@/components/pipeline/add-deal-sheet";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default async function PipelinePage() {
  const deals = await fetchDeals();

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-shrink-0 mb-6 flex justify-between items-center px-1">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">Deal Pipeline</h1>
          <p className="text-muted-foreground">Visualize and manage your sales deals.</p>
        </div>
        <AddDealSheet>
          <Button>
            <Plus className="mr-2 h-4 w-4" /> New Deal
          </Button>
        </AddDealSheet>
      </div>
      <div className="flex-1 min-h-0 min-w-0">
        <KanbanBoard deals={deals} stages={DEFAULT_STAGES} />
      </div>
    </div>
  );
}
