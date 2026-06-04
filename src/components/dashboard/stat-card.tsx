import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ElementType;
  description?: string;
  trend?: {
    value: number;
    isUp: boolean;
  };
  className?: string;
}

export function StatCard({ title, value, icon: Icon, description, trend, className }: StatCardProps) {
  return (
    <Card className={cn(
      "overflow-hidden border border-border/50 bg-card hover:bg-secondary/20 transition-all duration-300 hover:scale-[1.02] shadow-xl group",
      className
    )}>
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2.5 bg-secondary/50 rounded-xl group-hover:bg-primary/20 transition-colors">
            <Icon className="h-5 w-5 text-primary" />
          </div>
          {trend && (
            <div className={cn(
              "text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter",
              trend.isUp ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
            )}>
              {trend.isUp ? "↑" : "↓"} {trend.value}%
            </div>
          )}
        </div>
        <div className="space-y-1">
          <h3 className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{title}</h3>
          <p className="text-3xl font-headline font-bold tracking-tight">{value}</p>
          {description && (
            <p className="text-[10px] text-muted-foreground mt-2 italic">{description}</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
