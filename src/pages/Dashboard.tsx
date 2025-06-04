
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Plus, Calendar, Search, AlertTriangle, CheckCircle, TrendingUp, Package, Zap, BarChart3, Camera, Star } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";
import ProtectedRoute from "@/components/ProtectedRoute";
import ProductList from "@/components/ProductList";
import AddProductDialog from "@/components/AddProductDialog";
import DashboardHeader from "@/components/DashboardHeader";
import { AppSidebar } from "@/components/AppSidebar";
import { Input } from "@/components/ui/input";
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { differenceInDays, parseISO } from 'date-fns';
import { useUserPreferences } from '@/hooks/useUserPreferences';
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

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
              <div className="relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-indigo-600/20 dark:from-blue-400/10 dark:via-purple-400/10 dark:to-indigo-400/10 rounded-3xl blur-3xl"></div>
                <Card className="relative border-0 shadow-xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl rounded-3xl">
                  <CardContent className="p-8">
                    <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <div className={`space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent">
                          {t.welcome}
                        </h1>
                        <p className="text-lg text-slate-600 dark:text-slate-400">
                          {t.subtitle}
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

              {/* Search Bar */}
              <Card className="border-0 shadow-lg bg-white/60 dark:bg-slate-900/60 backdrop-blur-xl rounded-2xl">
                <CardContent className="p-6">
                  <div className="relative max-w-2xl mx-auto">
                    <Search className={`absolute top-1/2 transform -translate-y-1/2 text-slate-400 h-5 w-5 ${isRTL ? 'right-4' : 'left-4'}`} />
                    <Input
                      placeholder={t.searchPlaceholder}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className={`${isRTL ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} py-4 text-lg rounded-2xl border-0 bg-slate-50/50 dark:bg-slate-800/50 focus:ring-2 focus:ring-blue-500/20 shadow-inner`}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Stats Grid */}
              <div>
                <h2 className={`text-2xl font-bold text-slate-800 dark:text-slate-200 mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t.quickInsights}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="group hover:scale-105 transition-all duration-500 border-0 shadow-xl bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50 rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={isRTL ? 'text-right' : 'text-left'}>
                          <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wide">
                            {t.totalProducts}
                          </p>
                          <p className="text-3xl font-bold text-blue-700 dark:text-blue-300 mt-2">
                            {stats.total}
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                          <Package className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="group hover:scale-105 transition-all duration-500 border-0 shadow-xl bg-gradient-to-br from-red-50 to-pink-50 dark:from-red-950/50 dark:to-pink-950/50 rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={isRTL ? 'text-right' : 'text-left'}>
                          <p className="text-sm font-semibold text-red-600 dark:text-red-400 uppercase tracking-wide">
                            {t.expired}
                          </p>
                          <p className="text-3xl font-bold text-red-700 dark:text-red-300 mt-2">
                            {stats.expired}
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-red-500 to-pink-500 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                          <AlertTriangle className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="group hover:scale-105 transition-all duration-500 border-0 shadow-xl bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-950/50 dark:to-yellow-950/50 rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={isRTL ? 'text-right' : 'text-left'}>
                          <p className="text-sm font-semibold text-orange-600 dark:text-orange-400 uppercase tracking-wide">
                            {t.expiringSoon}
                          </p>
                          <p className="text-3xl font-bold text-orange-700 dark:text-orange-300 mt-2">
                            {stats.expiringSoon}
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-orange-500 to-yellow-500 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                          <Clock className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="group hover:scale-105 transition-all duration-500 border-0 shadow-xl bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/50 dark:to-emerald-950/50 rounded-2xl overflow-hidden">
                    <CardContent className="p-6">
                      <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className={isRTL ? 'text-right' : 'text-left'}>
                          <p className="text-sm font-semibold text-green-600 dark:text-green-400 uppercase tracking-wide">
                            {t.good}
                          </p>
                          <p className="text-3xl font-bold text-green-700 dark:text-green-300 mt-2">
                            {stats.good}
                          </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg group-hover:shadow-xl transition-shadow duration-300">
                          <CheckCircle className="w-8 h-8 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Quick Actions */}
              <div>
                <h2 className={`text-2xl font-bold text-slate-800 dark:text-slate-200 mb-6 ${isRTL ? 'text-right' : 'text-left'}`}>
                  {t.quickActions}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Button 
                    onClick={() => setShowAddProduct(true)}
                    className="h-32 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-3 rounded-2xl bg-white/20">
                        <Plus className="h-8 w-8" />
                      </div>
                      <span className="font-semibold text-lg">{t.addProduct}</span>
                    </div>
                  </Button>

                  <Button 
                    className="h-32 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-3 rounded-2xl bg-white/20">
                        <Camera className="h-8 w-8" />
                      </div>
                      <span className="font-semibold text-lg">{t.scanBarcode}</span>
                    </div>
                  </Button>

                  <Button 
                    className="h-32 rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-3 rounded-2xl bg-white/20">
                        <TrendingUp className="h-8 w-8" />
                      </div>
                      <span className="font-semibold text-lg">{t.viewReports}</span>
                    </div>
                  </Button>

                  <Button 
                    className="h-32 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 border-0"
                  >
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-3 rounded-2xl bg-white/20">
                        <BarChart3 className="h-8 w-8" />
                      </div>
                      <span className="font-semibold text-lg">{t.viewAnalytics}</span>
                    </div>
                  </Button>
                </div>
              </div>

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
