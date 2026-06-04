import { ProjectStatus } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusStyles: Record<ProjectStatus, string> = {
  'New': 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'Assigned': 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  'In Progress': 'bg-primary/10 text-primary border-primary/20',
  'Review': 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
  'Correction': 'bg-destructive/10 text-destructive border-destructive/20',
  'On Hold': 'bg-orange-500/10 text-orange-500 border-orange-500/20',
  'Delivered': 'bg-green-500/10 text-green-500 border-green-500/20',
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className={cn(
      "px-2.5 py-0.5 rounded-full text-xs font-semibold border",
      statusStyles[status]
    )}>
      {status}
    </span>
  );
}
