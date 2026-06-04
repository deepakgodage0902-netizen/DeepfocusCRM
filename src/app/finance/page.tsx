
'use client';

import * as React from 'react';
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { useUser, useDoc, useFirestore, useCollection } from '@/firebase';
import { doc, collection, query, orderBy } from 'firebase/firestore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  IndianRupee, 
  CreditCard, 
  ArrowUpRight, 
  Plus,
  MoreVertical,
  Download,
  Loader2
} from "lucide-react";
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

export default function FinancePage() {
  const { user, loading: authLoading } = useUser();
  const { db } = useFirestore();
  const router = useRouter();

  const userDocRef = React.useMemo(() => {
    if (!db || !user?.uid) return null;
    return doc(db, 'users', user.uid);
  }, [db, user?.uid]);

  const { data: profile, loading: profileLoading } = useDoc(userDocRef);

  const invoicesQuery = React.useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'invoices'), orderBy('invoiceNumber', 'desc'));
  }, [db]);

  const expensesQuery = React.useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'expenses'), orderBy('expenseDate', 'desc'));
  }, [db]);

  const { data: invoices, loading: invLoading } = useCollection(invoicesQuery);
  const { data: expenses, loading: expLoading } = useCollection(expensesQuery);

  React.useEffect(() => {
    if (!authLoading && !user) router.push('/login');
    if (profile && profile.role !== 'Admin') router.push('/dashboard');
  }, [user, authLoading, profile, router]);

  if (authLoading || profileLoading || invLoading || expLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!profile || profile.role !== 'Admin') return null;

  const totalRevenue = (invoices || []).reduce((acc, inv) => acc + (inv.amount || 0), 0);
  const totalReceived = (invoices || []).reduce((acc, inv) => acc + (inv.paidAmount || 0), 0);
  const totalPending = totalRevenue - totalReceived;
  const totalExpenses = (expenses || []).reduce((acc, exp) => acc + (exp.amount || 0), 0);

  return (
    <SidebarProvider>
      <CRMSidebar role={profile.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Finance</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
               <Download className="h-4 w-4" /> Export
            </Button>
            <Button size="sm" className="gap-2">
               <Plus className="h-4 w-4" /> Create Invoice
            </Button>
          </div>
        </header>
        <main className="p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
             <div className="p-4 rounded-xl border border-border/50 bg-card space-y-2">
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Total Invoiced</p>
                <div className="flex items-baseline gap-2">
                  <h2 className="text-2xl font-headline font-bold">₹{totalRevenue.toLocaleString()}</h2>
                  <span className="text-[10px] text-green-500 flex items-center"><ArrowUpRight className="h-3 w-3" /> 12%</span>
                </div>
             </div>
             <div className="p-4 rounded-xl border border-border/50 bg-card space-y-2">
                <p className="text-xs font-bold text-green-500 uppercase tracking-widest">Received</p>
                <h2 className="text-2xl font-headline font-bold text-green-500">₹{totalReceived.toLocaleString()}</h2>
             </div>
             <div className="p-4 rounded-xl border border-border/50 bg-card space-y-2">
                <p className="text-xs font-bold text-orange-500 uppercase tracking-widest">Pending</p>
                <h2 className="text-2xl font-headline font-bold text-orange-500">₹{totalPending.toLocaleString()}</h2>
             </div>
             <div className="p-4 rounded-xl border border-border/50 bg-card space-y-2">
                <p className="text-xs font-bold text-destructive uppercase tracking-widest">Expenses (MTD)</p>
                <h2 className="text-2xl font-headline font-bold text-destructive">₹{totalExpenses.toLocaleString()}</h2>
             </div>
          </div>

          <Tabs defaultValue="invoices" className="w-full">
            <TabsList className="bg-secondary/50 p-1">
              <TabsTrigger value="invoices" className="gap-2"><FileText className="h-4 w-4" /> Invoices</TabsTrigger>
              <TabsTrigger value="expenses" className="gap-2"><CreditCard className="h-4 w-4" /> Expenses</TabsTrigger>
              <TabsTrigger value="clients" className="gap-2"><IndianRupee className="h-4 w-4" /> Balances</TabsTrigger>
            </TabsList>

            <TabsContent value="invoices" className="mt-6">
              <div className="rounded-xl border border-border/50 bg-card overflow-hidden shadow-sm">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/20 border-border/50 hover:bg-secondary/20">
                      <TableHead>Invoice #</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Paid</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(invoices || []).map((inv) => (
                      <TableRow key={inv.invoiceId} className="border-border/50">
                        <TableCell className="font-mono font-bold">{inv.invoiceNumber}</TableCell>
                        <TableCell className="text-sm">{inv.invoiceDate}</TableCell>
                        <TableCell className="font-medium">₹{inv.amount?.toLocaleString()}</TableCell>
                        <TableCell className="text-green-500">₹{inv.paidAmount?.toLocaleString()}</TableCell>
                        <TableCell>
                          <Badge variant="outline" className={
                            inv.status === 'Paid' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                            inv.status === 'Partially Paid' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' : 
                            'bg-destructive/10 text-destructive border-destructive/20'
                          }>
                            {inv.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>

            <TabsContent value="expenses" className="mt-6">
              <div className="rounded-xl border border-border/50 bg-card overflow-hidden shadow-sm">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/20 border-border/50 hover:bg-secondary/20">
                      <TableHead>Date</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(expenses || []).map((exp) => (
                      <TableRow key={exp.expenseId} className="border-border/50">
                        <TableCell>{exp.expenseDate}</TableCell>
                        <TableCell><Badge variant="secondary">{exp.category}</Badge></TableCell>
                        <TableCell className="text-sm text-muted-foreground">{exp.description}</TableCell>
                        <TableCell className="font-bold text-destructive">₹{exp.amount?.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </TabsContent>
          </Tabs>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
