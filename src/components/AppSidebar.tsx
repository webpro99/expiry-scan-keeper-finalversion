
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
    <Sidebar className="border-r border-border/50 bg-sidebar transition-all duration-300 ease-in-out">
      <SidebarContent className="bg-gradient-to-b from-sidebar to-sidebar/80">
        <SidebarGroup>
          <SidebarGroupLabel className={`text-sidebar-foreground/70 font-semibold transition-opacity duration-200 ${language === 'ar' ? 'text-right' : 'text-left'} ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>
            {language === 'ar' ? 'القائمة الرئيسية' : 'Main Menu'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild>
                    <NavLink 
                      to={item.url}
                      className={({ isActive }) => 
                        `flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 group hover:shadow-md ${
                          isActive 
                            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg shadow-blue-500/25 transform scale-105' 
                            : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:translate-x-1'
                        } ${language === 'ar' ? 'flex-row-reverse' : ''}`
                      }
                    >
                      <item.icon className={`h-5 w-5 transition-all duration-300 group-hover:scale-110 ${isCollapsed ? 'mx-auto' : ''}`} />
                      {!isCollapsed && (
                        <span className={`font-medium transition-opacity duration-200 ${isCollapsed ? 'opacity-0' : 'opacity-100'}`}>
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
