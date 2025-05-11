
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Services from "./pages/Services";
import NotFound from "./pages/NotFound";
import Tarifs from "./pages/Tarifs";
import FAQ from "./pages/FAQ";
import TransportMarchandises from "./pages/services/TransportMarchandises";
import LivraisonExpress from "./pages/services/LivraisonExpress";
import TransportPersonnes from "./pages/services/TransportPersonnes";
import ServicesCorporatifs from "./pages/services/ServicesCorporatifs";
import Entreposage from "./pages/services/Entreposage";
import LogistiqueInternationale from "./pages/services/LogistiqueInternationale";
import LivraisonEpicerie from "./pages/services/LivraisonEpicerie";
import LivraisonNourriture from "./pages/services/LivraisonNourriture";
import LogistiqueEcommerce from "./pages/services/LogistiqueEcommerce";
import Paiements from "./pages/services/Paiements";
import ClientDashboard from "./pages/dashboard/ClientDashboard";
import TransporteurDashboard from "./pages/dashboard/TransporteurDashboard";
import ShopPage from "./pages/ShopPage";
import OrderPage from "./pages/OrderPage";
import Auth from "./pages/Auth";
import ResetPassword from "./pages/ResetPassword";
import UpdatePassword from "./pages/UpdatePassword";
import AuthCallback from "./pages/AuthCallback";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ConditionsUtilisation from "./pages/ConditionsUtilisation";
import Confidentialite from "./pages/Confidentialite";
import Cookies from "./pages/Cookies";
import MentionsLegales from "./pages/MentionsLegales";
import CookieConsent from "./components/CookieConsent";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
          <Route path="/tarifs" element={<Tarifs />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/shop" element={<ShopPage />} />
          <Route path="/order/:id" element={<OrderPage />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/update-password" element={<UpdatePassword />} />
          <Route path="/auth-callback" element={<AuthCallback />} />
          <Route path="/services/transport-marchandises" element={<TransportMarchandises />} />
          <Route path="/services/livraison-express" element={<LivraisonExpress />} />
          <Route path="/services/transport-personnes" element={<TransportPersonnes />} />
          <Route path="/services/services-corporatifs" element={<ServicesCorporatifs />} />
          <Route path="/services/entreposage" element={<Entreposage />} />
          <Route path="/services/logistique-internationale" element={<LogistiqueInternationale />} />
          <Route path="/services/livraison-epicerie" element={<LivraisonEpicerie />} />
          <Route path="/services/livraison-nourriture" element={<LivraisonNourriture />} />
          <Route path="/services/logistique-ecommerce" element={<LogistiqueEcommerce />} />
          <Route path="/services/paiements" element={<Paiements />} />
          <Route path="/dashboard/client" element={<ClientDashboard />} />
          <Route path="/dashboard/transporteur" element={<TransporteurDashboard />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/conditions-utilisation" element={<ConditionsUtilisation />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
        <CookieConsent />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
