"use client";

import * as React from "react";
import { Sparkles, Loader2, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { adminProjectHealthInsights } from "@/ai/flows/admin-project-health-insights";
import { Project, DailyReport } from "@/lib/types";

interface AIInsightsPanelProps {
  project: Project;
  reports: DailyReport[];
}

export function AIInsightsPanel({ project, reports }: AIInsightsPanelProps) {
  const [loading, setLoading] = React.useState(false);
  const [insight, setInsight] = React.useState<string | null>(null);

  const generateInsight = async () => {
    setLoading(true);
    try {
      const reportsContent = reports
        .map(r => `[${r.date}] ${r.editorName}: ${r.workDone}`)
        .join("\n");
      
      const result = await adminProjectHealthInsights({
        projectId: project.projectId,
        dailyReportsContent: reportsContent || "No daily reports submitted yet."
      });
      setInsight(result.summary);
    } catch (error) {
      console.error("AI Insight Error:", error);
      setInsight("Failed to generate AI insight. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-headline flex items-center gap-2 text-primary">
          <Sparkles className="h-4 w-4" />
          Production AI Insights
        </CardTitle>
        {!insight && !loading && (
          <Button size="sm" variant="outline" onClick={generateInsight} className="h-8 border-primary/50 text-primary">
            Analyze Progress
          </Button>
        )}
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="flex flex-col items-center justify-center py-6 space-y-2">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <span className="text-xs text-muted-foreground">GenAI is reviewing editor reports...</span>
          </div>
        ) : insight ? (
          <div className="space-y-4">
            <div className="text-sm leading-relaxed text-foreground/90 bg-background/40 p-3 rounded-lg border border-primary/10">
              {insight}
            </div>
            <Button size="sm" variant="ghost" onClick={generateInsight} className="text-[10px] h-6 px-2 text-muted-foreground">
              <RefreshCw className="h-3 w-3 mr-1" /> Re-analyze
            </Button>
          </div>
        ) : (
          <p className="text-xs text-muted-foreground py-2 italic">
            Get an AI-powered summary of this project's health based on recent editor activity.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
