
'use client';

import * as React from 'react';
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { useUser, useDoc, useFirestore, useCollection } from '@/firebase';
import { doc, collection, query, orderBy } from 'firebase/firestore';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, MoreHorizontal, Mail, Phone, Loader2 } from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";

export default function ClientsPage() {
  const { user, loading: authLoading } = useUser();
  const { db } = useFirestore();
  const router = useRouter();

  const userDocRef = React.useMemo(() => {
    if (!db || !user?.uid) return null;
    return doc(db, 'users', user.uid);
  }, [db, user?.uid]);

  const { data: profile, loading: profileLoading } = useDoc(userDocRef);

  const clientsQuery = React.useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'clients'), orderBy('clientName', 'asc'));
  }, [db]);

  const { data: clients, loading: clientsLoading } = useCollection(clientsQuery);

  React.useEffect(() => {
    if (!authLoading && !user) router.push('/login');
    if (profile && profile.role !== 'Admin') router.push('/dashboard');
  }, [user, authLoading, profile, router]);

  if (authLoading || profileLoading || clientsLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile || profile.role !== 'Admin') return null;

  return (
    <SidebarProvider>
      <CRMSidebar role={profile.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Clients</h1>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative hidden md:block w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search clients..." className="pl-9 h-9 bg-secondary/50 border-none" />
             </div>
             <Button size="sm" className="gap-2">
               <Plus className="h-4 w-4" /> Add Client
             </Button>
          </div>
        </header>
        <main className="p-6">
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden shadow-sm">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/20 hover:bg-secondary/20 border-border/50">
                  <TableHead className="w-[200px]">Client Name</TableHead>
                  <TableHead>Company</TableHead>
                  <TableHead>Contact Info</TableHead>
                  <TableHead>Billing Type</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(clients || []).map((client) => (
                  <TableRow key={client.clientId} className="border-border/50">
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-semibold">{client.clientName}</span>
                        <span className="text-[10px] text-muted-foreground font-mono uppercase">{client.clientId}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">{client.companyName}</TableCell>
                    <TableCell>
                      <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Mail className="h-3 w-3" /> {client.email}
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="h-3 w-3" /> {client.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                        {client.billingType}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {(clients || []).length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                      No clients registered.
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
