
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { ChevronDown } from 'lucide-react';
import ServicesDropdown from './ServicesDropdown';

interface MobileMenuProps {
  isOpen: boolean;
  user: any;
  userRole: 'client' | 'transporteur' | 'admin' | null;
  getDashboardLink: () => string;
  handleLogout: () => Promise<void>;
  onMenuItemClick: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ 
  isOpen, 
  user, 
  userRole, 
  getDashboardLink, 
  handleLogout,
  onMenuItemClick 
}) => {
  if (!isOpen) return null;

  return (
    <div className="md:hidden bg-background border-t border-border">
      <div className="container-custom py-4 flex flex-col space-y-4">
        <Link 
          to="/" 
          className="font-medium text-foreground/80 hover:text-primary py-2"
          onClick={onMenuItemClick}
        >
          Accueil
        </Link>
        <Link 
          to="/about" 
          className="font-medium text-foreground/80 hover:text-primary py-2"
          onClick={onMenuItemClick}
        >
          À propos
        </Link>
        <div>
          <button
            className="font-medium text-foreground/80 hover:text-primary py-2 flex items-center gap-1 w-full"
            onClick={() => {
              const el = document.getElementById('mobile-services-submenu');
              if (el) el.classList.toggle('hidden');
            }}
          >
            Services
            <ChevronDown className="h-4 w-4" />
          </button>
          <div id="mobile-services-submenu" className="hidden">
            <ServicesDropdown mobile onItemClick={onMenuItemClick} />
          </div>
        </div>
        <Link 
          to="/contact" 
          className="font-medium text-foreground/80 hover:text-primary py-2"
          onClick={onMenuItemClick}
        >
          Contact
        </Link>
        
        {user ? (
          <>
            <Link 
              to={getDashboardLink()} 
              className="font-medium text-foreground/80 hover:text-primary py-2"
              onClick={onMenuItemClick}
            >
              Tableau de bord
            </Link>
            <button 
              className="font-medium text-destructive text-left hover:text-destructive/80 py-2"
              onClick={() => {
                handleLogout();
                onMenuItemClick();
              }}
            >
              Se déconnecter
            </button>
          </>
        ) : (
          <Button className="w-full bg-zempro-green hover:bg-emerald-600" asChild>
            <Link 
              to="/auth"
              onClick={onMenuItemClick}
            >
              Login
            </Link>
          </Button>
        )}
        
        <Button className="btn-primary w-full" asChild>
          <a href="#download" onClick={onMenuItemClick}>Télécharger l'App</a>
        </Button>
      </div>
    </div>
  );
};

export default MobileMenu;
