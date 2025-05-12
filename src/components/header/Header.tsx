
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import logoImage from '@/assets/logo.png';
import { useAuthStatus } from './useAuthStatus';
import DesktopNavigation from './DesktopNavigation';
import MobileMenu from './MobileMenu';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [{ user, userRole }, handleLogout] = useAuthStatus();
  const { toast } = useToast();
  const navigate = useNavigate();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogoutWithToast = async () => {
    await handleLogout();
    
    toast({
      title: "Déconnexion réussie",
      description: "Vous avez été déconnecté avec succès",
    });
    
    navigate('/');
  };

  const getDashboardLink = () => {
    if (userRole === 'transporteur') return '/dashboard/transporteur';
    if (userRole === 'admin') return '/admin';
    return '/dashboard/client';
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom flex justify-between items-center py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src={logoImage} alt="ZEMPRO Logo" className="h-10" />
        </Link>

        {/* Desktop Navigation */}
        <DesktopNavigation 
          user={user}
          userRole={userRole}
          onLogout={handleLogoutWithToast}
        />

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        user={user}
        userRole={userRole}
        getDashboardLink={getDashboardLink}
        handleLogout={handleLogoutWithToast}
        onMenuItemClick={closeMobileMenu}
      />
    </header>
  );
};

export default Header;
