
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Package, AlertTriangle, Clock, CheckCircle, TrendingUp, Activity } from "lucide-react";

interface StatsGridProps {
  stats: {
    total: number;
    expired: number;
    expiringSoon: number;
    good: number;
  };
  isRTL: boolean;
  content: {
    quickInsights: string;
    totalProducts: string;
    expired: string;
    expiringSoon: string;
    good: string;
  };
}

const StatsGrid = ({ stats, isRTL, content }: StatsGridProps) => {
  const statCards = [
    {
      title: content.totalProducts,
      value: stats.total,
      icon: Package,
      trend: '+12%',
      trendIcon: TrendingUp,
      gradient: "from-blue-500 via-blue-600 to-cyan-500",
      bgGradient: "from-blue-50 via-blue-50/50 to-cyan-50/30 dark:from-blue-950/50 dark:via-blue-900/30 dark:to-cyan-950/20",
      iconBg: "bg-blue-500",
      description: isRTL ? 'المنتجات المسجلة' : 'Registered Items'
    },
    {
      title: content.expired,
      value: stats.expired,
      icon: AlertTriangle,
      trend: '-8%',
      trendIcon: Activity,
      gradient: "from-red-500 via-red-600 to-pink-500",
      bgGradient: "from-red-50 via-red-50/50 to-pink-50/30 dark:from-red-950/50 dark:via-red-900/30 dark:to-pink-950/20",
      iconBg: "bg-red-500",
      description: isRTL ? 'تحتاج مراجعة' : 'Need Review'
    },
    {
      title: content.expiringSoon,
      value: stats.expiringSoon,
      icon: Clock,
      trend: '+3%',
      trendIcon: TrendingUp,
      gradient: "from-amber-500 via-orange-500 to-yellow-500",
      bgGradient: "from-amber-50 via-orange-50/50 to-yellow-50/30 dark:from-amber-950/50 dark:via-orange-900/30 dark:to-yellow-950/20",
      iconBg: "bg-amber-500",
      description: isRTL ? 'مراقبة مطلوبة' : 'Monitor Required'
    },
    {
      title: content.good,
      value: stats.good,
      icon: CheckCircle,
      trend: '+15%',
      trendIcon: TrendingUp,
      gradient: "from-emerald-500 via-green-500 to-teal-500",
      bgGradient: "from-emerald-50 via-green-50/50 to-teal-50/30 dark:from-emerald-950/50 dark:via-green-900/30 dark:to-teal-950/20",
      iconBg: "bg-emerald-500",
      description: isRTL ? 'في حالة جيدة' : 'In Good Condition'
    }
  ];

  return (
    <div>
      <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            {content.quickInsights}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {isRTL ? 'نظرة شاملة على أداء النظام' : 'Comprehensive system performance overview'}
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
          <Activity className="w-6 h-6 text-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <Card 
            key={stat.title} 
            className={`metric-card group border-0 shadow-xl rounded-3xl overflow-hidden transition-all duration-500 hover:scale-105 hover:-translate-y-2 bg-gradient-to-br ${stat.bgGradient}`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <CardContent className="p-6 relative">
              {/* Background Pattern */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-2xl"></div>
              
              <div className={`flex items-start justify-between ${isRTL ? 'flex-row-reverse' : ''} mb-4`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className="text-sm font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wide mb-2">
                    {stat.title}
                  </p>
                  <div className="flex items-center gap-2">
                    <p className="text-4xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                    <div className={`flex items-center gap-1 px-2 py-1 rounded-xl ${
                      stat.trend.startsWith('+') 
                        ? 'bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400' 
                        : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                    }`}>
                      <stat.trendIcon className="w-3 h-3" />
                      <span className="text-xs font-medium">{stat.trend}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    {stat.description}
                  </p>
                </div>
                
                <div className="relative">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-110`}>
                    <stat.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full h-2 bg-gray-200/50 dark:bg-gray-700/50 rounded-full overflow-hidden">
                <div 
                  className={`h-full bg-gradient-to-r ${stat.gradient} rounded-full transition-all duration-1000 ease-out`}
                  style={{ 
                    width: `${Math.min((stat.value / Math.max(stats.total, 1)) * 100, 100)}%`,
                    animationDelay: `${index * 200}ms`
                  }}
                ></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StatsGrid;
