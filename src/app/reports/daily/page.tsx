import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { currentUser, mockDailyReports } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Plus, Calendar as CalendarIcon, Clock, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";

export default function DailyReportsPage() {
  const user = currentUser;

  return (
    <SidebarProvider>
      <CRMSidebar role={user.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Daily Reports</h1>
          </div>
          <div className="flex items-center gap-3">
             <Button variant="outline" size="sm" className="gap-2">
               <Filter className="h-4 w-4" /> Filter
             </Button>
             <Button size="sm" className="gap-2">
               <Plus className="h-4 w-4" /> Submit Report
             </Button>
          </div>
        </header>
        <main className="p-6 max-w-5xl mx-auto w-full">
          <div className="space-y-6">
             {mockDailyReports.map((report) => (
               <Card key={report.reportId} className="border-border/40 bg-card/40 overflow-hidden">
                 <CardContent className="p-0">
                   <div className="grid grid-cols-1 md:grid-cols-4">
                     <div className="p-4 border-b md:border-b-0 md:border-r border-border/30 bg-secondary/10">
                        <div className="flex items-center gap-2 mb-3">
                           <CalendarIcon className="h-4 w-4 text-primary" />
                           <span className="text-sm font-bold font-mono uppercase tracking-widest">{report.date}</span>
                        </div>
                        <div className="space-y-2">
                           <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Editor</p>
                           <p className="text-sm font-medium">{report.editorName}</p>
                           <Badge variant="outline" className="mt-1 h-5 text-[10px]">{report.hoursWorked} Hours Worked</Badge>
                        </div>
                     </div>
                     <div className="p-4 md:col-span-3 space-y-4">
                        <div>
                          <p className="text-[10px] text-primary uppercase font-bold tracking-widest mb-1">{report.projectId}</p>
                          <h3 className="font-headline font-semibold text-lg">{report.projectName}</h3>
                        </div>
                        <div className="p-4 rounded-lg bg-background/50 border border-border/20 italic text-sm text-foreground/90 leading-relaxed">
                          "{report.workDone}"
                        </div>
                        <div className="flex items-center justify-between pt-2">
                           <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              <span>Submitted at 18:45 PM</span>
                           </div>
                           <Button variant="ghost" size="sm" className="h-7 text-xs">View Full Details</Button>
                        </div>
                     </div>
                   </div>
                 </CardContent>
               </Card>
             ))}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
