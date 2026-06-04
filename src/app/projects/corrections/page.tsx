import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { currentUser, mockRevisionTasks } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { RotateCcw, CheckCircle2, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function CorrectionsPage() {
  const user = currentUser;

  return (
    <SidebarProvider>
      <CRMSidebar role={user.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Corrections</h1>
          </div>
        </header>
        <main className="p-6 max-w-5xl mx-auto w-full">
           <div className="grid gap-4">
              {mockRevisionTasks.map((task) => (
                <Card key={task.revisionId} className="border-destructive/20 bg-destructive/5">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
                    <div className="space-y-1">
                      <CardTitle className="text-sm font-headline text-destructive flex items-center gap-2">
                        <RotateCcw className="h-4 w-4" />
                        Correction Round #{task.revisionNumber}
                      </CardTitle>
                      <p className="text-xs text-muted-foreground font-mono">{task.projectId} - {task.projectName}</p>
                    </div>
                    <Badge variant="outline" className="bg-destructive/10 text-destructive border-destructive/20">
                      {task.status}
                    </Badge>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-3 bg-background/50 rounded-lg border border-destructive/10">
                       <h4 className="text-xs font-bold uppercase text-muted-foreground mb-2 flex items-center gap-1">
                         <AlertCircle className="h-3 w-3" /> Editor Notes / Requirements
                       </h4>
                       <p className="text-sm">{task.notes}</p>
                    </div>
                    <div className="flex items-center justify-between">
                       <div className="text-xs text-muted-foreground">
                         Requested: {task.requestDate}
                       </div>
                       <Button size="sm" className="gap-2 bg-destructive hover:bg-destructive/90 text-white">
                         <CheckCircle2 className="h-4 w-4" /> Mark as Fixed
                       </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              
              {mockRevisionTasks.length === 0 && (
                <div className="flex flex-col items-center justify-center h-64 text-center opacity-50">
                  <CheckCircle2 className="h-12 w-12 mb-4 text-green-500" />
                  <p className="text-lg font-headline">No Active Corrections</p>
                  <p className="text-sm text-muted-foreground">All projects are running smoothly!</p>
                </div>
              )}
           </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
