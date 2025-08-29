// src/pages/Reports.tsx
import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/components/AuthProvider";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useUserPreferences } from "@/hooks/useUserPreferences";
import { differenceInDays, parseISO } from "date-fns";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  FileDown,
  FileText,
  FileSpreadsheet,
} from "lucide-react";

import jsPDF from "jspdf";
import "jspdf-autotable";
import * as XLSX from "xlsx";

import type { Database } from "@/integrations/supabase/types";
type Row = any;

const color = (s: Row["status"]) =>
  s === "expired" ? "bg-red-500" :
  s === "warning" ? "bg-yellow-400" : "bg-emerald-500";

const Reports: React.FC = () => {
  const { user } = useAuth();
  const { preferences } = useUserPreferences();
  const isRTL = preferences.language === "ar";
  const [query, setQuery] = useState("");

  const { data: products = [] } = useQuery<Row[]>({
    queryKey: ["products", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("user_id", user!.id);
      return data ?? [];
    },
  });

  const today = new Date();
  const enriched = useMemo(() => products.map(p => ({
    ...p,
    days: p.expiry_date ? differenceInDays(parseISO(p.expiry_date), today) : null
  })), [products]);

  /* stats */
  const stats = useMemo(() => ({
    total: enriched.length,
    expired: enriched.filter(p => p.status === "expired").length,
    soon: enriched.filter(p => p.status === "warning").length,
    good: enriched.filter(p => p.status === "fresh").length,
  }), [enriched]);

  /* filtered list */
  const list = enriched.filter(p =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    (p.brand ?? "").toLowerCase().includes(query.toLowerCase())
  );

  /* export helpers */
  const exportPDF = () => {
    const doc = new jsPDF({ orientation: "l", unit: "pt" });
    doc.setFont("Helvetica", "bold");
    doc.text(isRTL ? "تقرير المنتجات" : "Products Report", 40, 40);
    (doc as any).autoTable({
      startY: 60,
      head: [[
        isRTL ? "المنتج" : "Product",
        isRTL ? "العلامة" : "Brand",
        isRTL ? "الانتهاء" : "Expiry",
        isRTL ? "الحالة" : "Status",
        isRTL ? "الأيام" : "Days"
      ]],
      body: list.map(p => [
        p.name,
        p.brand ?? "—",
        p.expiry_date ?? "—",
        p.status,
        p.days ?? "—",
      ]),
    });
    doc.save("products-report.pdf");
  };

  const exportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(list.map(p => ({
      Product: p.name,
      Brand: p.brand,
      Expiry: p.expiry_date,
      Status: p.status,
      Days: p.days,
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Products");
    XLSX.writeFile(wb, "products-report.xlsx");
  };

  /* labels */
  const L = {
    title:        isRTL ? "التقارير" : "Reports",
    search:       isRTL ? "ابحث..." : "Search...",
    total:        isRTL ? "الإجمالي" : "Total",
    expired:      isRTL ? "منتهية" : "Expired",
    soon:         isRTL ? "قريبة الانتهاء" : "Expiring Soon",
    good:         isRTL ? "صالحة" : "Fresh",
    pdf:          isRTL ? "تصدير PDF" : "Export PDF",
    excel:        isRTL ? "تصدير Excel" : "Export Excel",
  };

  return (
    <ProtectedRoute>
      <div className="px-6 py-8 space-y-8 max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold">{L.title}</h1>

        {/* Summary cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <SummaryCard label={L.total}   value={stats.total} />
          <SummaryCard label={L.expired} value={stats.expired} color="text-red-600" />
          <SummaryCard label={L.soon}    value={stats.soon}    color="text-yellow-500" />
          <SummaryCard label={L.good}    value={stats.good}    color="text-emerald-600" />
        </div>

        {/* Controls */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
          <Input
            placeholder={L.search}
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="md:w-72"
          />
          <div className="flex gap-3">
            <Button onClick={exportPDF}    variant="outline" className="flex gap-2">
              <FileText className="w-4 h-4" /> {L.pdf}
            </Button>
            <Button onClick={exportExcel}  variant="outline" className="flex gap-2">
              <FileSpreadsheet className="w-4 h-4" /> {L.excel}
            </Button>
          </div>
        </div>

        {/* Table */}
        <Card>
          <CardContent className="p-4 overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead className="border-b">
                <tr className="text-left">
                  <th className="py-1 px-2">{isRTL ? "المنتج" : "Product"}</th>
                  <th className="py-1 px-2">{isRTL ? "العلامة" : "Brand"}</th>
                  <th className="py-1 px-2">{isRTL ? "تاريخ الانتهاء" : "Expiry"}</th>
                  <th className="py-1 px-2">{isRTL ? "الحالة" : "Status"}</th>
                  <th className="py-1 px-2">{isRTL ? "الأيام" : "Days"}</th>
                </tr>
              </thead>
              <tbody>
                {list.map(p => (
                  <tr key={p.id} className="border-b hover:bg-gray-50 dark:hover:bg-gray-800">
                    <td className="py-1 px-2">{p.name}</td>
                    <td className="py-1 px-2">{p.brand ?? "—"}</td>
                    <td className="py-1 px-2">{p.expiry_date ?? "—"}</td>
                    <td className="py-1 px-2">
                      <span className={`inline-block w-2 h-2 mr-1 rounded-full ${color(p.status)}`}></span>
                      {p.status}
                    </td>
                    <td className="py-1 px-2">{p.days ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </ProtectedRoute>
  );
};

/* ── stat card helper ─────────────────────────────────────────────── */
const SummaryCard: React.FC<{label:string;value:number;color?:string}> =
  ({label,value,color}) => (
    <Card>
      <CardContent className="p-4 text-center space-y-1">
        <div className={`text-2xl font-bold ${color??""}`}>{value}</div>
        <div className="text-sm opacity-80">{label}</div>
      </CardContent>
    </Card>
  );

export default Reports;
