
import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Clock, Plus, Calendar, Search, AlertTriangle, CheckCircle, TrendingUp } from "lucide-react";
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
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";

const Dashboard = () => {
  const { user } = useAuth();
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const { preferences, loading: preferencesLoading, updateLanguage, updateTheme } = useUserPreferences();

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
      viewReports: "عرض التقارير"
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
      viewReports: "View Reports"
    }
  };

  const t = content[preferences.language as keyof typeof content] || content.ar;

  if (preferencesLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <ProtectedRoute>
      <SidebarProvider>
        <div className={`min-h-screen w-full bg-gradient-to-br from-blue-50 to-indigo-100 ${preferences.language === 'ar' ? 'rtl' : 'ltr'}`}>
          <AppSidebar language={preferences.language} />
          
          <SidebarInset>
            <DashboardHeader
              language={preferences.language}
              theme={preferences.theme}
              onLanguageChange={updateLanguage}
              onThemeChange={updateTheme}
            />

            <main className="container mx-auto px-4 py-8">
              {/* Action Bar */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex-1">
                  <div className="relative">
                    <Search className={`absolute top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 ${preferences.language === 'ar' ? 'right-3' : 'left-3'}`} />
                    <Input
                      placeholder={t.searchPlaceholder}
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className={`${preferences.language === 'ar' ? 'pr-10' : 'pl-10'}`}
                    />
                  </div>
                </div>
                <Button onClick={() => setShowAddProduct(true)} className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="h-4 w-4 mr-2" />
                  {t.addProduct}
                </Button>
              </div>

              {/* Enhanced Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-blue-100">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t.totalProducts}</CardTitle>
                    <Calendar className="h-4 w-4 text-blue-600" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-blue-700">{stats.total}</div>
                    <p className="text-xs text-blue-600">
                      {t.allProducts}
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="border-red-200 bg-gradient-to-br from-red-50 to-red-100">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t.expired}</CardTitle>
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-red-600">{stats.expired}</div>
                    <p className="text-xs text-red-600">
                      {t.expiredDesc}
                    </p>
                  </CardContent>
                </Card>
                
                <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t.expiringSoon}</CardTitle>
                    <Clock className="h-4 w-4 text-orange-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-orange-600">{stats.expiringSoon}</div>
                    <p className="text-xs text-orange-600">
                      {t.expiringSoonDesc}
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-green-200 bg-gradient-to-br from-green-50 to-green-100">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{t.good}</CardTitle>
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold text-green-600">{stats.good}</div>
                    <p className="text-xs text-green-600">
                      {t.goodDesc}
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Quick Actions */}
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    {t.quickActions}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Button 
                      onClick={() => setShowAddProduct(true)}
                      className="h-16 text-base"
                      variant="outline"
                    >
                      <Plus className="h-5 w-5 mr-2" />
                      {t.addProductBtn}
                    </Button>
                    <Button 
                      className="h-16 text-base"
                      variant="outline"
                    >
                      <Calendar className="h-5 w-5 mr-2" />
                      {t.scanProduct}
                    </Button>
                    <Button 
                      className="h-16 text-base"
                      variant="outline"
                    >
                      <TrendingUp className="h-5 w-5 mr-2" />
                      {t.viewReports}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Products List */}
              <ProductList searchTerm={searchTerm} />
            </main>

            {/* Add Product Dialog */}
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
