
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Clock, Globe, Sun, Moon } from "lucide-react";
import { Link } from "react-router-dom";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface LandingHeaderProps {
  language?: string;
  theme?: string;
  onLanguageChange?: (lang: string) => void;
  onThemeChange?: (theme: string) => void;
}

const LandingHeader: React.FC<LandingHeaderProps> = ({
  language = 'ar',
  theme = 'light',
  onLanguageChange,
  onThemeChange,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const content = {
    ar: {
      login: "تسجيل الدخول",
      signup: "إنشاء حساب",
      language: "اللغة",
      theme: "المظهر",
      lightTheme: "فاتح",
      darkTheme: "داكن"
    },
    en: {
      login: "Login",
      signup: "Sign Up",
      language: "Language",
      theme: "Theme",
      lightTheme: "Light",
      darkTheme: "Dark"
    }
  };

  const t = content[language as keyof typeof content];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out ${
        isScrolled 
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md shadow-lg border-b border-gray-200/50 dark:border-gray-700/50' 
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <div className={`p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl transition-transform duration-300 ${
              isScrolled ? 'scale-90' : 'scale-100'
            }`}>
              <Clock className="h-6 w-6 text-white" />
            </div>
            <div className={`transition-all duration-300 ${isScrolled ? 'opacity-100' : 'opacity-90'}`}>
              <h1 className={`font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent transition-all duration-300 ${
                isScrolled ? 'text-lg' : 'text-xl'
              }`}>
                إدارة تواريخ الانتهاء
              </h1>
            </div>
          </div>

          {/* Navigation Section */}
          <div className="flex items-center space-x-2">
            {/* Language Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`gap-2 h-9 px-3 transition-all duration-300 hover:bg-white/20 dark:hover:bg-gray-800/20 ${
                    isScrolled ? 'bg-gray-100/50 dark:bg-gray-800/50' : ''
                  }`}
                >
                  <Globe className="h-4 w-4" />
                  <span className="hidden sm:inline text-sm">
                    {language === 'ar' ? 'عربي' : 'EN'}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
                <DropdownMenuLabel>{t.language}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onLanguageChange?.('ar')}>
                  عربي
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onLanguageChange?.('en')}>
                  English
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className={`gap-2 h-9 px-3 transition-all duration-300 hover:bg-white/20 dark:hover:bg-gray-800/20 ${
                    isScrolled ? 'bg-gray-100/50 dark:bg-gray-800/50' : ''
                  }`}
                >
                  {theme === 'light' ? (
                    <Sun className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline text-sm">
                    {theme === 'light' ? t.lightTheme : t.darkTheme}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm">
                <DropdownMenuLabel>{t.theme}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => onThemeChange?.('light')}>
                  <Sun className="h-4 w-4 mr-2" />
                  {t.lightTheme}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onThemeChange?.('dark')}>
                  <Moon className="h-4 w-4 mr-2" />
                  {t.darkTheme}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Auth Buttons */}
            <div className="flex items-center space-x-2 ml-4">
              <Button 
                asChild 
                variant="ghost" 
                size="sm"
                className={`transition-all duration-300 hover:bg-white/20 dark:hover:bg-gray-800/20 ${
                  isScrolled ? 'bg-gray-100/50 dark:bg-gray-800/50' : ''
                }`}
              >
                <Link to="/auth">{t.login}</Link>
              </Button>
              <Button 
                asChild 
                size="sm"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <Link to="/auth">{t.signup}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default LandingHeader;
