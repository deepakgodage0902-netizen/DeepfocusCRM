
'use client';

import * as React from 'react';
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { useUser, useDoc, useFirestore, useCollection } from '@/firebase';
import { doc, collection, query, orderBy } from 'firebase/firestore';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, MoreVertical, Eye, Loader2 } from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { ProjectStatusBadge } from "@/components/projects/project-status-badge";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ProjectsPage() {
  const { user, loading: authLoading } = useUser();
  const { db } = useFirestore();
  const router = useRouter();

  const userDocRef = React.useMemo(() => {
    if (!db || !user?.uid) return null;
    return doc(db, 'users', user.uid);
  }, [db, user?.uid]);

  const { data: profile } = useDoc(userDocRef);

  const projectsQuery = React.useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'projects'), orderBy('projectId', 'desc'));
  }, [db]);

  const { data: projects, loading: projectsLoading } = useCollection(projectsQuery);

  React.useEffect(() => {
    if (!authLoading && !user) router.push('/login');
  }, [user, authLoading, router]);

  if (authLoading || projectsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile) return null;

  // Filter projects for editors
  const visibleProjects = profile.role === 'Admin' 
    ? projects 
    : (projects || []).filter(p => p.assignedEditor === user?.uid);

  return (
    <SidebarProvider>
      <CRMSidebar role={profile.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Projects</h1>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative hidden md:block w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search projects..." className="pl-9 h-9 bg-secondary/50 border-none" />
             </div>
             <Button variant="secondary" size="sm">
               <Filter className="h-4 w-4 mr-2" /> Filter
             </Button>
          </div>
        </header>
        <main className="p-6">
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/20 hover:bg-secondary/20 border-border/50">
                  <TableHead className="w-[100px]">ID</TableHead>
                  <TableHead>Project Name</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Deadline</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(visibleProjects || []).map((project) => (
                  <TableRow key={project.projectId} className="border-border/50">
                    <TableCell className="font-mono text-xs font-bold text-primary">{project.projectId}</TableCell>
                    <TableCell className="font-medium">{project.projectName}</TableCell>
                    <TableCell className="text-muted-foreground">{project.clientName}</TableCell>
                    <TableCell className="text-sm">{project.deadlineDate}</TableCell>
                    <TableCell>
                      <ProjectStatusBadge status={project.status} />
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" asChild>
                          <Link href={`/projects/${project.projectId}`}>
                            <Eye className="h-4 w-4" />
                          </Link>
                        </Button>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
                {(visibleProjects || []).length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                      No projects found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
