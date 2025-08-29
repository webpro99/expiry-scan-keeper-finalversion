'use client';
import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthProvider";
import { Card, CardContent } from "@/components/ui/card";
import ProductList from "@/components/ProductList";
import AddProductDialog from "@/components/AddProductDialog";
import { Plus } from "lucide-react";
import { useUserPreferences } from "@/hooks/useUserPreferences";

const ProductsPage = () => {
  const { user } = useAuth();
  const { preferences } = useUserPreferences();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const { data } = useQuery({
    queryKey: ["products", user?.id],
    queryFn: () =>
      supabase.from("products").select("*").eq("user_id", user!.id),
    enabled: !!user,
  });

  const list = useMemo(() => {
    if (!data?.data) return [];
    return data.data.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [data, search]);

  return (
    <div className="px-6 py-8 space-y-6 max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold">
        {preferences.language === "ar" ? "المنتجات" : "Products"}
      </h1>
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border w-full rounded px-3 py-2"
        placeholder={
          preferences.language === "ar" ? "ابحث..." : "Search products..."
        }
      />
      <Card>
        <CardContent className="p-6">
          <ProductList items={list} />
        </CardContent>
      </Card>

      {/* FAB */}
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-8 right-8 rtl:left-8 rtl:right-auto p-4 rounded-full bg-indigo-600 text-white shadow-lg"
      >
        <Plus className="w-6 h-6" />
      </button>

      <AddProductDialog open={open} onOpenChange={setOpen} />
    </div>
  );
};
export default ProductsPage;
