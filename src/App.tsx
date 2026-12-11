
import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import Index from '@/pages/Index';
import Auth from '@/pages/Auth';
import AuthCallback from '@/pages/AuthCallback';
import ProtectedRoute from '@/components/ProtectedRoute';
import { AuthProvider } from '@/contexts/AuthContext';
import PWAInstaller from '@/components/PWAInstaller';
import NotFound from '@/pages/NotFound';
import TermsGate from '@/components/legal/TermsGate';

// Lazy-loaded pages
const ClientDashboard = lazy(() => import('@/pages/dashboard/ClientDashboard'));
const TransporteurDashboard = lazy(() => import('@/pages/dashboard/TransporteurDashboard'));
const AdminDashboard = lazy(() => import('@/pages/admin/AdminDashboard'));
const Services = lazy(() => import('@/pages/Services'));
const ShopPage = lazy(() => import('@/pages/ShopPage'));
const OrderPage = lazy(() => import('@/pages/OrderPage'));
const Contact = lazy(() => import('@/pages/Contact'));
const About = lazy(() => import('@/pages/About'));
const FAQ = lazy(() => import('@/pages/FAQ'));
const Tarifs = lazy(() => import('@/pages/Tarifs'));
const ResetPassword = lazy(() => import('@/pages/ResetPassword'));
const UpdatePassword = lazy(() => import('@/pages/UpdatePassword'));
const PaymentStatus = lazy(() => import('@/pages/PaymentStatus'));
const MyOrders = lazy(() => import('@/pages/MyOrders'));

// Service pages
const TransportMarchandises = lazy(() => import('@/pages/services/TransportMarchandises'));
const TransportPersonnes = lazy(() => import('@/pages/services/TransportPersonnes'));
const LivraisonExpress = lazy(() => import('@/pages/services/LivraisonExpress'));
const LivraisonNourriture = lazy(() => import('@/pages/services/LivraisonNourriture'));
const LivraisonEpicerie = lazy(() => import('@/pages/services/LivraisonEpicerie'));
const LogistiqueEcommerce = lazy(() => import('@/pages/services/LogistiqueEcommerce'));
const LogistiqueInternationale = lazy(() => import('@/pages/services/LogistiqueInternationale'));
const ServicesCorporatifs = lazy(() => import('@/pages/services/ServicesCorporatifs'));
const Entreposage = lazy(() => import('@/pages/services/Entreposage'));
const Paiements = lazy(() => import('@/pages/services/Paiements'));

// Legal pages
const MentionsLegales = lazy(() => import('@/pages/MentionsLegales'));
const Confidentialite = lazy(() => import('@/pages/Confidentialite'));
const ConditionsUtilisation = lazy(() => import('@/pages/ConditionsUtilisation'));
const Cookies = lazy(() => import('@/pages/Cookies'));

const queryClient = new QueryClient();

const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <Router>
          <TermsGate><Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/index" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/auth-callback" element={<AuthCallback />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              <Route path="/update-password" element={<UpdatePassword />} />

              {/* Public pages */}
              <Route path="/services" element={<Services />} />
              <Route path="/boutique" element={<ShopPage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/a-propos" element={<About />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/tarifs" element={<Tarifs />} />

              {/* Service detail pages */}
              <Route path="/services/transport-marchandises" element={<TransportMarchandises />} />
              <Route path="/services/transport-personnes" element={<TransportPersonnes />} />
              <Route path="/services/livraison-express" element={<LivraisonExpress />} />
              <Route path="/services/livraison-nourriture" element={<LivraisonNourriture />} />
              <Route path="/services/livraison-epicerie" element={<LivraisonEpicerie />} />
              <Route path="/services/logistique-ecommerce" element={<LogistiqueEcommerce />} />
              <Route path="/services/logistique-internationale" element={<LogistiqueInternationale />} />
              <Route path="/services/services-corporatifs" element={<ServicesCorporatifs />} />
              <Route path="/services/entreposage" element={<Entreposage />} />
              <Route path="/services/paiements" element={<Paiements />} />

              {/* Order */}
              <Route path="/order/:id" element={<OrderPage />} />
              <Route path="/payment-status" element={<PaymentStatus />} />
              <Route path="/mes-commandes" element={<MyOrders />} />

              {/* Legal pages */}
              <Route path="/mentions-legales" element={<MentionsLegales />} />
              <Route path="/confidentialite" element={<Confidentialite />} />
              <Route path="/conditions" element={<ConditionsUtilisation />} />
              <Route path="/conditions-utilisation" element={<ConditionsUtilisation />} />
              <Route path="/cookies" element={<Cookies />} />

              {/* Protected dashboards */}
              <Route
                path="/dashboard/client"
                element={
                  <ProtectedRoute requiredRole="client">
                    <ClientDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/transporteur"
                element={
                  <ProtectedRoute requiredRole="transporteur">
                    <TransporteurDashboard />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dashboard/admin"
                element={
                  <ProtectedRoute requiredRole="admin">
                    <AdminDashboard />
                  </ProtectedRoute>
                }
              />

              {/* 404 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense></TermsGate>
          <PWAInstaller />
          <Toaster />
        </Router>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;
