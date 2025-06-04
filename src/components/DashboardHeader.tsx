
import React from 'react';
import { Button } from "@/components/ui/button";
import { 
  LogOut, 
  Globe, 
  Sun, 
  Moon,
  User,
  Bell,
  Search,
  Sparkles
} from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import { useNavigate } from "react-router-dom";
import { SidebarTrigger } from "@/components/ui/sidebar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";

interface DashboardHeaderProps {
  language: string;
  theme: string;
  onLanguageChange: (lang: string) => void;
  onThemeChange: (theme: string) => void;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  language,
  theme,
  onLanguageChange,
  onThemeChange,
}) => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const isRTL = language === 'ar';

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const content = {
    ar: {
      title: "إدارة تواريخ الانتهاء",
      welcome: "مرحباً",
      signOut: "تسجيل الخروج",
      profile: "الملف الشخصي",
      settings: "الإعدادات",
      notifications: "الإشعارات",
      language: "اللغة",
      theme: "المظهر",
      lightTheme: "فاتح",
      darkTheme: "داكن",
      search: "البحث السريع..."
    },
    en: {
      title: "Expiry Date Management",
      welcome: "Welcome",
      signOut: "Sign Out",
      profile: "Profile",
      settings: "Settings", 
      notifications: "Notifications",
      language: "Language",
      theme: "Theme",
      lightTheme: "Light",
      darkTheme: "Dark",
      search: "Quick search..."
    }
  };

  const t = content[language as keyof typeof content];

  return (
    <header className="glass-modern border-b border-white/20 dark:border-gray-700/30 sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
          <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-6 flex-row-reverse' : 'space-x-6'}`}>
            <SidebarTrigger className="lg:hidden p-2 hover:bg-accent/50 rounded-xl transition-colors" />
            
            <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-4 flex-row-reverse' : 'space-x-4'}`}>
              <div className="p-3 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-2xl shadow-lg">
                <Sparkles className="h-6 w-6 text-white" />
              </div>
              <div className={isRTL ? 'text-right' : 'text-left'}>
                <h1 className="text-xl font-bold text-gradient">
                  {t.title}
                </h1>
                <p className="text-sm text-muted-foreground">
                  {t.welcome}، {user?.user_metadata?.name || user?.email}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-md mx-8 hidden md:block">
            <div className="relative">
              <Search className={`absolute top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4 ${isRTL ? 'right-4' : 'left-4'}`} />
              <Input
                placeholder={t.search}
                className={`search-modern ${isRTL ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} py-3 rounded-2xl border-0 focus:ring-2 focus:ring-purple-500/20`}
              />
            </div>
          </div>

          <div className={`flex items-center ${isRTL ? 'space-x-reverse space-x-3 flex-row-reverse' : 'space-x-3'}`}>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 h-10 px-4 rounded-xl hover:bg-accent/50">
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline text-sm font-medium">
                    {language === 'ar' ? 'عربي' : 'EN'}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="card-modern rounded-2xl p-2 border-0 shadow-xl">
                <DropdownMenuLabel className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {t.language}
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem 
                  onClick={() => onLanguageChange('ar')}
                  className="rounded-xl px-3 py-2 cursor-pointer transition-colors hover:bg-accent/50"
                >
                  عربي
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => onLanguageChange('en')}
                  className="rounded-xl px-3 py-2 cursor-pointer transition-colors hover:bg-accent/50"
                >
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2 h-10 px-4 rounded-xl hover:bg-accent/50">
                  {theme === 'light' ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline text-sm font-medium">
                    {theme === 'light' ? t.lightTheme : t.darkTheme}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="card-modern rounded-2xl p-2 border-0 shadow-xl">
                <DropdownMenuLabel className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  {t.theme}
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem 
                  onClick={() => onThemeChange('light')}
                  className="rounded-xl px-3 py-2 cursor-pointer transition-colors hover:bg-accent/50"
                >
                  <Sun className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {t.lightTheme}
                </DropdownMenuItem>
                <DropdownMenuItem 
                  onClick={() => onThemeChange('dark')}
                  className="rounded-xl px-3 py-2 cursor-pointer transition-colors hover:bg-accent/50"
                >
                  <Moon className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  {t.darkTheme}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" size="sm" className="relative h-10 w-10 p-0 rounded-xl hover:bg-accent/50">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-gradient-to-br from-red-500 to-pink-500 rounded-full border-2 border-background"></span>
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-2xl p-0 hover:bg-accent/50">
                  <Avatar className="h-10 w-10 border-2 border-white/20 dark:border-gray-700/30">
                    <AvatarImage src={user?.user_metadata?.avatar_url} />
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-indigo-500 text-white text-sm font-medium">
                      {user?.user_metadata?.name?.[0] || user?.email?.[0] || 'U'}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-64 card-modern rounded-2xl p-2 border-0 shadow-xl" align="end">
                <DropdownMenuLabel className="font-normal p-3">
                  <div className={`flex flex-col space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <p className="text-sm font-semibold leading-none">
                      {user?.user_metadata?.name || 'User'}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer transition-colors hover:bg-accent/50">
                  <User className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  <span>{t.profile}</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="rounded-xl px-3 py-2 cursor-pointer transition-colors hover:bg-accent/50">
                  <Bell className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  <span>{t.notifications}</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem 
                  onClick={handleSignOut} 
                  className="rounded-xl px-3 py-2 cursor-pointer transition-colors hover:bg-red-500/10 text-red-600 dark:text-red-400"
                >
                  <LogOut className={`h-4 w-4 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                  <span>{t.signOut}</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardHeader;
