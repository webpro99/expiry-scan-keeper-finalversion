import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useUserPreferences } from "@/hooks/useUserPreferences";
import { differenceInDays, parseISO } from "date-fns";
import type { Database } from "@/integrations/supabase/types";

type Row = any;       // temporary

const colorText = (s: Row["status"]) =>
  s === "expired" ? "text-red-600"
: s === "warning" ? "text-yellow-500"
:                   "text-emerald-600";

const ProductDetails: React.FC = () => {
  const { id }          = useParams();
  const navigate        = useNavigate();
  const { preferences } = useUserPreferences();
  const isRTL           = preferences.language === "ar";

  /* ---- query ---- */
  const { data: product, isLoading } = useQuery<Row | null>({
    queryKey: ["product", id],
    enabled: !!id,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();
      if (error && error.code !== "PGRST116") throw error;
      return data ?? null;
    },
  });

  if (isLoading)  return <div className="p-8">Loading…</div>;
  if (!product)   return <div className="p-8">Not found</div>;

  const today = new Date();
  const days  = product.expiry_date
    ? differenceInDays(parseISO(product.expiry_date), today)
    : null;

  /* labels */
  const L = {
    back:      isRTL ? "رجوع"           : "Back",
    brand:     isRTL ? "العلامة"         : "Brand",
    category:  isRTL ? "التصنيف"         : "Category",
    production:isRTL ? "تاريخ الإنتاج"   : "Production",
    expiry:    isRTL ? "تاريخ الانتهاء"  : "Expiry",
    status:    isRTL ? "الحالة"          : "Status",
    days:      isRTL ? "يوم"             : "d",
    fresh:     isRTL ? "صالح"            : "Fresh",
    warning:   isRTL ? "قريب الانتهاء"   : "Expiring",
    expired:   isRTL ? "منتهي"           : "Expired",
  };

  return (
    <ProtectedRoute>
      <div className="px-6 py-8 max-w-xl mx-auto space-y-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-indigo-600 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          {L.back}
        </button>

        <Card>
          <CardContent className="p-6 space-y-4">
            <h1 className="text-2xl font-bold">{product.name}</h1>

            {product.image_url && (
              <img src={product.image_url} alt={product.name} className="w-full rounded border" />
            )}

            <ul className="space-y-1 text-sm">
              <li><strong>{L.brand}: </strong>{product.brand ?? "—"}</li>
              <li><strong>{L.category}: </strong>{product.category ?? "—"}</li>
              <li><strong>{L.production}: </strong>{product.production_date ?? "—"}</li>
              <li><strong>{L.expiry}: </strong>{product.expiry_date ?? "—"}</li>
              <li className={colorText(product.status)}>
                <strong>{L.status}: </strong>{L[product.status as "fresh"|"warning"|"expired"]}
                {days !== null && ` (${Math.max(days,0)} ${L.days})`}
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
};

export default ProductDetails;
