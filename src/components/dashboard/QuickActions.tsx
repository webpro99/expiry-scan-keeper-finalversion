
import React from 'react';
import { Button } from "@/components/ui/button";
import { Plus, Camera, TrendingUp, BarChart3 } from "lucide-react";

interface QuickActionsProps {
  onAddProduct: () => void;
  isRTL: boolean;
  content: {
    quickActions: string;
    addProduct: string;
    scanBarcode: string;
    viewReports: string;
    viewAnalytics: string;
  };
}

const QuickActions = ({ onAddProduct, isRTL, content }: QuickActionsProps) => {
  const actions = [
    {
      title: content.addProduct,
      icon: Plus,
      gradient: "from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600",
      onClick: onAddProduct
    },
    {
      title: content.scanBarcode,
      icon: Camera,
      gradient: "from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600",
      onClick: () => {}
    },
    {
      title: content.viewReports,
      icon: TrendingUp,
      gradient: "from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600",
      onClick: () => {}
    },
    {
      title: content.viewAnalytics,
      icon: BarChart3,
      gradient: "from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600",
      onClick: () => {}
    }
  ];

  return (
    <div>
      <h2 className={`text-2xl font-bold text-slate-800 dark:text-slate-200 mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
        {content.quickActions}
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {actions.map((action) => (
          <Button 
            key={action.title}
            onClick={action.onClick}
            className={`h-32 rounded-2xl bg-gradient-to-br ${action.gradient} shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0`}
          >
            <div className="flex flex-col items-center gap-3">
              <div className="p-3 rounded-2xl bg-white/20">
                <action.icon className="h-8 w-8" />
              </div>
              <span className="font-semibold text-lg">{action.title}</span>
            </div>
          </Button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
