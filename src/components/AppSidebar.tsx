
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
    <Sidebar className="border-r border-border/50">
      <SidebarContent className="p-0">
        <SidebarGroup className="p-4">
          <SidebarGroupLabel className={`text-sm font-semibold text-foreground/80 mb-4 px-2 ${language === 'ar' ? 'text-right' : 'text-left'} ${isCollapsed ? 'sr-only' : ''}`}>
            {language === 'ar' ? 'القائمة الرئيسية' : 'Main Menu'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild className="w-full">
                    <NavLink 
                      to={item.url}
                      className={({ isActive }) => 
                        `flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group text-sm font-medium min-h-[44px] ${
                          isActive 
                            ? 'bg-primary text-primary-foreground shadow-sm' 
                            : 'text-foreground/70 hover:bg-accent hover:text-accent-foreground'
                        } ${language === 'ar' ? 'flex-row-reverse text-right' : 'text-left'} ${isCollapsed ? 'justify-center px-2' : ''}`
                      }
                    >
                      <item.icon className={`h-5 w-5 flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${isCollapsed ? '' : language === 'ar' ? 'ml-2' : 'mr-2'}`} />
                      {!isCollapsed && (
                        <span className="transition-opacity duration-200 truncate">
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
