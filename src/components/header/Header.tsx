
import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import Logo from '@/components/Logo';
import { useAuthStatus } from './useAuthStatus';
import DesktopNavigation from './DesktopNavigation';
import MobileMenu from './MobileMenu';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [{ user, userRole }, handleLogout] = useAuthStatus();
  const { toast } = useToast();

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
        <Logo />

        {/* Desktop Navigation */}
        <DesktopNavigation 
          user={user}
          userRole={userRole}
          onLogout={handleLogoutWithToast}
        />

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-muted-foreground focus:outline-none"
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
