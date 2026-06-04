"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Film,
  Clock,
  RotateCcw,
  PauseCircle,
  CreditCard,
  BarChart3,
  Archive,
  Search,
  Bell,
  Settings,
  LogOut,
  ShieldCheck
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator,
  useSidebar,
} from "@/components/ui/sidebar";
import { UserRole } from "@/lib/types";
import { useAuth } from "@/firebase";
import { signOut } from "firebase/auth";

interface NavItem {
  title: string;
  href: string;
  icon: React.ElementType;
  adminOnly?: boolean;
}

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Clients", href: "/clients", icon: Users, adminOnly: true },
  { title: "Team", href: "/team", icon: ShieldCheck, adminOnly: true },
  { title: "Projects", href: "/projects", icon: Film },
  { title: "Daily Reports", href: "/reports/daily", icon: Clock },
  { title: "Corrections", href: "/projects/corrections", icon: RotateCcw },
  { title: "Holds", href: "/projects/holds", icon: PauseCircle },
  { title: "Finance", href: "/finance", icon: CreditCard, adminOnly: true },
  { title: "Reports", href: "/reports/analytics", icon: BarChart3, adminOnly: true },
  { title: "Archive", href: "/archive", icon: Archive },
];

export function CRMSidebar({ role }: { role: UserRole }) {
  const pathname = usePathname();
  const { state } = useSidebar();
  const { auth } = useAuth();
  const router = useRouter();

  const filteredNavItems = navItems.filter(item => !item.adminOnly || role === 'Admin');

  const handleSignOut = async () => {
    if (!auth) return;
    await signOut(auth);
    router.push('/login');
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="py-4 px-4 flex items-center gap-3">
        <div className="bg-primary h-8 w-8 rounded-lg flex items-center justify-center shrink-0">
          <Film className="h-5 w-5 text-primary-foreground" />
        </div>
        {state !== "collapsed" && (
          <div className="flex flex-col">
            <span className="font-headline font-bold text-sm leading-tight uppercase tracking-tight">Deep Focus</span>
            <span className="text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">Production CRM</span>
          </div>
        )}
      </SidebarHeader>
      <SidebarContent className="px-2">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip="Quick Search">
              <button className="flex items-center gap-3 w-full">
                <Search className="h-4 w-4" />
                <span>Search Everything</span>
              </button>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        
        <SidebarSeparator className="my-2" />
        
        <SidebarMenu>
          {filteredNavItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.title}
              >
                <Link href={item.href} className="flex items-center gap-3">
                  <item.icon className="h-4 w-4" />
                  <span>{item.title}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter className="p-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Notifications">
              <div className="flex items-center gap-3">
                <Bell className="h-4 w-4" />
                <span>Notifications</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings">
              <div className="flex items-center gap-3">
                <Settings className="h-4 w-4" />
                <span>Settings</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton variant="outline" className="mt-2" onClick={handleSignOut}>
              <div className="flex items-center gap-3 text-destructive hover:text-destructive">
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}
