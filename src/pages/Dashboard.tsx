
import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Plus, Calendar, Search, AlertTriangle, CheckCircle, TrendingUp, Package, Zap } from "lucide-react";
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
      addProduct: "إضافة منتج جديد",
      searchPlaceholder: "البحث عن المنتجات...",
      totalProducts: "إجمالي المنتجات",
      allProducts: "جميع المنتجات المضافة",
      expired: "منتهية الصلاحية",
      expiredDesc: "تحتاج لإزالة فورية",
      expiringSoon: "تنتهي قريباً",
      expiringSoonDesc: "خلال الأسبوع القادم",
      good: "صالحة",
      goodDesc: "منتجات صالحة للاستخدام",
      quickActions: "إجراءات سريعة",
      addProductBtn: "إضافة منتج",
      scanProduct: "مسح منتج",
      viewReports: "عرض التقارير",
      overview: "نظرة عامة",
      recentActivity: "النشاط الأخير"
    },
    en: {
      addProduct: "Add New Product",
      searchPlaceholder: "Search products...",
      totalProducts: "Total Products",
      allProducts: "All added products",
      expired: "Expired",
      expiredDesc: "Need immediate removal",
      expiringSoon: "Expiring Soon",
      expiringSoonDesc: "Within next week",
      good: "Good",
      goodDesc: "Products safe to use",
      quickActions: "Quick Actions",
      addProductBtn: "Add Product",
      scanProduct: "Scan Product",
      viewReports: "View Reports",
      overview: "Overview",
      recentActivity: "Recent Activity"
    }
  };

  const t = content[preferences.language as keyof typeof content] || content.ar;

  if (preferencesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-bg">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center animate-pulse">
            <Package className="w-6 h-6 text-white" />
          </div>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
        </div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <SidebarProvider>
        <div className={`min-h-screen w-full gradient-bg sidebar-container ${isRTL ? 'flex-row-reverse' : 'flex-row'}`}>
          <AppSidebar language={preferences.language} />
          
          <SidebarInset>
            <DashboardHeader
              language={preferences.language}
              theme={preferences.theme}
              onLanguageChange={updateLanguage}
              onThemeChange={updateTheme}
            />

            <main className="container mx-auto px-6 py-8 space-y-8">
              {/* Hero Section */}
              <div className="card-modern rounded-3xl p-8 card-hover">
                <div className={`flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 ${isRTL ? 'lg:flex-row-reverse' : ''}`}>
                  <div className={`space-y-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <h1 className="text-3xl font-bold text-gradient">
                      {t.overview}
                    </h1>
                    <p className="text-muted-foreground text-lg">
                      {t.allProducts}
                    </p>
                  </div>
                  <div className={`flex flex-col sm:flex-row gap-4 ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                    <div className="relative flex-1 min-w-[300px]">
                      <Search className={`absolute top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 ${isRTL ? 'right-4' : 'left-4'}`} />
                      <Input
                        placeholder={t.searchPlaceholder}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className={`search-modern ${isRTL ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} py-4 rounded-2xl border-0 text-base`}
                      />
                    </div>
                    <Button 
                      onClick={() => setShowAddProduct(true)} 
                      className="btn-modern rounded-2xl px-8 py-4 text-base font-semibold"
                    >
                      <Plus className={`h-5 w-5 ${isRTL ? 'ml-2' : 'mr-2'}`} />
                      {t.addProduct}
                    </Button>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card className="card-hover border-0 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border-blue-200/20 dark:border-blue-800/20">
                  <CardHeader className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center justify-between space-y-0 pb-3`}>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <CardTitle className="text-sm font-semibold text-blue-700 dark:text-blue-300 uppercase tracking-wide">
                        {t.totalProducts}
                      </CardTitle>
                      <CardDescription className="text-blue-600/70 dark:text-blue-400/70 mt-2">
                        {t.allProducts}
                      </CardDescription>
                    </div>
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500">
                      <Package className="h-6 w-6 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <div className="text-3xl font-bold text-blue-700 dark:text-blue-300">{stats.total}</div>
                  </CardContent>
                </Card>
                
                <Card className="card-hover border-0 bg-gradient-to-br from-red-500/10 to-pink-500/10 border-red-200/20 dark:border-red-800/20">
                  <CardHeader className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center justify-between space-y-0 pb-3`}>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <CardTitle className="text-sm font-semibold text-red-700 dark:text-red-300 uppercase tracking-wide">
                        {t.expired}
                      </CardTitle>
                      <CardDescription className="text-red-600/70 dark:text-red-400/70 mt-2">
                        {t.expiredDesc}
                      </CardDescription>
                    </div>
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-red-500 to-pink-500">
                      <AlertTriangle className="h-6 w-6 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <div className="text-3xl font-bold text-red-700 dark:text-red-300">{stats.expired}</div>
                  </CardContent>
                </Card>
                
                <Card className="card-hover border-0 bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border-orange-200/20 dark:border-orange-800/20">
                  <CardHeader className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center justify-between space-y-0 pb-3`}>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <CardTitle className="text-sm font-semibold text-orange-700 dark:text-orange-300 uppercase tracking-wide">
                        {t.expiringSoon}
                      </CardTitle>
                      <CardDescription className="text-orange-600/70 dark:text-orange-400/70 mt-2">
                        {t.expiringSoonDesc}
                      </CardDescription>
                    </div>
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-orange-500 to-yellow-500">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <div className="text-3xl font-bold text-orange-700 dark:text-orange-300">{stats.expiringSoon}</div>
                  </CardContent>
                </Card>

                <Card className="card-hover border-0 bg-gradient-to-br from-green-500/10 to-emerald-500/10 border-green-200/20 dark:border-green-800/20">
                  <CardHeader className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center justify-between space-y-0 pb-3`}>
                    <div className={isRTL ? 'text-right' : 'text-left'}>
                      <CardTitle className="text-sm font-semibold text-green-700 dark:text-green-300 uppercase tracking-wide">
                        {t.good}
                      </CardTitle>
                      <CardDescription className="text-green-600/70 dark:text-green-400/70 mt-2">
                        {t.goodDesc}
                      </CardDescription>
                    </div>
                    <div className="p-3 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500">
                      <CheckCircle className="h-6 w-6 text-white" />
                    </div>
                  </CardHeader>
                  <CardContent className="pb-6">
                    <div className="text-3xl font-bold text-green-700 dark:text-green-300">{stats.good}</div>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card className="card-modern card-hover border-0">
                <CardHeader>
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="p-2 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500">
                      <Zap className="h-5 w-5 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold">{t.quickActions}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <Button 
                      onClick={() => setShowAddProduct(true)}
                      className="h-20 rounded-2xl bg-gradient-to-br from-purple-500/10 to-indigo-500/10 border border-purple-200/20 dark:border-purple-800/20 hover:from-purple-500/20 hover:to-indigo-500/20 text-foreground"
                      variant="outline"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Plus className="h-6 w-6" />
                        <span className="font-semibold">{t.addProductBtn}</span>
                      </div>
                    </Button>
                    <Button 
                      className="h-20 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-200/20 dark:border-green-800/20 hover:from-green-500/20 hover:to-emerald-500/20 text-foreground"
                      variant="outline"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <Calendar className="h-6 w-6" />
                        <span className="font-semibold">{t.scanProduct}</span>
                      </div>
                    </Button>
                    <Button 
                      className="h-20 rounded-2xl bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-orange-200/20 dark:border-orange-800/20 hover:from-orange-500/20 hover:to-red-500/20 text-foreground"
                      variant="outline"
                    >
                      <div className="flex flex-col items-center gap-2">
                        <TrendingUp className="h-6 w-6" />
                        <span className="font-semibold">{t.viewReports}</span>
                      </div>
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Products List */}
              <Card className="card-modern border-0">
                <CardHeader>
                  <div className={`flex items-center gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="p-2 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500">
                      <Package className="h-5 w-5 text-white" />
                    </div>
                    <CardTitle className="text-xl font-bold">{t.recentActivity}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <ProductList searchTerm={searchTerm} />
                </CardContent>
              </Card>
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
