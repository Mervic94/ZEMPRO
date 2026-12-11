import { Truck, Zap, Users, Building2, ShoppingCart, Utensils, Box, Wallet, Globe, Warehouse } from 'lucide-react';
export const SERVICE_GROUPS = [
 { label: 'Transport', services: [{ label: 'Personnes', href: '/services/transport-personnes', icon: Users }, { label: 'Marchandises · Bonnes dames', href: '/services/transport-marchandises', icon: Truck }] },
 { label: 'Livraison', services: [{ label: 'Express', href: '/services/livraison-express', icon: Zap }, { label: 'Épicerie', href: '/services/livraison-epicerie', icon: ShoppingCart }, { label: 'Nourriture', href: '/services/livraison-nourriture', icon: Utensils }] },
 { label: 'Logistique', services: [{ label: 'E-commerce', href: '/services/logistique-ecommerce', icon: Box }, { label: 'Internationale', href: '/services/logistique-internationale', icon: Globe }, { label: 'Entreposage', href: '/services/entreposage', icon: Warehouse }] },
 { label: 'Services corporatifs', services: [{ label: 'Minibus Scolaire & Pro 19h', href: '/services/services-corporatifs', icon: Building2 }] },
 { label: 'Portefeuille numérique', services: [{ label: 'Mobile Money & solde Zempro', href: '/services/paiements', icon: Wallet }] },
];
