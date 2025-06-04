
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
import { Package, Sparkles } from "lucide-react";

// Import the redesigned components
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
      welcome: "أهلاً وسهلاً",
      subtitle: "لوحة التحكم الذكية",
      quickInsights: "الإحصائيات السريعة",
      totalProducts: "إجمالي المنتجات",
      expired: "منتهية الصلاحية",
      expiringSoon: "تنتهي قريباً",
      good: "صالحة",
      quickActions: "الإجراءات السريعة",
      addProduct: "إضافة منتج",
      scanBarcode: "مسح باركود",
      viewReports: "عرض التقارير",
      viewAnalytics: "التحليلات",
      productOverview: "نظرة عامة على المنتجات",
      searchPlaceholder: "البحث في المنتجات والفئات...",
      recentProducts: "المنتجات الحديثة"
    },
    en: {
      welcome: "Welcome Back",
      subtitle: "Smart Dashboard",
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
      searchPlaceholder: "Search products and categories...",
      recentProducts: "Recent Products"
    }
  };

  const t = content[preferences.language as keyof typeof content] || content.ar;

  if (preferencesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-mesh">
        <div className="flex flex-col items-center space-y-8">
          <div className="relative">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-2xl">
              <Package className="w-10 h-10 text-white" />
            </div>
            <div className="absolute inset-0 w-20 h-20 rounded-3xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 animate-ping opacity-20"></div>
            <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-500 border-4 border-white animate-pulse"></div>
          </div>
          <div className="text-center space-y-4">
            <div className="flex justify-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 animate-bounce"></div>
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-500 to-red-500 animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
            <div className="space-y-2">
              <div className="w-32 h-4 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full shimmer"></div>
              <div className="w-24 h-3 bg-gradient-to-r from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-600 rounded-full shimmer"></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <SidebarProvider>
        <div className={`min-h-screen w-full gradient-mesh sidebar-container ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <AppSidebar language={preferences.language} />
          
          <SidebarInset className="relative">
            <DashboardHeader
              language={preferences.language}
              theme={preferences.theme}
              onLanguageChange={updateLanguage}
              onThemeChange={updateTheme}
            />

            {/* Main Content */}
            <main className="p-8 space-y-10 relative">
              {/* Decorative Elements */}
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-gradient-to-br from-blue-400/5 to-transparent rounded-full blur-3xl"></div>
              <div className="absolute top-1/3 right-1/4 w-48 h-48 bg-gradient-to-br from-purple-400/5 to-transparent rounded-full blur-2xl"></div>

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
              <div className="relative">
                <div className={`flex items-center justify-between mb-6 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={isRTL ? 'text-right' : 'text-left'}>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                      {t.recentProducts}
                    </h2>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">
                      {isRTL ? 'آخر المنتجات المضافة والمحدثة' : 'Latest added and updated products'}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                    <Sparkles className="w-6 h-6 text-white" />
                  </div>
                </div>
                
                <Card className="border-0 shadow-2xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-2xl rounded-3xl overflow-hidden">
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
