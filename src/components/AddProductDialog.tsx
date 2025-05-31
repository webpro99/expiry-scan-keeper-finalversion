
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Upload, Calendar, Package } from "lucide-react";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './AuthProvider';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

interface AddProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddProductDialog: React.FC<AddProductDialogProps> = ({ open, onOpenChange }) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    expiry_date: '',
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${user?.id}/${Date.now()}.${fileExt}`;
    
    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(fileName, file);

    if (error) throw error;

    const { data: { publicUrl } } = supabase.storage
      .from('product-images')
      .getPublicUrl(fileName);

    return publicUrl;
  };

  const analyzeImage = async (imageUrl: string) => {
    try {
      const { data, error } = await supabase.functions.invoke('analyze-product-image', {
        body: { imageUrl }
      });

      if (error) throw error;
      return data;
    } catch (error) {
      console.error('Error analyzing image:', error);
      return null;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      let imageUrl = '';
      let imageAnalysis = null;

      // Upload image if provided
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
        
        // Analyze the image
        imageAnalysis = await analyzeImage(imageUrl);
      }

      // Save product to database
      const { error } = await supabase
        .from('products')
        .insert({
          user_id: user.id,
          name: formData.name,
          brand: formData.brand || null,
          expiry_date: formData.expiry_date || null,
          image_url: imageUrl || null,
          image_analysis: imageAnalysis,
        });

      if (error) throw error;

      toast.success('تم إضافة المنتج بنجاح!');
      
      // Reset form
      setFormData({ name: '', brand: '', expiry_date: '' });
      setImageFile(null);
      
      // Refresh products list
      queryClient.invalidateQueries({ queryKey: ['products'] });
      
      // Close dialog
      onOpenChange(false);
    } catch (error: any) {
      console.error('Error adding product:', error);
      toast.error('حدث خطأ في إضافة المنتج');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5" />
            إضافة منتج جديد
          </DialogTitle>
          <DialogDescription>
            أضف منتجاً جديداً لتتبع تاريخ انتهاء صلاحيته
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Product Name */}
          <div className="space-y-2">
            <Label htmlFor="name">اسم المنتج *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="مثال: حليب الصافي"
              required
            />
          </div>

          {/* Brand */}
          <div className="space-y-2">
            <Label htmlFor="brand">العلامة التجارية</Label>
            <Input
              id="brand"
              value={formData.brand}
              onChange={(e) => handleInputChange('brand', e.target.value)}
              placeholder="مثال: الصافي"
            />
          </div>

          {/* Expiry Date */}
          <div className="space-y-2">
            <Label htmlFor="expiry_date">تاريخ انتهاء الصلاحية</Label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                id="expiry_date"
                type="date"
                value={formData.expiry_date}
                onChange={(e) => handleInputChange('expiry_date', e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Image Upload */}
          <div className="space-y-2">
            <Label htmlFor="image">صورة المنتج</Label>
            <div className="flex items-center gap-2">
              <input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
              <Button
                type="button"
                variant="outline"
                onClick={() => document.getElementById('image')?.click()}
                className="flex items-center gap-2"
              >
                {imageFile ? (
                  <>
                    <Camera className="h-4 w-4" />
                    تم اختيار الصورة
                  </>
                ) : (
                  <>
                    <Upload className="h-4 w-4" />
                    اختر صورة
                  </>
                )}
              </Button>
              {imageFile && (
                <span className="text-sm text-gray-600">{imageFile.name}</span>
              )}
            </div>
            <p className="text-xs text-gray-500">
              سيتم تحليل الصورة تلقائياً لاستخراج معلومات المنتج
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              إلغاء
            </Button>
            <Button type="submit" disabled={loading || !formData.name}>
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  جاري الحفظ...
                </>
              ) : (
                'إضافة المنتج'
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductDialog;
