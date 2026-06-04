
'use client';

import * as React from 'react';
import { useRouter } from 'next/navigation';
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Plus, MoreHorizontal, Mail, Phone, Shield, User as UserIcon, Loader2 } from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useUser, useDoc, useFirestore, useCollection } from '@/firebase';
import { doc, collection, setDoc, query, orderBy } from 'firebase/firestore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

export default function TeamPage() {
  const { user, loading: authLoading } = useUser();
  const { db } = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const userDocRef = React.useMemo(() => {
    if (!db || !user?.uid) return null;
    return doc(db, 'users', user.uid);
  }, [db, user?.uid]);

  const { data: profile, loading: profileLoading } = useDoc(userDocRef);

  const usersQuery = React.useMemo(() => {
    if (!db) return null;
    return query(collection(db, 'users'), orderBy('createdDate', 'desc'));
  }, [db]);

  const { data: teamMembers, loading: teamLoading } = useCollection(usersQuery);

  const [isAddUserOpen, setIsAddUserOpen] = React.useState(false);
  const [newUserName, setNewUserName] = React.useState('');
  const [newUserEmail, setNewUserEmail] = React.useState('');
  const [newUserRole, setNewUserRole] = React.useState<'Admin' | 'Editor'>('Editor');
  const [submitting, setSubmitting] = React.useState(false);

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

  if (profile?.role !== 'Admin') {
    router.push('/dashboard');
    return null;
  }

  const handleAddUser = async () => {
    if (!db || !newUserName || !newUserEmail) return;
    setSubmitting(true);
    try {
      // In a real app, you might use a cloud function to create the Auth account.
      // Here, we just provision the user profile in Firestore.
      // When the user signs up with this email, the app can link their profile.
      const userId = newUserEmail.replace(/[.@]/g, '_'); // Mock ID generation
      await setDoc(doc(db, 'users', userId), {
        userId,
        name: newUserName,
        email: newUserEmail,
        role: newUserRole,
        status: 'Active',
        createdDate: new Date().toISOString(),
      });
      setIsAddUserOpen(false);
      setNewUserName('');
      setNewUserEmail('');
      toast({ title: 'User Added', description: `${newUserName} has been invited.` });
    } catch (error: any) {
      toast({ variant: 'destructive', title: 'Error', description: error.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SidebarProvider>
      <CRMSidebar role={profile.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Team Management</h1>
          </div>
          <div className="flex items-center gap-3">
             <div className="relative hidden md:block w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search team..." className="pl-9 h-9 bg-secondary/50 border-none" />
             </div>
             <Dialog open={isAddUserOpen} onOpenChange={setIsAddUserOpen}>
               <DialogTrigger asChild>
                 <Button size="sm" className="gap-2">
                   <Plus className="h-4 w-4" /> Add Member
                 </Button>
               </DialogTrigger>
               <DialogContent>
                 <DialogHeader>
                   <DialogTitle>Add Team Member</DialogTitle>
                 </DialogHeader>
                 <div className="space-y-4 py-4">
                   <div className="space-y-2">
                     <Label>Full Name</Label>
                     <Input value={newUserName} onChange={e => setNewUserName(e.target.value)} placeholder="Rohan Singh" />
                   </div>
                   <div className="space-y-2">
                     <Label>Email</Label>
                     <Input value={newUserEmail} onChange={e => setNewUserEmail(e.target.value)} type="email" placeholder="rohan@agency.com" />
                   </div>
                   <div className="space-y-2">
                     <Label>Role</Label>
                     <Select value={newUserRole} onValueChange={(v: any) => setNewUserRole(v)}>
                       <SelectTrigger>
                         <SelectValue />
                       </SelectTrigger>
                       <SelectContent>
                         <SelectItem value="Editor">Editor</SelectItem>
                         <SelectItem value="Admin">Admin</SelectItem>
                       </SelectContent>
                     </Select>
                   </div>
                 </div>
                 <DialogFooter>
                   <Button variant="outline" onClick={() => setIsAddUserOpen(false)}>Cancel</Button>
                   <Button onClick={handleAddUser} disabled={submitting}>
                     {submitting && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                     Add User
                   </Button>
                 </DialogFooter>
               </DialogContent>
             </Dialog>
          </div>
        </header>
        <main className="p-6">
          <div className="rounded-xl border border-border/50 bg-card overflow-hidden">
            {teamLoading ? (
              <div className="p-12 text-center">
                <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
              </div>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow className="bg-secondary/20 hover:bg-secondary/20 border-border/50">
                    <TableHead className="w-[250px]">Name</TableHead>
                    <TableHead>Role</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Joined On</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {(teamMembers || []).map((member) => (
                    <TableRow key={member.userId} className="border-border/50">
                      <TableCell>
                        <div className="flex items-center gap-3">
                          <Avatar className="h-8 w-8 border border-border">
                            <AvatarFallback className="text-[10px] font-bold">
                              {member.name?.[0] || 'U'}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex flex-col">
                            <span className="font-semibold text-sm">{member.name}</span>
                            <span className="text-[10px] text-muted-foreground font-mono uppercase">{member.email}</span>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className={
                          member.role === 'Admin' 
                            ? 'bg-purple-500/10 text-purple-500 border-purple-500/20' 
                            : 'bg-primary/10 text-primary border-primary/20'
                        }>
                          {member.role === 'Admin' ? <Shield className="h-3 w-3 mr-1" /> : <UserIcon className="h-3 w-3 mr-1" />}
                          {member.role}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-1.5">
                          <div className={`h-1.5 w-1.5 rounded-full ${member.status === 'Active' ? 'bg-green-500' : 'bg-muted'}`} />
                          <span className="text-xs">{member.status}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm">{new Date(member.createdDate).toLocaleDateString()}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
