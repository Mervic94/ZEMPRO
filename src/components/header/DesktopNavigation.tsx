
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import UserMenu from './UserMenu';

interface DesktopNavigationProps {
  user: any;
  userRole: 'client' | 'transporteur' | 'admin' | null;
  onLogout: () => Promise<void>;
}

const DesktopNavigation: React.FC<DesktopNavigationProps> = ({ user, userRole, onLogout }) => {
  return (
    <nav className="hidden md:flex items-center space-x-8">
      <Link to="/" className="font-medium text-gray-700 hover:text-zempro-green transition-colors">
        Accueil
      </Link>
      <Link to="/about" className="font-medium text-gray-700 hover:text-zempro-green transition-colors">
        À propos
      </Link>
      <Link to="/services" className="font-medium text-gray-700 hover:text-zempro-green transition-colors">
        Services
      </Link>
      <Link to="/contact" className="font-medium text-gray-700 hover:text-zempro-green transition-colors">
        Contact
      </Link>
      
      {user ? (
        <UserMenu userRole={userRole} onLogout={onLogout} />
      ) : (
        <Button asChild className="bg-zempro-green hover:bg-emerald-600">
          <Link to="/auth">Login</Link>
        </Button>
      )}
      
      <Button asChild className="btn-primary">
        <a href="#download">Télécharger l'App</a>
      </Button>
    </nav>
  );
};

export default DesktopNavigation;
