
import React from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Package, AlertTriangle, Clock, CheckCircle } from "lucide-react";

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
      gradient: "from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50",
      iconGradient: "from-blue-500 to-cyan-500",
      textColor: "text-blue-600 dark:text-blue-400",
      valueColor: "text-blue-700 dark:text-blue-300"
    },
    {
      title: content.expired,
      value: stats.expired,
      icon: AlertTriangle,
      gradient: "from-red-50 to-pink-50 dark:from-red-950/50 dark:to-pink-950/50",
      iconGradient: "from-red-500 to-pink-500",
      textColor: "text-red-600 dark:text-red-400",
      valueColor: "text-red-700 dark:text-red-300"
    },
    {
      title: content.expiringSoon,
      value: stats.expiringSoon,
      icon: Clock,
      gradient: "from-orange-50 to-yellow-50 dark:from-orange-950/50 dark:to-yellow-950/50",
      iconGradient: "from-orange-500 to-yellow-500",
      textColor: "text-orange-600 dark:text-orange-400",
      valueColor: "text-orange-700 dark:text-orange-300"
    },
    {
      title: content.good,
      value: stats.good,
      icon: CheckCircle,
      gradient: "from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50",
      iconGradient: "from-green-500 to-emerald-500",
      textColor: "text-green-600 dark:text-green-400",
      valueColor: "text-green-700 dark:text-green-300"
    }
  ];

  return (
    <div>
      <h2 className={`text-2xl font-bold text-slate-800 dark:text-slate-200 mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
        {content.quickInsights}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => (
          <Card key={stat.title} className={`group hover:scale-105 transition-all duration-500 border-0 shadow-xl bg-gradient-to-br ${stat.gradient} rounded-2xl overflow-hidden`}>
            <CardContent className="p-6">
              <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                <div className={isRTL ? 'text-right' : 'text-left'}>
                  <p className={`text-sm font-semibold ${stat.textColor} uppercase tracking-wide`}>
                    {stat.title}
                  </p>
                  <p className={`text-3xl font-bold ${stat.valueColor} mt-2`}>
                    {stat.value}
                  </p>
                </div>
                <div className={`p-4 rounded-2xl bg-gradient-to-br ${stat.iconGradient} shadow-lg group-hover:shadow-xl transition-shadow duration-300`}>
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default StatsGrid;
