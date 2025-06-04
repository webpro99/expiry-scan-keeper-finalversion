
import React from 'react';
import { Button } from "@/components/ui/button";
import { Plus, Camera, TrendingUp, BarChart3, Zap, ArrowRight, ArrowLeft } from "lucide-react";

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
      description: isRTL ? 'إضافة منتج جديد إلى النظام' : 'Add new product to system',
      icon: Plus,
      gradient: "from-emerald-500 via-green-500 to-teal-500",
      hoverGradient: "hover:from-emerald-600 hover:via-green-600 hover:to-teal-600",
      bgGradient: "from-emerald-50 to-teal-50 dark:from-emerald-950/30 dark:to-teal-950/30",
      onClick: onAddProduct,
      featured: true
    },
    {
      title: content.scanBarcode,
      description: isRTL ? 'مسح باركود المنتجات' : 'Scan product barcodes',
      icon: Camera,
      gradient: "from-purple-500 via-violet-500 to-indigo-500",
      hoverGradient: "hover:from-purple-600 hover:via-violet-600 hover:to-indigo-600",
      bgGradient: "from-purple-50 to-indigo-50 dark:from-purple-950/30 dark:to-indigo-950/30",
      onClick: () => {},
      featured: false
    },
    {
      title: content.viewReports,
      description: isRTL ? 'عرض التقارير التفصيلية' : 'View detailed reports',
      icon: TrendingUp,
      gradient: "from-blue-500 via-cyan-500 to-sky-500",
      hoverGradient: "hover:from-blue-600 hover:via-cyan-600 hover:to-sky-600",
      bgGradient: "from-blue-50 to-sky-50 dark:from-blue-950/30 dark:to-sky-950/30",
      onClick: () => {},
      featured: false
    },
    {
      title: content.viewAnalytics,
      description: isRTL ? 'تحليل البيانات والإحصائيات' : 'Analytics and insights',
      icon: BarChart3,
      gradient: "from-amber-500 via-orange-500 to-red-500",
      hoverGradient: "hover:from-amber-600 hover:via-orange-600 hover:to-red-600",
      bgGradient: "from-amber-50 to-red-50 dark:from-amber-950/30 dark:to-red-950/30",
      onClick: () => {},
      featured: false
    }
  ];

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div>
      <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
        <div className={isRTL ? 'text-right' : 'text-left'}>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            {content.quickActions}
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            {isRTL ? 'الإجراءات الأكثر استخداماً' : 'Most frequently used actions'}
          </p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
          <Zap className="w-6 h-6 text-white" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {actions.map((action, index) => (
          <div
            key={action.title}
            className={`group relative overflow-hidden rounded-3xl bg-gradient-to-br ${action.bgGradient} border border-white/20 dark:border-gray-700/20 shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 hover:-translate-y-2`}
            style={{ animationDelay: `${index * 100}ms` }}
          >
            {/* Background Effects */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-black/5 dark:from-white/5 dark:to-black/10"></div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-white/20 to-transparent rounded-full blur-2xl"></div>
            
            <Button 
              onClick={action.onClick}
              className={`w-full h-full p-6 bg-transparent hover:bg-transparent border-0 shadow-none rounded-3xl group ${action.featured ? 'min-h-[200px]' : 'min-h-[180px]'}`}
            >
              <div className={`flex flex-col items-center justify-center gap-4 text-center h-full ${isRTL ? 'text-right' : 'text-left'}`}>
                {/* Icon Container */}
                <div className="relative">
                  <div className={`${action.featured ? 'w-20 h-20' : 'w-16 h-16'} rounded-3xl bg-gradient-to-br ${action.gradient} ${action.hoverGradient} shadow-lg group-hover:shadow-2xl transition-all duration-300 flex items-center justify-center group-hover:scale-110`}>
                    <action.icon className={`${action.featured ? 'w-10 h-10' : 'w-8 h-8'} text-white`} />
                  </div>
                  {action.featured && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 border-2 border-white dark:border-gray-900 animate-pulse"></div>
                  )}
                </div>
                
                {/* Content */}
                <div className="space-y-2">
                  <h3 className={`${action.featured ? 'text-xl' : 'text-lg'} font-bold text-gray-900 dark:text-white group-hover:text-gray-800 dark:group-hover:text-gray-100 transition-colors`}>
                    {action.title}
                  </h3>
                  <p className={`text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-colors max-w-xs ${action.featured ? 'block' : 'hidden md:block'}`}>
                    {action.description}
                  </p>
                </div>

                {/* Arrow Indicator */}
                <div className={`flex items-center gap-2 text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300 transition-all duration-300 group-hover:translate-x-1 ${isRTL ? 'flex-row-reverse group-hover:-translate-x-1' : ''}`}>
                  <span className="text-sm font-medium">
                    {isRTL ? 'ابدأ' : 'Start'}
                  </span>
                  <ArrowIcon className="w-4 h-4" />
                </div>
              </div>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;
