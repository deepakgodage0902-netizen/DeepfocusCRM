import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { currentUser, mockProjectHolds, mockProjects } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { PauseCircle, PlayCircle, History, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function ProjectHoldsPage() {
  const user = currentUser;

  return (
    <SidebarProvider>
      <CRMSidebar role={user.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Active Holds</h1>
          </div>
          <Button size="sm" className="gap-2 bg-orange-600 hover:bg-orange-700">
            <PauseCircle className="h-4 w-4" /> Request Hold
          </Button>
        </header>
        <main className="p-6 max-w-5xl mx-auto w-full">
           <div className="grid gap-6">
              {mockProjectHolds.map((hold) => {
                const project = mockProjects.find(p => p.projectId === hold.projectId);
                return (
                  <Card key={hold.holdId} className="border-orange-500/20 bg-orange-500/5">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0">
                      <div className="space-y-1">
                        <CardTitle className="text-sm font-headline text-orange-500 flex items-center gap-2">
                          <PauseCircle className="h-4 w-4" />
                          On Hold: {hold.reason}
                        </CardTitle>
                        <p className="text-xs text-muted-foreground font-mono">{hold.projectId} - {project?.projectName}</p>
                      </div>
                      <Badge className="bg-orange-500 text-white border-none">
                        {hold.status}
                      </Badge>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="p-3 bg-background/50 rounded-lg border border-orange-500/10">
                         <p className="text-sm leading-relaxed">{hold.notes}</p>
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-2 border-y border-orange-500/10">
                         <div className="space-y-1">
                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Started On</p>
                            <p className="text-sm font-mono">{hold.holdStartDate}</p>
                         </div>
                         <div className="space-y-1">
                            <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-widest">Total Days</p>
                            <p className="text-sm font-semibold">{hold.totalHoldDays} Days</p>
                         </div>
                      </div>
                      <div className="flex items-center justify-end">
                         <Button size="sm" className="gap-2 bg-green-600 hover:bg-green-700 text-white">
                           <PlayCircle className="h-4 w-4" /> Resume Project
                         </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
              
              <div className="pt-8 border-t border-border/30">
                <h3 className="text-lg font-headline font-semibold flex items-center gap-2 mb-4">
                  <History className="h-5 w-5 text-muted-foreground" />
                  Hold History
                </h3>
                <div className="p-8 rounded-xl border border-dashed border-border/50 text-center opacity-40">
                  <Clock className="h-8 w-8 mx-auto mb-2" />
                  <p className="text-sm">No historical hold records found.</p>
                </div>
              </div>
           </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
