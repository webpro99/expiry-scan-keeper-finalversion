import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthProvider";
import { Card, CardContent } from "@/components/ui/card";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useUserPreferences } from "@/hooks/useUserPreferences";
import { differenceInDays, parseISO } from "date-fns";
import type { Database } from "@/integrations/supabase/types";

type Row = any; // auto-gen type

/* helper to color the status dot */
const dot = (s: Row["status"]) =>
  s === "expired"  ? "bg-red-500"
: s === "warning"  ? "bg-yellow-400"
:                    "bg-emerald-500";      // fresh / default

const Products: React.FC = () => {
  const { user }            = useAuth();
  const { preferences }     = useUserPreferences();
  const isRTL               = preferences.language === "ar";
  const [search, setSearch] = useState("");

  /* ---- query ---- */
  const { data: products, isLoading } = useQuery<Row[]>({
    queryKey: ["products", user?.id],
    enabled:  !!user,
    queryFn:  async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  /* ---- filtered list & derived values ---- */
  const list = useMemo(() => {
    const today = new Date();
    return products
      ?.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
      .map(p => ({
        ...p,
        days: p.expiry_date ? differenceInDays(parseISO(p.expiry_date), today) : null,
      })) ?? [];
  }, [products, search]);

  /* ---- labels ---- */
  const L = {
    title:    isRTL ? "المنتجات"         : "Products",
    searchPH: isRTL ? "ابحث..."          : "Search...",
    empty:    isRTL ? "لا توجد منتجات"   : "No products found",
    days:     isRTL ? "يوم"              : "d",
  };

  return (
    <ProtectedRoute>
      <div className="px-6 py-8 max-w-5xl mx-auto space-y-8">
        <h1 className="text-3xl font-bold">{L.title}</h1>

        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder={L.searchPH}
          className="w-full border rounded px-3 py-2"
        />

        <Card>
          <CardContent className="p-6 space-y-2">
            {isLoading && <p>Loading…</p>}
            {!isLoading && list.length === 0 && (
              <p className="text-center text-gray-500">{L.empty}</p>
            )}

            {list.map(p => (
              <Link
                key={p.id}
                to={`/products/${p.id}`}
                className="flex items-center justify-between gap-4 border-b py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded px-2 text-sm"
              >
                <span className={`w-3 h-3 rounded-full ${dot(p.status)}`} />

                <div className="flex-1 truncate">
                  <div className="font-medium truncate">{p.name}</div>
                  {p.brand && (
                    <div className="text-xs text-gray-500 truncate">{p.brand}</div>
                  )}
                </div>

                <div className="text-right">
                  <div>{p.expiry_date ?? "—"}</div>
                  {p.days !== null && (
                    <div className="text-xs text-gray-500">
                      {Math.max(p.days, 0)} {L.days}
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
};

export default Products;
