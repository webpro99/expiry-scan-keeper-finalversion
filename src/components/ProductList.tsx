
import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Package, AlertTriangle, CheckCircle } from "lucide-react";
import { format, isAfter, isBefore, addWeeks, parseISO } from 'date-fns';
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
    const oneWeekFromNow = addWeeks(now, 1);

    if (isBefore(expiry, now)) return 'expired';
    if (isBefore(expiry, oneWeekFromNow)) return 'warning';
    return 'good';
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'expired':
        return <Badge variant="destructive" className="flex items-center gap-1">
          <AlertTriangle className="h-3 w-3" />
          منتهي الصلاحية
        </Badge>;
      case 'warning':
        return <Badge variant="secondary" className="flex items-center gap-1 bg-yellow-100 text-yellow-800">
          <Calendar className="h-3 w-3" />
          ينتهي قريباً
        </Badge>;
      case 'good':
        return <Badge variant="outline" className="flex items-center gap-1 text-green-600 border-green-200">
          <CheckCircle className="h-3 w-3" />
          جيد
        </Badge>;
      default:
        return <Badge variant="outline" className="flex items-center gap-1">
          <Package className="h-3 w-3" />
          غير محدد
        </Badge>;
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
        
        return (
          <Card key={product.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            {product.image_url && (
              <div className="aspect-video bg-gray-100 overflow-hidden">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg font-semibold">{product.name}</CardTitle>
                  {product.brand && (
                    <CardDescription className="text-sm text-gray-600">
                      {product.brand}
                    </CardDescription>
                  )}
                </div>
                {getStatusBadge(status)}
              </div>
            </CardHeader>
            
            <CardContent className="pt-0">
              {product.expiry_date && (
                <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                  <Calendar className="h-4 w-4" />
                  تاريخ الانتهاء: {format(parseISO(product.expiry_date), 'dd/MM/yyyy', { locale: ar })}
                </div>
              )}
              
              {product.image_analysis?.analysis && (
                <div className="text-xs text-gray-500 bg-gray-50 p-2 rounded">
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
