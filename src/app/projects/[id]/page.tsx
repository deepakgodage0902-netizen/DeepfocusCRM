
'use client';

import * as React from 'react';
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { useUser, useDoc, useFirestore, useCollection } from '@/firebase';
import { doc, collection, query, where, orderBy } from 'firebase/firestore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Clock, 
  ExternalLink, 
  HardDrive, 
  MapPin, 
  User as UserIcon, 
  IndianRupee,
  ChevronLeft,
  RotateCcw,
  PauseCircle,
  Loader2
} from "lucide-react";
import { ProjectStatusBadge } from "@/components/projects/project-status-badge";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";
import { AIInsightsPanel } from "@/components/projects/ai-insights-panel";
import { useRouter } from "next/navigation";

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const { user, loading: authLoading } = useUser();
  const { db } = useFirestore();
  const router = useRouter();

  const projectRef = React.useMemo(() => {
    if (!db || !params.id) return null;
    return doc(db, 'projects', params.id);
  }, [db, params.id]);

  const { data: project, loading: projectLoading } = useDoc(projectRef);

  const reportsQuery = React.useMemo(() => {
    if (!db || !params.id) return null;
    return query(collection(db, 'daily_reports'), where('projectId', '==', params.id), orderBy('date', 'desc'));
  }, [db, params.id]);

  const { data: reports, loading: reportsLoading } = useCollection(reportsQuery);

  const userDocRef = React.useMemo(() => {
    if (!db || !user?.uid) return null;
    return doc(db, 'users', user.uid);
  }, [db, user?.uid]);

  const { data: profile } = useDoc(userDocRef);

  React.useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  if (authLoading || projectLoading || reportsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!project || !profile) {
    return (
      <div className="p-12 text-center text-muted-foreground">
        Project not found.
      </div>
    );
  }

  return (
    <SidebarProvider>
      <CRMSidebar role={profile.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <Button variant="ghost" size="icon" asChild className="mr-2">
            <Link href="/projects"><ChevronLeft className="h-5 w-5" /></Link>
          </Button>
          <div className="flex flex-col">
            <h1 className="text-xl font-headline font-semibold">{project.projectName}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs font-mono text-primary font-bold">{project.projectId}</span>
              <span className="text-xs text-muted-foreground">•</span>
              <span className="text-xs text-muted-foreground">{project.clientName}</span>
            </div>
          </div>
          <div className="ml-auto flex items-center gap-3">
             <ProjectStatusBadge status={project.status} />
          </div>
        </header>
        <main className="p-6 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            {profile.role === 'Admin' && <AIInsightsPanel project={project} reports={reports || []} />}
            
            <Tabs defaultValue="overview" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-secondary/50">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="storage">Storage</TabsTrigger>
                <TabsTrigger value="reports">Activity</TabsTrigger>
                <TabsTrigger value="history">History</TabsTrigger>
              </TabsList>
              
              <TabsContent value="overview" className="mt-6 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl border border-border/50 bg-card/50 space-y-4">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <Clock className="h-4 w-4" /> Timeline
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Deadline</span>
                        <span className="font-semibold text-accent">{project.deadlineDate}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-xl border border-border/50 bg-card/50 space-y-4">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <UserIcon className="h-4 w-4" /> Team
                    </h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Status</span>
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">{project.status}</Badge>
                      </div>
                    </div>
                  </div>
                </div>

                {profile.role === 'Admin' && (
                  <div className="p-4 rounded-xl border border-border/30 bg-secondary/20 space-y-4 shadow-sm">
                    <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                      <IndianRupee className="h-4 w-4" /> Financials
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">Project Value</span>
                        <p className="font-headline font-bold">₹{project.projectValue?.toLocaleString()}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">Received</span>
                        <p className="font-headline font-bold text-green-500">₹{project.advanceReceived?.toLocaleString()}</p>
                      </div>
                      <div className="space-y-1">
                        <span className="text-xs text-muted-foreground">Balance</span>
                        <p className="font-headline font-bold text-destructive">₹{project.balanceDue?.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                )}
              </TabsContent>
              
              <TabsContent value="storage" className="mt-6 space-y-4">
                <Card className="border-border/50 bg-card shadow-sm">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-center gap-3">
                      <HardDrive className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-sm font-semibold">Hard Disk: {project.hardDiskName}</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-bold flex items-center gap-1"><MapPin className="h-3 w-3" /> Footage Path</p>
                        <code className="text-xs bg-secondary/50 p-2 rounded block truncate">{project.rawFootageLocation}</code>
                      </div>
                      <Button variant="outline" className="w-full gap-2 border-primary/20 hover:bg-primary/5 text-primary" asChild>
                        <Link href={project.googleDriveLink || '#'} target="_blank"><ExternalLink className="h-4 w-4" /> Cloud Drive</Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reports" className="mt-6">
                <div className="space-y-4">
                  {(reports || []).map((report) => (
                    <div key={report.reportId} className="p-4 rounded-xl border border-border/50 bg-card/30 space-y-2 shadow-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-muted-foreground uppercase">{report.date}</span>
                        <Badge variant="outline" className="text-[10px] h-5">{report.hoursWorked} hrs</Badge>
                      </div>
                      <p className="text-sm text-foreground/80 italic border-l-2 border-primary/30 pl-3">"{report.workDone}"</p>
                    </div>
                  ))}
                  <Button className="w-full bg-secondary hover:bg-secondary/80 text-foreground border border-border/50">
                    <Clock className="h-4 w-4 mr-2" /> Add Daily Report
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>

          <div className="space-y-6">
             <Card className="shadow-sm">
               <CardHeader className="pb-3"><CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Quick Actions</CardTitle></CardHeader>
               <CardContent className="space-y-2">
                 {profile.role === 'Admin' && <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Mark as Delivered</Button>}
                 <Button variant="outline" className="w-full gap-2"><RotateCcw className="h-4 w-4" /> Request Correction</Button>
                 <Button variant="outline" className="w-full gap-2"><PauseCircle className="h-4 w-4" /> Put on Hold</Button>
               </CardContent>
             </Card>

             <Card className="bg-destructive/5 border-destructive/20 shadow-sm">
               <CardHeader className="pb-3"><CardTitle className="text-xs font-bold text-destructive uppercase tracking-widest">Priority Status</CardTitle></CardHeader>
               <CardContent>
                 <div className="flex items-center gap-2">
                    <div className={`h-2 w-2 rounded-full ${project.priority === 'Urgent' ? 'bg-destructive animate-pulse' : 'bg-orange-500'}`} />
                    <span className="text-sm font-bold">{project.priority} Priority</span>
                 </div>
               </CardContent>
             </Card>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
