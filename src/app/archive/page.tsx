import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { CRMSidebar } from "@/components/layout/crm-sidebar";
import { currentUser } from "@/lib/mock-data";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Archive, ExternalLink, HardDrive } from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function ArchivePage() {
  const user = currentUser;

  return (
    <SidebarProvider>
      <CRMSidebar role={user.role} />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between gap-2 px-6 border-b border-border/50 bg-background/50 backdrop-blur-sm sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <div className="h-4 w-px bg-border mx-2" />
            <h1 className="text-xl font-headline font-semibold">Project Archive</h1>
          </div>
          <div className="relative w-64">
             <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
             <Input placeholder="Search archives..." className="pl-9 h-9 bg-secondary/50 border-none" />
          </div>
        </header>
        <main className="p-6">
          <div className="p-12 text-center space-y-4 rounded-xl border-2 border-dashed border-border/50 bg-secondary/5">
             <div className="h-16 w-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto">
                <Archive className="h-8 w-8 text-muted-foreground" />
             </div>
             <div className="max-w-md mx-auto space-y-2">
               <h2 className="text-xl font-headline font-bold">No Archived Projects Found</h2>
               <p className="text-sm text-muted-foreground">Delivered projects will appear here for long-term storage tracking. You can search by Project ID, Disk Name or Client Name.</p>
             </div>
             <Button variant="outline">Learn about Archiving</Button>
          </div>

          <div className="mt-8 space-y-4">
             <h3 className="text-sm font-semibold uppercase text-muted-foreground tracking-widest">Example Archive View</h3>
             <div className="rounded-xl border border-border/50 bg-card overflow-hidden opacity-50 grayscale pointer-events-none">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-secondary/20">
                      <TableHead>Project ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Hard Disk</TableHead>
                      <TableHead>Final Export</TableHead>
                      <TableHead>Delivered On</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell className="font-mono text-xs font-bold">DFP-OLD-001</TableCell>
                      <TableCell>Bhaag Milkha Bhaag Intro</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <HardDrive className="h-3 w-3" /> HD_02
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline" className="gap-1"><ExternalLink className="h-2 w-2" /> G-Drive</Badge>
                      </TableCell>
                      <TableCell>2023-12-01</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon"><Search className="h-4 w-4" /></Button>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
             </div>
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
