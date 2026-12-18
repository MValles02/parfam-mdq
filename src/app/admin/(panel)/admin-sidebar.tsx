"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ExternalLink,
  Home,
  Package,
  ShoppingBag,
  Settings,
  Tag,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { siteDefaults } from "@/lib/site";
import * as copy from "@/lib/copy/es";

const { nav } = copy.admin;

export const NAV = [
  { href: "/admin", label: nav.home, icon: Home },
  { href: "/admin/pedidos", label: nav.orders, icon: ShoppingBag },
  { href: "/admin/productos", label: nav.products, icon: Package },
  { href: "/admin/marcas", label: nav.brands, icon: Tag },
  { href: "/admin/configuracion", label: nav.settings, icon: Settings },
] as const;

export function AdminSidebar({
  pendingCount,
  children,
}: {
  pendingCount: number;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="border-b border-sidebar-border p-5 group-data-[collapsible=icon]:p-2">
        <Link href="/admin" className="flex flex-col gap-1">
          <span className="text-lg leading-none font-extrabold tracking-tight group-data-[collapsible=icon]:hidden">
            {siteDefaults.name}
          </span>
          <span className="text-[9px] font-semibold tracking-[0.24em] text-sidebar-foreground/60 uppercase group-data-[collapsible=icon]:hidden">
            {copy.admin.panel}
          </span>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {NAV.map((item) => {
                // `/admin` matches exactly; the other entries include subroutes.
                const isActive =
                  item.href === "/admin"
                    ? pathname === "/admin"
                    : pathname.startsWith(item.href);

                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      tooltip={item.label}
                    >
                      <Link href={item.href}>
                        <item.icon />
                        <span>{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                    {item.href === "/admin/pedidos" && pendingCount > 0 ? (
                      <SidebarMenuBadge>{pendingCount}</SidebarMenuBadge>
                    ) : null}
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-3">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild tooltip={nav.viewStore}>
              <Link href="/">
                <ExternalLink />
                <span>{nav.viewStore}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        {children}
      </SidebarFooter>
    </Sidebar>
  );
}
