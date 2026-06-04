import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { currentUser, mockProjects, mockProjectTypes } from "@/lib/mock-data";
import { 
  Film, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Download,
  Calendar
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { redirect } from "next/navigation";

export default function AnalyticsPage() {
  const user = currentUser;

  if (user.role !== 'Admin') {
    redirect('/dashboard');
  }

  const projectStats = {
    total: mockProjects.length,
    active: mockProjects.filter(p => p.status === 'In Progress').length,
    correction: mockProjects.filter(p => p.status === 'Correction').length,
    review: mockProjects.filter(p => p.status === 'Review').length,
  };

  return (
    <SidebarProvider>
      <CRMSidebar role={user.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Reports & Analytics</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
               <Calendar className="h-4 w-4" /> May 2024
            </Button>
            <Button size="sm" className="gap-2">
               <Download className="h-4 w-4" /> Download Report
            </Button>
          </div>
        </header>
        <main className="p-6 space-y-6">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card>
                 <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                       <div>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold">Total Projects</p>
                          <h3 className="text-2xl font-bold font-headline">{projectStats.total}</h3>
                       </div>
                       <div className="p-2 bg-primary/10 rounded-lg">
                          <Film className="h-5 w-5 text-primary" />
                       </div>
                    </div>
                 </CardContent>
              </Card>
              <Card>
                 <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                       <div>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold">Active Editing</p>
                          <h3 className="text-2xl font-bold font-headline">{projectStats.active}</h3>
                       </div>
                       <div className="p-2 bg-blue-500/10 rounded-lg">
                          <Clock className="h-5 w-5 text-blue-500" />
                       </div>
                    </div>
                 </CardContent>
              </Card>
              <Card>
                 <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                       <div>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold">In Correction</p>
                          <h3 className="text-2xl font-bold font-headline text-destructive">{projectStats.correction}</h3>
                       </div>
                       <div className="p-2 bg-destructive/10 rounded-lg">
                          <AlertCircle className="h-5 w-5 text-destructive" />
                       </div>
                    </div>
                 </CardContent>
              </Card>
              <Card>
                 <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                       <div>
                          <p className="text-[10px] text-muted-foreground uppercase font-bold">Review Pending</p>
                          <h3 className="text-2xl font-bold font-headline text-yellow-500">{projectStats.review}</h3>
                       </div>
                       <div className="p-2 bg-yellow-500/10 rounded-lg">
                          <CheckCircle2 className="h-5 w-5 text-yellow-500" />
                       </div>
                    </div>
                 </CardContent>
              </Card>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="border-border/50 bg-card/30">
                 <CardHeader>
                    <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Projects by Category</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                    {mockProjectTypes.map((type) => {
                      const count = mockProjects.filter(p => p.projectType === type.typeName).length;
                      const percentage = (count / mockProjects.length) * 100;
                      return (
                        <div key={type.typeId} className="space-y-2">
                           <div className="flex items-center justify-between text-xs">
                              <span className="font-medium">{type.typeName}</span>
                              <span className="text-muted-foreground">{count} Projects ({percentage.toFixed(0)}%)</span>
                           </div>
                           <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
                              <div className="h-full bg-primary" style={{ width: `${percentage}%` }} />
                           </div>
                        </div>
                      )
                    })}
                 </CardContent>
              </Card>

              <Card className="border-border/50 bg-card/30">
                 <CardHeader>
                    <CardTitle className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Editor Performance (Tasks)</CardTitle>
                 </CardHeader>
                 <CardContent className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
                       <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center font-bold text-xs">RE</div>
                          <span className="text-sm font-medium">Rohan Editor</span>
                       </div>
                       <div className="text-right">
                          <p className="text-xs font-bold">4 Active</p>
                          <p className="text-[10px] text-muted-foreground">2 In Review</p>
                       </div>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/20">
                       <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-accent/20 flex items-center justify-center font-bold text-xs">AE</div>
                          <span className="text-sm font-medium">Anjali Editor</span>
                       </div>
                       <div className="text-right">
                          <p className="text-xs font-bold">2 Active</p>
                          <p className="text-[10px] text-muted-foreground">0 In Review</p>
                       </div>
                    </div>
                 </CardContent>
              </Card>
           </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
