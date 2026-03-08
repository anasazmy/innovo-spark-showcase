import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import InnovoWebsite from "./pages/InnovoWebsite";
import NotFound from "./pages/NotFound";
import AdminAuth from "./pages/AdminAuth";
import AdminDashboard from "./pages/admin/Dashboard";
import Users from "./pages/admin/Users";
import ThemeSettings from "./pages/admin/ThemeSettings";
import Assets from "./pages/admin/Assets";
import RobotMetrics from "./pages/admin/RobotMetrics";
import Slides from "./pages/admin/Slides";

// Admin routes configured
const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<InnovoWebsite />} />
          <Route path="/presentation" element={<Index />} />
          <Route path="/admin/auth" element={<AdminAuth />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/theme" element={<ThemeSettings />} />
          <Route path="/admin/assets" element={<Assets />} />
          <Route path="/admin/robots" element={<RobotMetrics />} />
          <Route path="/admin/slides" element={<Slides />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
