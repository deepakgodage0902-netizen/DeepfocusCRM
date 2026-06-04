
'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { AdminOverview } from "@/components/dashboard/admin-overview";
import { EditorOverview } from "@/components/dashboard/editor-overview";
import { Button } from "@/components/ui/button";
import { Plus, Download, Loader2 } from "lucide-react";
import { useUser, useDoc, useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';

export default function DashboardPage() {
  const { user, loading: authLoading } = useUser();
  const { db } = useFirestore();
  const router = useRouter();

  const userDocRef = React.useMemo(() => {
    if (!db || !user?.uid) return null;
    return doc(db, 'users', user.uid);
  }, [db, user?.uid]);

  const { data: profile, loading: profileLoading } = useDoc(userDocRef);

  React.useEffect(() => {
    if (!authLoading && !user) {
      router.push('/login');
    }
  }, [user, authLoading, router]);

  if (authLoading || profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!user || !profile) return null;

  return (
    <SidebarProvider>
      <CRMSidebar role={profile.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            {profile.role === 'Admin' && (
              <>
                <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
                  <Download className="h-4 w-4" /> Export
                </Button>
                <Button size="sm" className="items-center gap-2">
                  <Plus className="h-4 w-4" /> New Project
                </Button>
              </>
            )}
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-muted-foreground hidden md:block">
                {profile.name || profile.email}
              </span>
              <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 overflow-hidden">
                <span className="text-xs font-bold">{profile.name?.[0] || profile.email?.[0]?.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </header>
        <main className="p-6 max-w-7xl mx-auto w-full">
          {profile.role === 'Admin' ? (
            <AdminOverview />
          ) : (
            <EditorOverview userId={user.uid} />
          )}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
