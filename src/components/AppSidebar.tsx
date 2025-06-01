
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Package, 
  Settings, 
  Calendar,
  BarChart3,
  Camera
} from 'lucide-react';
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar";

const menuItems = [
  {
    title: "الرئيسية",
    titleEn: "Dashboard", 
    url: "/dashboard",
    icon: Home,
  },
  {
    title: "المنتجات",
    titleEn: "Products",
    url: "/products", 
    icon: Package,
  },
  {
    title: "المسح الضوئي",
    titleEn: "Scanner",
    url: "/scanner",
    icon: Camera,
  },
  {
    title: "التقارير", 
    titleEn: "Reports",
    url: "/reports",
    icon: BarChart3,
  },
  {
    title: "التقويم",
    titleEn: "Calendar", 
    url: "/calendar",
    icon: Calendar,
  },
  {
    title: "الإعدادات",
    titleEn: "Settings",
    url: "/settings",
    icon: Settings,
  },
];

interface AppSidebarProps {
  language?: string;
}

export function AppSidebar({ language = 'ar' }: AppSidebarProps) {
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';

  return (
    <Sidebar className="border-r border-border/50 bg-sidebar">
      <SidebarContent className="bg-gradient-to-b from-sidebar to-sidebar/80">
        <SidebarGroup>
          <SidebarGroupLabel className={`text-sidebar-foreground/70 font-semibold ${language === 'ar' ? 'text-right' : 'text-left'}`}>
            {language === 'ar' ? 'القائمة الرئيسية' : 'Main Menu'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url}
                      className={({ isActive }) => 
                        `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group ${
                          isActive 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25' 
                            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-md'
                        } ${language === 'ar' ? 'flex-row-reverse' : ''}`
                      }
                    >
                      <item.icon className="h-5 w-5 transition-transform group-hover:scale-110" />
                      {!isCollapsed && (
                        <span className="font-medium">
                          {language === 'ar' ? item.title : item.titleEn}
                        </span>
                      )}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
