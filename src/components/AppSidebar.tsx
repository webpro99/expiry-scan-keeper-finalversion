
import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  Home, 
  Package, 
  Settings, 
  Calendar,
  BarChart3,
  Camera,
  Zap,
  Activity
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
    titleEn: "Overview", 
    url: "/dashboard",
    icon: Home,
    gradient: "from-emerald-500 to-teal-500",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/50"
  },
  {
    title: "المنتجات",
    titleEn: "Products",
    url: "/products", 
    icon: Package,
    gradient: "from-blue-500 to-cyan-500",
    iconBg: "bg-blue-100 dark:bg-blue-900/50"
  },
  {
    title: "المسح الضوئي",
    titleEn: "Scanner",
    url: "/scanner",
    icon: Camera,
    gradient: "from-purple-500 to-pink-500",
    iconBg: "bg-purple-100 dark:bg-purple-900/50"
  },
  {
    title: "التقارير", 
    titleEn: "Analytics",
    url: "/reports",
    icon: BarChart3,
    gradient: "from-amber-500 to-orange-500",
    iconBg: "bg-amber-100 dark:bg-amber-900/50"
  },
  {
    title: "التقويم",
    titleEn: "Calendar", 
    url: "/calendar",
    icon: Calendar,
    gradient: "from-rose-500 to-pink-500",
    iconBg: "bg-rose-100 dark:bg-rose-900/50"
  },
  {
    title: "الإعدادات",
    titleEn: "Settings",
    url: "/settings",
    icon: Settings,
    gradient: "from-slate-500 to-gray-500",
    iconBg: "bg-slate-100 dark:bg-slate-900/50"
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
      className="border-r-0 bg-gradient-to-b from-slate-50/50 via-white to-slate-50/50 dark:from-slate-900/50 dark:via-slate-900 dark:to-slate-800/50"
      side={isRTL ? "right" : "left"}
    >
      <SidebarContent className="relative overflow-hidden">
        {/* Animated background pattern */}
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/10 to-pink-500/20"></div>
          <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-blue-400/30 to-transparent rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-br from-purple-400/30 to-transparent rounded-full blur-2xl animate-pulse delay-1000"></div>
        </div>

        {/* Header */}
        <div className="relative p-6 border-b border-gray-200/30 dark:border-gray-700/30">
          <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition-opacity"></div>
              <div className="relative w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg">
                <Activity className="w-6 h-6 text-white" />
              </div>
            </div>
            {!isCollapsed && (
              <div className={`flex-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                <h2 className="text-lg font-bold bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 bg-clip-text text-transparent">
                  {isRTL ? 'نظام إدارة المنتجات' : 'Product Manager'}
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  {isRTL ? 'إدارة تواريخ الانتهاء' : 'Expiry Management'}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Menu */}
        <div className="relative flex-1 p-4">
          <SidebarGroup>
            {!isCollapsed && (
              <SidebarGroupLabel className={`text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wider mb-4 px-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                {isRTL ? 'القائمة الرئيسية' : 'Main Menu'}
              </SidebarGroupLabel>
            )}
            <SidebarGroupContent>
              <SidebarMenu className="space-y-2">
                {menuItems.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild className="p-0 h-auto">
                      <NavLink 
                        to={item.url}
                        className={({ isActive }) => 
                          `sidebar-item group flex items-center gap-4 p-4 transition-all duration-300 ${
                            isActive 
                              ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border border-blue-200/50 dark:border-blue-800/30 shadow-lg shadow-blue-500/10 dark:shadow-blue-500/5' 
                              : 'hover:bg-gradient-to-r hover:from-gray-50 hover:to-gray-100/50 dark:hover:from-gray-800/50 dark:hover:to-gray-700/30'
                          } ${isRTL ? 'flex-row-reverse text-right' : 'text-left'} ${isCollapsed ? 'justify-center p-3' : ''}`
                        }
                      >
                        {({ isActive }) => (
                          <>
                            <div className={`relative flex-shrink-0 ${isCollapsed ? '' : 'w-10 h-10'}`}>
                              <div className={`${isCollapsed ? 'w-8 h-8' : 'w-10 h-10'} rounded-xl flex items-center justify-center transition-all duration-300 ${
                                isActive 
                                  ? `bg-gradient-to-br ${item.gradient} shadow-lg` 
                                  : `${item.iconBg} group-hover:scale-110`
                              }`}>
                                <item.icon className={`${isCollapsed ? 'w-4 h-4' : 'w-5 h-5'} ${
                                  isActive 
                                    ? 'text-white' 
                                    : 'text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300'
                                } transition-colors`} />
                              </div>
                              {isActive && !isCollapsed && (
                                <div className="absolute -top-1 -right-1 w-3 h-3 bg-gradient-to-br from-emerald-400 to-emerald-500 rounded-full border-2 border-white dark:border-gray-900 animate-pulse"></div>
                              )}
                            </div>
                            {!isCollapsed && (
                              <div className="flex-1 min-w-0">
                                <span className={`font-medium text-sm transition-colors ${
                                  isActive 
                                    ? 'text-gray-900 dark:text-white' 
                                    : 'text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white'
                                }`}>
                                  {isRTL ? item.title : item.titleEn}
                                </span>
                              </div>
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
        </div>

        {/* Footer */}
        {!isCollapsed && (
          <div className="relative p-4 border-t border-gray-200/30 dark:border-gray-700/30">
            <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/30 dark:to-purple-950/30 border border-blue-200/30 dark:border-blue-800/30">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-gray-900 dark:text-white">
                    {isRTL ? 'نظام محدث' : 'System Updated'}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {isRTL ? 'الإصدار 2.1.0' : 'Version 2.1.0'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </SidebarContent>
    </Sidebar>
  );
}
