// src/pages/Dashboard.tsx

import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Menu,
  ChevronLeft,
  ChevronRight,
  Package,
  Plus,
  LayoutDashboard,
  PackageOpen,
  FileBarChart2,
  BarChart3,
  Settings,
  Sun,
  Moon,
  Monitor,
  Globe2,
  LogIn,
  LogOut,
  ArrowLeft,
  FileText,
  FileSpreadsheet,
  Image as ImageIcon,
} from "lucide-react";

/* shadcn/ui components */
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { toast } from "sonner";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

/* local components */
import ProtectedRoute from "@/components/ProtectedRoute";
import StatsGrid from "@/components/dashboard/StatsGrid";
import WelcomeSection from "@/components/dashboard/WelcomeSection";
import SearchSection from "@/components/dashboard/SearchSection";
import AddProductDialog from "@/components/AddProductDialog";

import { useAuth } from "@/components/AuthProvider";
import { useUserPreferences } from "@/hooks/useUserPreferences";

import { supabase } from "@/integrations/supabase/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { parseISO, differenceInDays, format } from "date-fns";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart as RBarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import type { Database } from "@/integrations/supabase/types";
type Product = Database["public"]["Tables"]["products"]["Row"];
type Profile = Database["public"]["Tables"]["profiles"]["Row"];

/** Simple CSS helpers for status dots & text **/
const dot = (s: Product["status"]) =>
  s === "expired" ? "bg-red-500"
    : s === "warning" ? "bg-yellow-400"
    : "bg-emerald-500";
const txt = (s: Product["status"]) =>
  s === "expired" ? "text-red-600"
    : s === "warning" ? "text-yellow-500"
    : "text-emerald-600";

/** Upload avatar (bucket 'avatars' must exist & have RLS policies) **/
async function uploadAvatar(file: File, userId: string) {
  const ext = file.name.split(".").pop();
  const path = `${userId}/${Date.now()}.${ext}`;
  const { error } = await supabase.storage
    .from("avatars")
    .upload(path, file, { upsert: true });
  if (error) throw error;

  const {
    data: { publicUrl },
  } = supabase.storage.from("avatars").getPublicUrl(path);
  return publicUrl;
}

