
import React, { useState, useEffect } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { useAuth } from "@/components/AuthProvider";
import ProtectedRoute from "@/components/ProtectedRoute";
import ProductList from "@/components/ProductList";
import AddProductDialog from "@/components/AddProductDialog";
import DashboardHeader from "@/components/DashboardHeader";
import { AppSidebar } from "@/components/AppSidebar";
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { differenceInDays, parseISO } from 'date-fns';
import { useUserPreferences } from '@/hooks/useUserPreferences';
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { Package } from "lucide-react";

// Import the new components
import WelcomeSection from "@/components/dashboard/WelcomeSection";
import SearchSection from "@/components/dashboard/SearchSection";
import StatsGrid from "@/components/dashboard/StatsGrid";
import QuickActions from "@/components/dashboard/QuickActions";

const Dashboard = () => {
  const { user } = useAuth();
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { preferences, loading: preferencesLoading, updateLanguage, updateTheme } = useUserPreferences();

  // Set document direction based on language
  useEffect(() => {
    const isRTL = preferences.language === 'ar';
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
    document.documentElement.classList.toggle('rtl', isRTL);
  }, [preferences.language]);

  // Query for products statistics
  const { data: products } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*');

      if (error) throw error;
      return data;
    },
  });

  const getProductStats = () => {
    if (!products) return { total: 0, expired: 0, expiringSoon: 0, good: 0 };

    const now = new Date();
    let expired = 0;
    let expiringSoon = 0;
    let good = 0;

    products.forEach(product => {
      if (product.expiry_date) {
        const daysUntilExpiry = differenceInDays(parseISO(product.expiry_date), now);
        
        if (daysUntilExpiry < 0) {
          expired++;
        } else if (daysUntilExpiry <= 7) {
          expiringSoon++;
        } else {
          good++;
        }
      }
    });

    return {
      total: products.length,
      expired,
      expiringSoon,
      good
    };
  };

  const stats = getProductStats();
  const isRTL = preferences.language === 'ar';

  const content = {
    ar: {
      welcome: "مرحباً بك",
      subtitle: "لوحة التحكم الرئيسية",
      quickInsights: "نظرة سريعة",
      totalProducts: "إجمالي المنتجات",
      expired: "منتهية الصلاحية",
      expiringSoon: "تنتهي قريباً",
      good: "صالحة",
      quickActions: "إجراءات سريعة",
      addProduct: "إضافة منتج",
      scanBarcode: "مسح باركود",
      viewReports: "عرض التقارير",
      viewAnalytics: "التحليلات",
      productOverview: "نظرة عامة على المنتجات",
      searchPlaceholder: "البحث في المنتجات...",
      recentProducts: "المنتجات الحديثة"
    },
    en: {
      welcome: "Welcome back",
      subtitle: "Main Dashboard",
      quickInsights: "Quick Insights",
      totalProducts: "Total Products",
      expired: "Expired",
      expiringSoon: "Expiring Soon",
      good: "Good",
      quickActions: "Quick Actions",
      addProduct: "Add Product",
      scanBarcode: "Scan Barcode",
      viewReports: "View Reports",
      viewAnalytics: "Analytics",
      productOverview: "Product Overview",
      searchPlaceholder: "Search products...",
      recentProducts: "Recent Products"
    }
  };

  const t = content[preferences.language as keyof typeof content] || content.ar;

  if (preferencesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950">
        <div className="flex flex-col items-center space-y-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-xl">
              <Package className="w-8 h-8 text-white" />
            </div>
            <div className="absolute inset-0 w-16 h-16 rounded-3xl bg-gradient-to-br from-blue-500 to-purple-600 animate-ping opacity-20"></div>
          </div>
          <div className="flex space-x-2">
            <div className="w-3 h-3 rounded-full bg-blue-500 animate-bounce"></div>
            <div className="w-3 h-3 rounded-full bg-purple-500 animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-3 h-3 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <SidebarProvider>
        <div className={`min-h-screen w-full bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-slate-900 dark:via-slate-800 dark:to-indigo-950 sidebar-container ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <AppSidebar language={preferences.language} />
          
          <SidebarInset>
            <DashboardHeader
              language={preferences.language}
              theme={preferences.theme}
              onLanguageChange={updateLanguage}
              onThemeChange={updateTheme}
            />

            <main className="p-8 space-y-8">
              {/* Welcome Section */}
              <WelcomeSection 
                user={user}
                isRTL={isRTL}
                content={{
                  welcome: t.welcome,
                  subtitle: t.subtitle
                }}
              />

              {/* Search Bar */}
              <SearchSection 
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                isRTL={isRTL}
                searchPlaceholder={t.searchPlaceholder}
              />

              {/* Stats Grid */}
              <StatsGrid 
                stats={stats}
                isRTL={isRTL}
                content={{
                  quickInsights: t.quickInsights,
                  totalProducts: t.totalProducts,
                  expired: t.expired,
                  expiringSoon: t.expiringSoon,
                  good: t.good
                }}
              />

              {/* Quick Actions */}
              <QuickActions 
                onAddProduct={() => setShowAddProduct(true)}
                isRTL={isRTL}
                content={{
                  quickActions: t.quickActions,
                  addProduct: t.addProduct,
                  scanBarcode: t.scanBarcode,
                  viewReports: t.viewReports,
                  viewAnalytics: t.viewAnalytics
                }}
              />

              {/* Products List */}
              <div>
                <h2 className={`text-2xl font-bold text-slate-800 dark:text-slate-200 mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t.recentProducts}
                </h2>
                <Card className="border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl">
                  <CardContent className="p-8">
                    <ProductList searchTerm={searchTerm} />
                  </CardContent>
                </Card>
              </div>
            </main>

            <AddProductDialog 
              open={showAddProduct} 
              onOpenChange={setShowAddProduct} 
            />
          </SidebarInset>
        </div>
      </SidebarProvider>
    </ProtectedRoute>
  );
};

export default Dashboard;
