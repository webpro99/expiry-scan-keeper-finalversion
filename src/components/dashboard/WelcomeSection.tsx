
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

interface WelcomeSectionProps {
  user: any;
  isRTL: boolean;
  content: {
    welcome: string;
    subtitle: string;
  };
}

const WelcomeSection = ({ user, isRTL, content }: WelcomeSectionProps) => {
  return (
    <div className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-indigo-600/20 dark:from-blue-400/10 dark:via-purple-400/10 dark:to-indigo-400/10 rounded-3xl blur-3xl"></div>
      <Card className="relative border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl">
        <CardContent className="p-8">
          <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
            <div className={`space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                {content.welcome}
              </h1>
              <p className="text-lg text-slate-600 dark:text-slate-400">
                {content.subtitle}
              </p>
              <p className="text-sm text-slate-500 dark:text-slate-500">
                {user?.user_metadata?.name || user?.email}
              </p>
            </div>
            <div className="relative">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-2xl">
                <Star className="w-10 h-10 text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 border-4 border-white dark:border-slate-900"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default WelcomeSection;
