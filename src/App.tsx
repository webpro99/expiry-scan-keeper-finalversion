
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import NotFound from "./pages/NotFound";
import { AuthProvider } from "./components/AuthProvider";
import Products from "@/pages/Products";
import ProductDetails from "@/pages/ProductDetails";
import ProtectedRoute from "@/components/ProtectedRoute";
import AddProductDialog from "@/components/AddProductDialog";
import { useUserPreferences } from "@/hooks/useUserPreferences";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import LandingHeader from "@/components/LandingHeader";
import { Button } from "@/components/ui/button";
import { Clock, Users } from "lucide-react";
import { differenceInDays, parseISO } from "date-fns";
import type { Database } from "@/integrations/supabase/types";
import { supabase } from "@/integrations/supabase/client";  
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
<BrowserRouter basename="/expiry-scan-keeper">
        <AuthProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/dashboard" element={<Dashboard />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
