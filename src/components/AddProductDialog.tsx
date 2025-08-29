// src/components/AddProductDialog.tsx

import React, { useState } from "react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input }  from "@/components/ui/input";
import { Label }  from "@/components/ui/label";
import { Badge }  from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Camera, Upload, Scan, Calendar, Package, AlertTriangle } from "lucide-react";
import { supabase }    from "@/integrations/supabase/client";
import { useAuth }     from "@/components/AuthProvider";
import { toast }       from "sonner";
import { useQueryClient } from "@tanstack/react-query";

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const AddProductDialog: React.FC<Props> = ({ open, onOpenChange }) => {
  const { user }   = useAuth();
  const qc         = useQueryClient();

  const [loading, setLoading]       = useState(false);
  const [file, setFile]             = useState<File|null>(null);
  const [preview, setPreview]       = useState<string|null>(null);
  const [analysis, setAnalysis]     = useState<any>(null);
  const [showManual, setShowManual] = useState(false);
  const [form, setForm] = useState({ name:"", brand:"", expiry_date:"" });

  const setField = (k: keyof typeof form, v:string) =>
    setForm(f=>({ ...f, [k]: v }));

  const reset = () => {
    setForm({ name:"", brand:"", expiry_date:"" });
    setFile(null); setPreview(null); setAnalysis(null); setShowManual(false);
  };

  const ensureBucket = async () => {
    const { data:b } = await supabase.storage.listBuckets();
    if (!b?.some(i=>i.name==="product-images")) {
      await supabase.storage.createBucket("product-images",{
        public:true,
        allowedMimeTypes:["image/*"],
        fileSizeLimit:5*1024*1024
      });
    }
  };

  const uploadImage = async ():Promise<string> => {
    if (!file || !user) return "";
    await ensureBucket();
    const ext=file.name.split(".").pop();
    const path=`${user.id}/${Date.now()}.${ext}`;
    const { error } = await supabase.storage.from("product-images").upload(path,file);
    if (error) throw error;
    const { data:{ publicUrl } } = supabase.storage.from("product-images").getPublicUrl(path);
    return publicUrl;
  };

  /** handle both pick & camera */
  const onPick = (e:React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (!f) return;
    setFile(f);
    setAnalysis(null);
    setShowManual(false);

    const fr = new FileReader();
    fr.onload = ev => setPreview(ev.target?.result as string);
    fr.readAsDataURL(f);
  };

  const analyse = async () => {
    if (!file || !user) return;
    setLoading(true);
    try {
      const imgUrl = await uploadImage();
      const { data, error } = await supabase.functions.invoke(
        "analyze-product-image",
        { body: { imageUrl: imgUrl } }
      );
      if (error) throw error;
      setAnalysis(data);

      // normalize any JSON-in-markdown
      let merged:any = { ...data };
      if (typeof data.analysis === "string") {
        const cleaned = data.analysis.replace(/```json|```/gi,"").trim();
        const match   = cleaned.match(/\{[\s\S]*\}/);
        if (match) {
          try { merged = { ...merged, ...JSON.parse(match[0]) }; }
          catch {}
        }
      }

      const name  = merged.productName  ?? merged.product_name;
      const brand = merged.brand        ?? merged.brand_name ?? merged.brand;
      const date  = merged.expiryDate   ?? merged.expiry_date;

      if (name)  setField("name",  name);
      if (brand) setField("brand", brand);
      if (date)  { setField("expiry_date", date); setShowManual(false); }
      else       { setShowManual(true); }

      toast.success("تم تحليل الصورة بنجاح");
    } catch(err:any){
      console.error(err);
      toast.error("تعذّر تحليل الصورة، أدخل البيانات يدويًا");
      setShowManual(true);
    } finally {
      setLoading(false);
    }
  };

  const save = async (e:React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setLoading(true);
    try {
      const img = file ? await uploadImage() : "";
      const { error } = await supabase.from("products").insert({
        user_id: user.id,
        name: form.name,
        brand: form.brand || null,
        expiry_date: form.expiry_date || null,
        image_url: img || null,
        image_analysis: analysis,
      });
      if (error) throw error;

      toast.success("تم إضافة المنتج");
      qc.invalidateQueries({ queryKey:["products"] });
      reset();
      onOpenChange(false);
    }
    catch(err:any){
      console.error(err);
      toast.error("خطأ أثناء الإضافة");
    }
    finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Package className="h-5 w-5"/> إضافة منتج جديد
          </DialogTitle>
          <DialogDescription>
            أضف منتجًا لتتبع تاريخ الانتهاء
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={save} className="space-y-4">
          {/* ─ image controls */}
          <div className="space-y-2">
            <Label>صورة المنتج</Label>
            <div className="flex gap-2">
              {/* file picker */}
              <input id="pick" type="file" hidden accept="image/*" onChange={onPick}/>
              <Button
                type="button"
                variant="outline"
                onClick={()=>document.getElementById("pick")?.click()}
                className="flex items-center gap-2"
              >
                {file
                  ? <><Upload className="h-4 w-4"/> تم اختيار</>
                  : <><Upload className="h-4 w-4"/> اختر صورة</>}
              </Button>

              {/* camera capture */}
              <input
                id="camera"
                type="file"
                capture="environment"
                hidden
                accept="image/*"
                onChange={onPick}
              />
              <Button
                type="button"
                variant="outline"
                onClick={()=>document.getElementById("camera")?.click()}
                className="flex items-center gap-2"
              >
                <Camera className="h-4 w-4"/> التقاط
              </Button>

              {/* analyse */}
              {file && (
                <Button
                  type="button"
                  onClick={analyse}
                  disabled={loading}
                  className="flex items-center gap-2"
                >
                  <Scan className="h-4 w-4"/>
                  {loading ? "جاري التحليل..." : "تحليل"}
                </Button>
              )}
            </div>

            {preview && (
              <img
                src={preview}
                alt="preview"
                className="w-full h-48 object-cover mt-2 rounded border"
              />
            )}

            {analysis && (
              <Card className="mt-2">
                <CardContent className="p-3 space-y-1">
                  <Badge variant="outline" className="text-green-600">
                    تم التحليل
                  </Badge>
                  {analysis.analysis && (
                    <pre className="text-xs whitespace-pre-wrap text-gray-400">
                      {analysis.analysis}
                    </pre>
                  )}
                </CardContent>
              </Card>
            )}

            {showManual && (
              <Card className="mt-2 border-orange-200 bg-orange-50">
                <CardContent className="p-3 flex gap-2">
                  <AlertTriangle className="h-4 w-4 text-orange-600"/>
                  <p className="text-xs text-orange-700">
                    تاريخ الانتهاء غير واضح، أدخله يدويًا أدناه
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* ─ product fields */}
          <div className="space-y-2">
            <Label>اسم المنتج *</Label>
            <Input
              value={form.name}
              onChange={e=>setField("name", e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label>العلامة التجارية</Label>
            <Input
              value={form.brand}
              onChange={e=>setField("brand", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>
              تاريخ الانتهاء {showManual && <span className="text-red-500">*</span>}
            </Label>
            <div className="relative">
              <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 h-4 w-4"/>
              <Input
                type="date"
                required={showManual}
                className={`pr-10 ${showManual ? "border-orange-300 focus:ring-orange-500" : ""}`}
                value={form.expiry_date}
                onChange={e=>setField("expiry_date", e.target.value)}
              />
            </div>
          </div>

          {/* ─ actions */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              disabled={loading}
              onClick={()=>onOpenChange(false)}
            >
              إلغاء
            </Button>
            <Button
              type="submit"
              disabled={loading || !form.name}
            >
              {loading
                ? <span className="animate-spin h-4 w-4 border-b-2 border-white rounded-full mr-2" />
                : "إضافة المنتج"
              }
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductDialog;
