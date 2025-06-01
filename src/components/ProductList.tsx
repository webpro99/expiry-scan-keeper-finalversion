
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Package, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { format, isAfter, isBefore, addWeeks, parseISO, differenceInDays } from 'date-fns';
import { ar } from 'date-fns/locale';

interface Product {
  id: string;
  name: string;
  brand?: string;
  expiry_date?: string;
  image_url?: string;
  image_analysis?: any;
  created_at: string;
}

interface ProductListProps {
  searchTerm: string;
}

const ProductList: React.FC<ProductListProps> = ({ searchTerm }) => {
  const { data: products, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data as Product[];
    },
  });

  const filteredProducts = products?.filter(product =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.brand?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  const getExpiryStatus = (expiryDate: string | undefined) => {
    if (!expiryDate) return 'unknown';
    
    const expiry = parseISO(expiryDate);
    const now = new Date();
    const daysUntilExpiry = differenceInDays(expiry, now);

    if (daysUntilExpiry < 0) return 'expired';
    if (daysUntilExpiry <= 7) return 'warning';
    if (daysUntilExpiry <= 30) return 'caution';
    return 'good';
  };

  const getStatusBadge = (status: string, daysUntilExpiry?: number) => {
    switch (status) {
      case 'expired':
        return <Badge className="flex items-center gap-1 bg-red-500 hover:bg-red-600 text-white">
          <AlertTriangle className="h-3 w-3" />
          منتهي الصلاحية
        </Badge>;
      case 'warning':
        return <Badge className="flex items-center gap-1 bg-red-400 hover:bg-red-500 text-white">
          <Clock className="h-3 w-3" />
          ينتهي خلال {Math.abs(daysUntilExpiry || 0)} أيام
        </Badge>;
      case 'caution':
        return <Badge className="flex items-center gap-1 bg-orange-500 hover:bg-orange-600 text-white">
          <Calendar className="h-3 w-3" />
          ينتهي قريباً ({daysUntilExpiry} يوم)
        </Badge>;
      case 'good':
        return <Badge className="flex items-center gap-1 bg-green-500 hover:bg-green-600 text-white">
          <CheckCircle className="h-3 w-3" />
          صالح ({daysUntilExpiry} يوم)
        </Badge>;
      default:
        return <Badge variant="outline" className="flex items-center gap-1 border-gray-300">
          <Package className="h-3 w-3" />
          غير محدد
        </Badge>;
    }
  };

  const getCardBorderColor = (status: string) => {
    switch (status) {
      case 'expired':
        return 'border-red-500 shadow-red-100';
      case 'warning':
        return 'border-red-400 shadow-red-50';
      case 'caution':
        return 'border-orange-500 shadow-orange-50';
      case 'good':
        return 'border-green-500 shadow-green-50';
      default:
        return 'border-gray-200';
    }
  };

  const getCardGradient = (status: string) => {
    switch (status) {
      case 'expired':
        return 'bg-gradient-to-br from-red-50 to-red-100';
      case 'warning':
        return 'bg-gradient-to-br from-red-25 to-red-75';
      case 'caution':
        return 'bg-gradient-to-br from-orange-50 to-orange-100';
      case 'good':
        return 'bg-gradient-to-br from-green-50 to-green-100';
      default:
        return 'bg-white';
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <Card className="p-6 text-center">
        <p className="text-red-600">حدث خطأ في تحميل المنتجات</p>
      </Card>
    );
  }

  if (filteredProducts.length === 0) {
    return (
      <Card className="p-12 text-center">
        <Package className="h-16 w-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-600 mb-2">
          {searchTerm ? 'لم يتم العثور على منتجات' : 'لا توجد منتجات بعد'}
        </h3>
        <p className="text-gray-500">
          {searchTerm ? 'جرب البحث بكلمات مختلفة' : 'ابدأ بإضافة منتجك الأول'}
        </p>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredProducts.map((product) => {
        const status = getExpiryStatus(product.expiry_date);
        const daysUntilExpiry = product.expiry_date 
          ? differenceInDays(parseISO(product.expiry_date), new Date())
          : undefined;
        
        return (
          <Card 
            key={product.id} 
            className={`overflow-hidden hover:shadow-lg transition-all duration-200 border-2 ${getCardBorderColor(status)} ${getCardGradient(status)}`}
          >
            {product.image_url && (
              <div className="aspect-video bg-gray-100 overflow-hidden relative">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {/* Status indicator overlay */}
                <div className="absolute top-2 right-2">
                  {getStatusBadge(status, daysUntilExpiry)}
                </div>
              </div>
            )}
            
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg font-semibold text-gray-900">{product.name}</CardTitle>
                  {product.brand && (
                    <CardDescription className="text-sm text-gray-600 mt-1">
                      {product.brand}
                    </CardDescription>
                  )}
                </div>
                {!product.image_url && (
                  <div className="ml-2">
                    {getStatusBadge(status, daysUntilExpiry)}
                  </div>
                )}
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              {product.expiry_date && (
                <div className="flex items-center gap-2 text-sm text-gray-700 mb-3 font-medium">
                  <Calendar className="h-4 w-4" />
                  <span>تاريخ الانتهاء: {format(parseISO(product.expiry_date), 'dd/MM/yyyy', { locale: ar })}</span>
                </div>
              )}

              {daysUntilExpiry !== undefined && (
                <div className={`text-sm font-medium mb-3 ${
                  status === 'expired' ? 'text-red-700' :
                  status === 'warning' ? 'text-red-600' :
                  status === 'caution' ? 'text-orange-700' :
                  'text-green-700'
                }`}>
                  {daysUntilExpiry < 0 
                    ? `انتهت الصلاحية منذ ${Math.abs(daysUntilExpiry)} يوم`
                    : `متبقي ${daysUntilExpiry} يوم على انتهاء الصلاحية`
                  }
                </div>
              )}
              
              {product.image_analysis?.analysis && (
                <div className="text-xs text-gray-600 bg-white/60 backdrop-blur-sm p-3 rounded-lg border">
                  <p className="font-medium mb-1">تحليل الصورة:</p>
                  <p className="line-clamp-2">{product.image_analysis.analysis}</p>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default ProductList;
