
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Sparkles, TrendingUp, Award } from "lucide-react";

interface WelcomeSectionProps {
  user: any;
  isRTL: boolean;
  content: {
    welcome: string;
    subtitle: string;
  };
}

const WelcomeSection = ({ user, isRTL, content }: WelcomeSectionProps) => {
  const userName = user?.user_metadata?.name || user?.email?.split('@')[0] || 'User';
  
  return (
    <div className="relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-pink-500/5 rounded-3xl"></div>
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-400/10 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-gradient-to-br from-purple-400/10 to-transparent rounded-full blur-2xl"></div>
      
      <Card className="relative border-0 shadow-2xl bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl rounded-3xl overflow-hidden">
        <CardContent className="p-8">
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''} gap-8`}>
            <div className={`flex-1 space-y-4 ${isRTL ? 'text-right' : 'text-left'}`}>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                  <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                    {isRTL ? 'متصل الآن' : 'Online Now'}
                  </span>
                </div>
                <h1 className="text-5xl font-bold leading-tight">
                  <span className="gradient-text">{content.welcome}</span>
                  <br />
                  <span className="text-gray-800 dark:text-gray-200">{userName}</span>
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-400 max-w-lg">
                  {content.subtitle}
                </p>
              </div>
              
              {/* Quick Stats */}
              <div className={`flex gap-6 pt-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">98%</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {isRTL ? 'كفاءة النظام' : 'System Efficiency'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">24/7</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {isRTL ? 'المراقبة' : 'Monitoring'}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">∞</div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {isRTL ? 'الإمكانيات' : 'Possibilities'}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Hero Visual */}
            <div className="relative">
              <div className="relative group">
                {/* Main Avatar Container */}
                <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-1 shadow-2xl">
                  <div className="w-full h-full rounded-3xl bg-white dark:bg-gray-900 flex items-center justify-center">
                    <Sparkles className="w-16 h-16 text-transparent bg-gradient-to-br from-blue-500 to-purple-600 bg-clip-text" />
                  </div>
                </div>
                
                {/* Floating Icons */}
                <div className="absolute -top-4 -right-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400 to-emerald-500 flex items-center justify-center shadow-lg animate-bounce">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                
                <div className="absolute -bottom-4 -left-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg float">
                  <Award className="w-6 h-6 text-white" />
                </div>
                
                {/* Status Indicator */}
                <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 border-4 border-white dark:border-gray-900 animate-pulse"></div>
                
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WelcomeSection;
