"use client";

import * as React from "react";
import { 
  Film, 
  Clock, 
  RotateCcw, 
  CheckCircle2, 
  AlertCircle,
  ExternalLink,
  ChevronRight,
  PlusCircle
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { StatCard } from "./stat-card";
import { mockProjects, mockDailyReports, mockRevisionTasks } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProjectStatusBadge } from "@/components/projects/project-status-badge";
import Link from "next/link";

interface EditorOverviewProps {
  userId: string;
}

export function EditorOverview({ userId }: EditorOverviewProps) {
  const myProjects = mockProjects.filter(p => p.assignedEditor === userId);
  const myPendingRevisions = mockRevisionTasks.filter(r => r.assignedEditor === userId && r.status === 'Pending');
  const myRecentReports = mockDailyReports.filter(r => r.editorId === userId).slice(0, 3);

  const hoursThisWeek = myRecentReports.reduce((acc, r) => acc + r.hoursWorked, 0);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Active Projects" 
          value={myProjects.filter(p => p.status === 'In Progress').length} 
          icon={Film} 
        />
        <StatCard 
          title="Pending Corrections" 
          value={myPendingRevisions.length} 
          icon={RotateCcw} 
          className={myPendingRevisions.length > 0 ? "border-l-4 border-l-destructive" : ""}
        />
        <StatCard 
          title="Hours Worked (Week)" 
          value={hoursThisWeek} 
          icon={Clock} 
        />
        <StatCard 
          title="Completed (MTD)" 
          value={myProjects.filter(p => p.status === 'Delivered').length} 
          icon={CheckCircle2} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-headline">Assigned Projects</CardTitle>
            <Button variant="ghost" size="sm" asChild>
              <Link href="/projects" className="text-xs">View All <ChevronRight className="h-3 w-3 ml-1" /></Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myProjects.length > 0 ? (
                myProjects.map((project) => (
                  <div key={project.projectId} className="flex items-center justify-between p-4 rounded-xl border border-border/50 bg-secondary/10 hover:bg-secondary/20 transition-colors">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-primary">{project.projectId}</span>
                        <h4 className="text-sm font-semibold">{project.projectName}</h4>
                      </div>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <AlertCircle className="h-3 w-3 text-orange-500" /> Deadline: {project.deadlineDate}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <ProjectStatusBadge status={project.status} />
                      <Button variant="ghost" size="icon" asChild>
                        <Link href={`/projects/${project.projectId}`}>
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 opacity-50">
                  <Film className="h-12 w-12 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm">No projects currently assigned to you.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-primary/5 border-primary/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium uppercase tracking-wider text-primary flex items-center gap-2">
                <PlusCircle className="h-4 w-4" /> Quick Report
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-xs text-muted-foreground italic">Submit your daily work log to keep the admin updated on project progress.</p>
              <Button className="w-full bg-primary hover:bg-primary/90">Submit Daily Report</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {myRecentReports.map((report) => (
                <div key={report.reportId} className="space-y-1 border-l-2 border-primary/30 pl-3 py-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold uppercase text-muted-foreground">{report.date}</span>
                    <Badge variant="outline" className="text-[10px] h-4">{report.hoursWorked}h</Badge>
                  </div>
                  <p className="text-xs font-medium truncate">{report.projectName}</p>
                  <p className="text-[10px] text-muted-foreground line-clamp-2 italic">"{report.workDone}"</p>
                </div>
              ))}
              <Button variant="ghost" className="w-full text-xs h-8 text-muted-foreground" asChild>
                <Link href="/reports/daily">View Activity Log</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}