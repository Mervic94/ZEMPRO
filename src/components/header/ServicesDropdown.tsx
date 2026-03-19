
import React from 'react';
import { Link } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Truck, Zap, Users, Building2, ShoppingCart, Utensils, Box, Wallet, Globe, Warehouse } from 'lucide-react';

const services = [
  { label: 'Transport de marchandises', href: '/services/transport-marchandises', icon: Truck },
  { label: 'Livraison express', href: '/services/livraison-express', icon: Zap },
  { label: 'Transport de personnes', href: '/services/transport-personnes', icon: Users },
  { label: 'Services corporatifs', href: '/services/services-corporatifs', icon: Building2 },
  { label: "Livraison d'épicerie", href: '/services/livraison-epicerie', icon: ShoppingCart },
  { label: 'Livraison de nourriture', href: '/services/livraison-nourriture', icon: Utensils },
  { label: 'Logistique e-commerce', href: '/services/logistique-ecommerce', icon: Box },
  { label: 'Logistique internationale', href: '/services/logistique-internationale', icon: Globe },
  { label: 'Entreposage', href: '/services/entreposage', icon: Warehouse },
  { label: 'Portefeuille numérique', href: '/services/paiements', icon: Wallet },
];

interface ServicesDropdownProps {
  onItemClick?: () => void;
  mobile?: boolean;
}

const ServicesDropdown: React.FC<ServicesDropdownProps> = ({ onItemClick, mobile = false }) => {
  if (mobile) {
    return (
      <div className="pl-4 flex flex-col space-y-2">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Link
              key={service.href}
              to={service.href}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary py-1.5 transition-colors"
              onClick={onItemClick}
            >
              <Icon className="h-4 w-4 flex-shrink-0" />
              {service.label}
            </Link>
          );
        })}
        <Link
          to="/services"
          className="text-sm font-medium text-primary hover:underline pt-1"
          onClick={onItemClick}
        >
          Voir tous les services →
        </Link>
      </div>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="font-medium text-foreground/80 hover:text-primary transition-colors flex items-center gap-1 outline-none">
        Services
        <ChevronDown className="h-4 w-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="center" className="w-64">
        <DropdownMenuLabel className="text-xs text-muted-foreground uppercase tracking-wider">
          Nos services
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <DropdownMenuItem key={service.href} asChild>
              <Link to={service.href} className="flex items-center gap-2 cursor-pointer">
                <Icon className="h-4 w-4 text-primary" />
                {service.label}
              </Link>
            </DropdownMenuItem>
          );
        })}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link to="/services" className="flex items-center justify-center font-medium text-primary cursor-pointer">
            Voir tous les services
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ServicesDropdown;