const Dashboard: React.FC = () => {
  const { user, signOut } = useAuth();
  const { preferences, updateLanguage, updateTheme } = useUserPreferences();
  const qc = useQueryClient();

  const isRTL = preferences.language === "ar";
  const isDark = preferences.theme === "dark";

  /** Layout / Drawer / AddProduct state **/
  const [collapsed, setCollapsed] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [addOpen, setAddOpen] = useState(false);

  /** Which view are we on? **/
  type View = "home" | "products" | "details" | "reports" | "analytics" | "settings";
  const [view, setView] = useState<View>("home");
  const [selected, setSelected] = useState<Product | null>(null);
  const [search, setSearch] = useState("");

  /** Apply RTL / dark classes on <html> **/
  useEffect(() => {
    document.documentElement.setAttribute("dir", isRTL ? "rtl" : "ltr");
    document.documentElement.classList.toggle("dark", isDark);
  }, [isRTL, isDark]);

  /** Fetch products **/
  const { data: products = [] } = useQuery<Product[]>({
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

  /** Enrich with days remaining **/
  const today = new Date();
  const enriched = useMemo(
    () => products.map(p => ({
      ...p,
      days: p.expiry_date ? differenceInDays(parseISO(p.expiry_date), today) : null
    })),
    [products]
  );

  /** Filter by search **/
  const filtered = useMemo(
    () =>
      enriched.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        (p.brand ?? "").toLowerCase().includes(search.toLowerCase())
      ),
    [enriched, search]
  );

  /** Stats **/
  const stats = useMemo(() => ({
    total: filtered.length,
    expired: filtered.filter(p => p.status === "expired").length,
    soon: filtered.filter(p => p.status === "warning").length,
    good: filtered.filter(p => p.status === "fresh").length,
  }), [filtered]);

  /** Fetch user profile **/
  const { data: profile } = useQuery<Profile | null>({
    queryKey: ["profile", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user!.id)
        .single();
      return data ?? null;
    },
  });

  /** Update user profile **/
  const updateProfile = useMutation({
    mutationFn: async (vals: Partial<Profile>) => {
      const { error } = await supabase
        .from("profiles")
        .update(vals)
        .eq("id", user!.id);
      if (error) throw error;
      qc.invalidateQueries({ queryKey: ["profile", user!.id] });
    },
  });

  /** Data for charts **/
  const pieData = [
    { name: "Expired", value: stats.expired, color: "#ef4444" },
    { name: "Expiring", value: stats.soon, color: "#facc15" },
    { name: "Fresh", value: stats.good, color: "#10b981" },
  ];
  const barData = useMemo(() => {
    const buckets: Record<string, number> = { "<7": 0, "7-30": 0, "31-90": 0, ">90": 0 };
    enriched.forEach(p => {
      if (p.days == null) return;
      if (p.days < 7) buckets["<7"]++;
      else if (p.days <= 30) buckets["7-30"]++;
      else if (p.days <= 90) buckets["31-90"]++;
      else buckets[">90"]++;
    });
    return Object.entries(buckets).map(([range, count]) => ({ range, count }));
  }, [enriched]);

  /** i18n labels **/
  const L = {
    dashboard: isRTL ? "الرئيسية" : "Dashboard",
    products: isRTL ? "المنتجات" : "Products",
    reports: isRTL ? "التقارير" : "Reports",
    analytics: isRTL ? "التحليلات" : "Analytics",
    settings: isRTL ? "الإعدادات" : "Settings",
    quick: isRTL ? "نظرة سريعة" : "Quick Insights",
    total: isRTL ? "الإجمالي" : "Total",
    expired: isRTL ? "منتهية" : "Expired",
    soon: isRTL ? "قريبة الانتهاء" : "Expiring Soon",
    good: isRTL ? "صالحة" : "Fresh",
    recent: isRTL ? "أحدث المنتجات" : "Recent Products",
    back: isRTL ? "رجوع" : "Back",
    days: isRTL ? "يوم" : "d",
    pdf: isRTL ? "تصدير PDF" : "Export PDF",
    excel: isRTL ? "تصدير Excel" : "Export Excel",
    searchPH: isRTL ? "ابحث..." : "Search...",
    save: isRTL ? "حفظ" : "Save",
    name: isRTL ? "الاسم" : "Name",
    phone: isRTL ? "الجوال" : "Phone",
    notify: isRTL ? "تنبيهات البريد" : "Email alerts",
    avatar: isRTL ? "تغيير الصورة" : "Change avatar",
    plan: isRTL ? "الخطة" : "Plan",
    expires: isRTL ? "ينتهي" : "Expires",
  };

  /** Sidebar button **/
  const NavBtn: React.FC<{ icon: JSX.Element; label: string; go: View }> =
    ({ icon, label, go }) => (
      <button
        onClick={() => { setView(go); setSelected(null); setDrawer(false); }}
        className="flex items-center gap-3 w-full px-3 py-2 hover:bg-indigo-100 dark:hover:bg-gray-800 rounded transition"
      >
        {icon}
        {!collapsed && <span className="flex-1 text-sm">{label}</span>}
      </button>
    );

  /** Sidebar **/
  const Sidebar = () => (
    <aside className={`
      ${collapsed ? "w-16" : "w-64"} 
      bg-gray-50 dark:bg-gray-900 
      shadow-xl 
      flex flex-col 
      transition-all duration-300
    `}>
      <div className="flex items-center gap-2 px-4 py-3">
        <Package className="text-indigo-600 w-6 h-6" />
        {!collapsed && <span className="font-bold">SmartStock</span>}
      </div>
      <nav className="flex-1 px-2 space-y-1 overflow-auto">
        <NavBtn icon={<LayoutDashboard />} label={L.dashboard} go="home" />
        <NavBtn icon={<PackageOpen />} label={L.products} go="products" />
        <NavBtn icon={<FileBarChart2 />} label={L.reports} go="reports" />
        <NavBtn icon={<BarChart3 />} label={L.analytics} go="analytics" />
        <NavBtn icon={<Settings />} label={L.settings} go="settings" />
      </nav>
      <div className="p-2">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-2 w-full bg-gray-200 dark:bg-gray-800 rounded"
        >
          {collapsed ? <ChevronRight /> : <ChevronLeft />}
        </button>
      </div>
    </aside>
  );

  /** Export functions **/
  const exportPDF = () => {
    const doc = new jsPDF("landscape");
    doc.text(L.reports, 20, 20);
    autoTable(doc, {
      startY: 30,
      head: [[L.products, "Brand", "Expiry", "Status", "Days"]],
      body: filtered.map(p => [
        p.name,
        p.brand ?? "—",
        p.expiry_date ?? "—",
        p.status,
        p.days ?? "—",
      ]),
    });
    doc.save("report.pdf");
  };

  const exportXLS = () => {
    const ws = XLSX.utils.json_to_sheet(filtered.map(p => ({
      Product: p.name,
      Brand: p.brand,
      Expiry: p.expiry_date,
      Status: p.status,
      Days: p.days,
    })));
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Report");
    XLSX.writeFile(wb, "report.xlsx");
  };

  /** Individual view components **/
  const HomeView = () => (
    <div className="space-y-6">
      <StatsGrid
        isRTL={isRTL}
        stats={stats}
        content={{
          quickInsights: L.quick,
          totalProducts: L.total,
          expired: L.expired,
          expiringSoon: L.soon,
          good: L.good,
        }}
      />
      <div>
        <h2 className="text-xl font-semibold mb-2">{L.recent}</h2>
        <Card>
          <CardContent className="p-4 text-sm space-y-2">
            {filtered.slice(0, 5).map(p => (
              <div key={p.id} className="flex justify-between border-b py-1">
                <span>{p.name}</span>
                <span>{p.expiry_date ?? "—"}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const ProductsView = () => (
    <div className="space-y-4">
      <SearchSection
        isRTL={isRTL}
        searchTerm={search}
        setSearchTerm={setSearch}
        searchPlaceholder={L.searchPH}
      />
      <Card className="overflow-auto">
        <CardContent className="p-4 space-y-2 text-sm">
          {filtered.map(p => (
            <button
              key={p.id}
              onClick={() => { setSelected(p); setView("details"); }}
              className="w-full flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded transition"
            >
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full ${dot(p.status)}`} />
                <span className="truncate">{p.name}</span>
              </div>
              <span>{p.expiry_date ?? "—"}</span>
            </button>
          ))}
        </CardContent>
      </Card>
    </div>
  );

  const DetailsView = () => selected && (
    <div className="space-y-4">
      <Button variant="link"
        onClick={() => { setView("products"); setSelected(null); }}
      >
        <ArrowLeft /> {L.back}
      </Button>
      <Card>
        <CardContent className="p-4 space-y-3">
          <h1 className="text-2xl font-bold">{selected.name}</h1>
          {selected.image_url && (
            <img src={selected.image_url}
                 className="w-full h-auto object-cover rounded" />
          )}
          <ul className="text-sm space-y-1">
            <li><b>Brand:</b> {selected.brand ?? "—"}</li>
            <li><b>Category:</b> {selected.category ?? "—"}</li>
            <li><b>Expiry:</b> {selected.expiry_date ?? "—"}</li>
            <li className={txt(selected.status)}>
              <b>Status:</b> {selected.status}
              {selected.days != null && ` (${selected.days} ${L.days})`}
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );

  const ReportsView = () => (
    <div className="space-y-4">
      <SearchSection
        isRTL={isRTL}
        searchTerm={search}
        setSearchTerm={setSearch}
        searchPlaceholder={L.searchPH}
      />
      <div className="flex flex-col sm:flex-row gap-2">
        <Button variant="outline" onClick={exportPDF}>
          <FileText /> {L.pdf}
        </Button>
        <Button variant="outline" onClick={exportXLS}>
          <FileSpreadsheet /> {L.excel}
        </Button>
      </div>
      <Card className="overflow-auto">
        <CardContent className="p-4">
          <table className="min-w-full text-sm">
            <thead className="border-b">
              <tr>
                <th className="px-2 py-1 text-left">{L.products}</th>
                <th className="px-2 py-1">Brand</th>
                <th className="px-2 py-1">Expiry</th>
                <th className="px-2 py-1">Status</th>
                <th className="px-2 py-1">{L.days}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr
                  key={p.id}
                  className="hover:bg-gray-50 dark:hover:bg-gray-800 transition"
                >
                  <td className="px-2 py-1">{p.name}</td>
                  <td className="px-2 py-1">{p.brand ?? "—"}</td>
                  <td className="px-2 py-1">{p.expiry_date ?? "—"}</td>
                  <td className="px-2 py-1">
                    <Badge variant="outline" className={txt(p.status)}>
                      {p.status}
                    </Badge>
                  </td>
                  <td className="px-2 py-1">{p.days ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>
    </div>
  );

  const AnalyticsView = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">{L.analytics}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">
              {isRTL ? "توزيع الحالة" : "Status distribution"}
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" label>
                  {pieData.map(d => <Cell key={d.name} fill={d.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold mb-2">
              {isRTL ? "الأيام المتبقية" : "Days remaining buckets"}
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <RBarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="range" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="count" />
              </RBarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );

  const SettingsView = () => {
    const [form, setForm] = useState({
      name: profile?.name || "",
      phone: profile?.phone || "",
      email: profile?.email_notifications || true,
    });
    const [avatarFile, setAvatarFile] = useState<File | null>(null);

    const pickAvatar = (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0];
      if (f) setAvatarFile(f);
    };

    const saveSettings = async () => {
      toast.loading(isRTL ? "جارٍ الحفظ..." : "Saving...");
      const upd: Partial<Profile> = {
        name: form.name,
        phone: form.phone,
        email_notifications: form.email,
      };
      try {
        if (avatarFile) {
          upd.avatar_url = await uploadAvatar(avatarFile, user!.id);
        }
        await updateProfile.mutateAsync(upd);
        toast.success(isRTL ? "تم التحديث بنجاح" : "Updated");
        setAvatarFile(null);
      } catch {
        toast.error(isRTL ? "فشل التحديث" : "Update failed");
      }
    };

    return (
      <div className="space-y-6">
        <h2 className="text-xl font-semibold">{L.settings}</h2>
        <Card className="max-w-md">
          <CardContent className="p-6 space-y-4">
            <div className="space-y-2">
              <Label>{L.name}</Label>
              <Input
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label>{L.phone}</Label>
              <Input
                value={form.phone}
                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
              />
            </div>
            <div className="flex items-center gap-2">
              <Switch
                checked={form.email}
                onCheckedChange={v => setForm(f => ({ ...f, email: v }))}
              />
              <Label>{L.notify}</Label>
            </div>
            <div className="space-y-2">
              <Label>{L.avatar}</Label>
              <input
                id="avatarInput"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={pickAvatar}
              />
              <Button variant="outline" onClick={() => document.getElementById("avatarInput")?.click()}>
                <ImageIcon className="w-4 h-4" />
                {avatarFile?.name || (isRTL ? "اختيار" : "Browse")}
              </Button>
            </div>
            {profile && (
              <p className="text-xs text-gray-500">
                {L.plan}: {profile.subscription_plan} • {L.expires}:{" "}
                {format(parseISO(profile.subscription_expires_at!), "yyyy-MM-dd")}
              </p>
            )}
            <Button onClick={saveSettings} disabled={updateProfile.isLoading}>
              {L.save}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  };

  /** TopBar **/
  const TopBar = () => (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/80 dark:bg-gray-900/80 shadow-sm">
      <div className="flex items-center justify-between px-4 sm:px-6 lg:px-8 h-14">
        <button className="md:hidden p-2" onClick={() => setDrawer(true)}>
          <Menu />
        </button>
        <div className="flex items-center gap-2">
          <Package className="text-indigo-600" />
          <span className="font-bold">SmartStock</span>
        </div>
        <div className="flex items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                <Globe2 />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side={isRTL ? "left" : "right"}>
              <DropdownMenuItem onSelect={() => updateLanguage("en")}>English</DropdownMenuItem>
              <DropdownMenuItem onSelect={() => updateLanguage("ar")}>العربية</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-800">
                {isDark ? <Moon /> : <Sun />}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side={isRTL ? "left" : "right"}>
              <DropdownMenuItem onSelect={() => updateTheme("light")}>
                <Sun className="w-4 h-4 mr-2" /> Light
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => updateTheme("dark")}>
                <Moon className="w-4 h-4 mr-2" /> Dark
              </DropdownMenuItem>
              <DropdownMenuItem onSelect={() => updateTheme("system")}>
                <Monitor className="w-4 h-4 mr-2" /> System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="w-8 h-8 cursor-pointer">
                  <AvatarImage src={profile?.avatar_url ?? ""} />
                  <AvatarFallback>
                    {user.email?.[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent side={isRTL ? "left" : "right"}>
                <DropdownMenuItem disabled>{user.email}</DropdownMenuItem>
                <DropdownMenuItem onSelect={signOut}>
                  <LogOut className="w-4 h-4 mr-2" /> Logout
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Link
              to="/auth"
              className="px-3 py-2 bg-indigo-600 text-white rounded text-sm flex items-center gap-1"
            >
              <LogIn className="w-4 h-4" /> Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );

  /** Render main layout **/
  return (
    <ProtectedRoute>
      <TopBar />

      {/* Mobile drawer */}
      {drawer && (
        <div className="fixed inset-0 z-50 flex">
          <div className="flex-1" onClick={() => setDrawer(false)} />
          <Sidebar />
        </div>
      )}

      <div className="flex flex-col md:flex-row">
        {/* Sidebar on md+ */}
        <div className="hidden md:flex">
          <Sidebar />
        </div>

        {/* Main content */}
        <main className="flex-1 px-4 sm:px-6 md:px-6 lg:px-8 py-6 md:py-8 space-y-10">
          <WelcomeSection
            user={user}
            isRTL={isRTL}
            content={{
              welcome: isRTL ? "أهلاً" : "Welcome",
              subtitle: isRTL ? "لوحة التحكم" : "Dashboard",
            }}
          />

          {view === "home" && <HomeView />}
          {view === "products" && <ProductsView />}
          {view === "details" && <DetailsView />}
          {view === "reports" && <ReportsView />}
          {view === "analytics" && <AnalyticsView />}
          {view === "settings" && <SettingsView />}
        </main>
      </div>

      {/* Floating Add button */}
      <button
        onClick={() => setAddOpen(true)}
        className={`
          fixed bottom-6 ${isRTL ? "left-6" : "right-6"} 
          p-4 rounded-full bg-indigo-600 text-white shadow-lg
          hover:bg-indigo-700 transition
        `}
      >
        <Plus />
      </button>

      <AddProductDialog open={addOpen} onOpenChange={setAddOpen} />
    </ProtectedRoute>
  );
};

export default Dashboard;
