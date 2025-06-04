
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Package, 
  Settings, 
  Calendar,
  BarChart3,
  Camera,
  ChevronRight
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
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "المنتجات",
    titleEn: "Products",
    url: "/products", 
    icon: Package,
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "المسح الضوئي",
    titleEn: "Scanner",
    url: "/scanner",
    icon: Camera,
    color: "from-purple-500 to-violet-500"
  },
  {
    title: "التقارير", 
    titleEn: "Reports",
    url: "/reports",
    icon: BarChart3,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "التقويم",
    titleEn: "Calendar", 
    url: "/calendar",
    icon: Calendar,
    color: "from-pink-500 to-rose-500"
  },
  {
    title: "الإعدادات",
    titleEn: "Settings",
    url: "/settings",
    icon: Settings,
    color: "from-gray-500 to-slate-500"
  },
];

interface AppSidebarProps {
  language?: string;
}

export function AppSidebar({ language = 'ar' }: AppSidebarProps) {
  const { state } = useSidebar();
  const isCollapsed = state === 'collapsed';
  const isRTL = language === 'ar';

  return (
    <Sidebar 
      className="sidebar-modern sidebar-content"
      side={isRTL ? "right" : "left"}
    >
      <SidebarContent className="p-0">
        <div className="p-6 border-b border-white/10 dark:border-gray-700/30">
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center">
              <Package className="w-5 h-5 text-white" />
            </div>
            {!isCollapsed && (
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <h2 className="font-bold text-lg text-gradient">
                  {isRTL ? 'إدارة المنتجات' : 'Product Manager'}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {isRTL ? 'نظام إدارة تواريخ الانتهاء' : 'Expiry Management System'}
                </p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup className="px-4 py-6">
          <SidebarGroupLabel className={`text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4 ${isRTL ? 'text-right' : 'text-left'} ${isCollapsed ? 'sr-only' : ''}`}>
            {isRTL ? 'القائمة الرئيسية' : 'Main Navigation'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild className="p-0">
                    <NavLink 
                      to={item.url}
                      className={({ isActive }) => 
                        `group flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 relative overflow-hidden ${
                          isActive 
                            ? `bg-gradient-to-r ${item.color} text-white shadow-lg shadow-purple-500/25` 
                            : 'text-foreground/70 hover:bg-accent/50 hover:text-accent-foreground'
                        } ${isRTL ? 'flex-row-reverse text-right' : 'text-left'} ${isCollapsed ? 'justify-center px-3' : ''}`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className={`p-2 rounded-xl transition-all duration-300 ${
                            isActive 
                              ? 'bg-white/20' 
                              : 'bg-muted/50 group-hover:bg-accent'
                          }`}>
                            <item.icon className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                          </div>
                          {!isCollapsed && (
                            <>
                              <span className="font-medium transition-all duration-300 flex-1">
                                {isRTL ? item.title : item.titleEn}
                              </span>
                              <ChevronRight className={`w-4 h-4 transition-all duration-300 ${
                                isActive ? 'opacity-100 translate-x-0' : 'opacity-0 group-hover:opacity-100'
                              } ${isRTL ? 'rotate-180 -translate-x-2 group-hover:translate-x-0' : '-translate-x-2 group-hover:translate-x-0'}`} />
                            </>
                          )}
                        </>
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
