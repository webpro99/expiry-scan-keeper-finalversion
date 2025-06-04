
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
      className="bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border-r border-slate-200/60 dark:border-slate-700/60"
      side={isRTL ? "right" : "left"}
    >
      <SidebarContent className="p-0">
        {/* Header */}
        <div className="p-4 border-b border-slate-200/60 dark:border-slate-700/60">
          <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Package className="w-4 h-4 text-white" />
            </div>
            {!isCollapsed && (
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <h2 className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                  {isRTL ? 'إدارة المنتجات' : 'Product Manager'}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {isRTL ? 'نظام إدارة تواريخ الانتهاء' : 'Expiry Management'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <SidebarGroup className="px-3 py-4">
          <SidebarGroupLabel className={`text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 px-3 ${isRTL ? 'text-right' : 'text-left'} ${isCollapsed ? 'sr-only' : ''}`}>
            {isRTL ? 'القائمة الرئيسية' : 'Navigation'}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton asChild className="p-0">
                    <NavLink 
                      to={item.url}
                      className={({ isActive }) => 
                        `group flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 relative ${
                          isActive 
                            ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50 text-blue-700 dark:text-blue-300 shadow-sm border border-blue-200/50 dark:border-blue-800/50' 
                            : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-slate-100'
                        } ${isRTL ? 'flex-row-reverse text-right' : 'text-left'} ${isCollapsed ? 'justify-center px-2' : ''}`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <div className={`p-1.5 rounded-lg transition-all duration-200 ${
                            isActive 
                              ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400' 
                              : 'bg-slate-100 dark:bg-slate-700/50 text-slate-500 dark:text-slate-400 group-hover:bg-slate-200 dark:group-hover:bg-slate-600/50'
                          }`}>
                            <item.icon className="w-4 h-4" />
                          </div>
                          {!isCollapsed && (
                            <>
                              <span className="font-medium text-sm flex-1">
                                {isRTL ? item.title : item.titleEn}
                              </span>
                              {isActive && (
                                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                              )}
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
