
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Camera, Upload, Calendar, Package, Scan, AlertTriangle } from "lucide-react";
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from './AuthProvider';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface AddProductDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddProductDialog: React.FC<AddProductDialogProps> = ({ open, onOpenChange }) => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const [showManualInput, setShowManualInput] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    expiry_date: '',
  });

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
      
      // Reset previous analysis
      setAnalysisResult(null);
      setShowManualInput(false);
    }
  };

  const createStorageBucketIfNotExists = async () => {
    try {
      // Check if bucket exists
      const { data: buckets } = await supabase.storage.listBuckets();
      const bucketExists = buckets?.some(bucket => bucket.name === 'product-images');
      
      if (!bucketExists) {
        // Create the bucket
        const { error } = await supabase.storage.createBucket('product-images', {
          public: true,
          allowedMimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
          fileSizeLimit: 5242880 // 5MB
        });
        
        if (error && !error.message.includes('already exists')) {
          console.error('Error creating bucket:', error);
          throw error;
        }
      }
    } catch (error) {
      console.error('Storage bucket setup error:', error);
    }
  };

  const analyzeImage = async () => {
    if (!imageFile) return;

    setLoading(true);
    try {
      // Ensure storage bucket exists
      await createStorageBucketIfNotExists();

      // Upload image first
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${user?.id}/${Date.now()}.${fileExt}`;
      
      const { data: uploadData, error: uploadError } = await supabase.storage
        .from('product-images')
        .upload(fileName, imageFile);

      if (uploadError) {
        console.error('Upload error:', uploadError);
        throw uploadError;
      }

      const { data: { publicUrl } } = supabase.storage
        .from('product-images')
        .getPublicUrl(fileName);

      console.log('Image uploaded successfully:', publicUrl);

      // Try to analyze the image using the edge function
      try {
        const { data: analysisData, error: analysisError } = await supabase.functions.invoke('analyze-product-image', {
          body: { imageUrl: publicUrl }
        });

        if (analysisError) {
          console.error('Analysis error:', analysisError);
          throw analysisError;
        }

        console.log('Analysis result:', analysisData);
        setAnalysisResult(analysisData);

        // Auto-fill form if analysis found data
        if (analysisData?.productName) {
          setFormData(prev => ({ ...prev, name: analysisData.productName }));
        }
        if (analysisData?.brand) {
          setFormData(prev => ({ ...prev, brand: analysisData.brand }));
        }
        if (analysisData?.expiryDate) {
          setFormData(prev => ({ ...prev, expiry_date: analysisData.expiryDate }));
        }

        // Show manual input option if no expiry date detected
        if (!analysisData?.expiryDate) {
          setShowManualInput(true);
          toast.info('لم يتم العثور على تاريخ انتهاء الصلاحية في الصورة. يرجى إدخاله يدوياً.');
        }

        toast.success('تم تحليل الصورة بنجاح!');
      } catch (analysisError) {
        console.error('Image analysis failed:', analysisError);
        toast.info('لم يتم تحليل الصورة. يرجى إدخال البيانات يدوياً.');
        setShowManualInput(true);
      }
    } catch (error: any) {
      console.error('Error in image processing:', error);
      toast.error('حدث خطأ في معالجة الصورة');
      setShowManualInput(true);
    } finally {
      setLoading(false);
    }
  };

  const uploadImage = async (file: File): Promise<string> => {
    // Ensure storage bucket exists
    await createStorageBucketIfNotExists();
    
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);
    try {
      let imageUrl = '';

      // Upload image if provided
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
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
          image_analysis: analysisResult,
        });

      if (error) throw error;

      toast.success('تم إضافة المنتج بنجاح!');
      
      // Reset form
      setFormData({ name: '', brand: '', expiry_date: '' });
      setImageFile(null);
      setImagePreview(null);
      setAnalysisResult(null);
      setShowManualInput(false);
      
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
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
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
                <Button
                  type="button"
                  onClick={analyzeImage}
                  disabled={loading}
                  className="flex items-center gap-2"
                >
                  <Scan className="h-4 w-4" />
                  {loading ? 'جاري التحليل...' : 'تحليل الصورة'}
                </Button>
              )}
            </div>
            
            {imagePreview && (
              <div className="mt-2">
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="w-full h-48 object-cover rounded-lg border"
                />
              </div>
            )}

            {analysisResult && (
              <Card className="mt-2">
                <CardContent className="p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-green-600">
                      تم التحليل
                    </Badge>
                  </div>
                  {analysisResult.analysis && (
                    <p className="text-sm text-gray-600">{analysisResult.analysis}</p>
                  )}
                </CardContent>
              </Card>
            )}

            {showManualInput && (
              <Card className="mt-2 border-orange-200 bg-orange-50">
                <CardContent className="p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-orange-600" />
                    <span className="text-sm font-medium text-orange-800">
                      تاريخ الانتهاء غير واضح
                    </span>
                  </div>
                  <p className="text-xs text-orange-700">
                    يرجى إدخال تاريخ انتهاء الصلاحية يدوياً في الحقل أدناه
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Product Name */}
          <div className="space-y-2">
            <Label htmlFor="name">اسم المنتج *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              placeholder="مثال: حليب الصافي"
              className="text-right"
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
              className="text-right"
            />
          </div>

          {/* Expiry Date */}
          <div className="space-y-2">
            <Label htmlFor="expiry_date">
              تاريخ انتهاء الصلاحية
              {showManualInput && <span className="text-red-500 ml-1">*</span>}
            </Label>
            <div className="relative">
              <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                id="expiry_date"
                type="date"
                value={formData.expiry_date}
                onChange={(e) => handleInputChange('expiry_date', e.target.value)}
                className={`pr-10 text-right ${showManualInput ? 'border-orange-300 focus:ring-orange-500' : ''}`}
                required={showManualInput}
              />
            </div>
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
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white ml-2"></div>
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
