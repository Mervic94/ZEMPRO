
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from "@/components/ui/button";
import logoImage from '@/assets/logo.png';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container-custom flex justify-between items-center py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img src={logoImage} alt="ZEMPRO Logo" className="h-10 mr-2" />
        </Link>

        {/* Desktop Navigation */}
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
          <Button asChild className="btn-primary">
            <a href="#download">Télécharger l'App</a>
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-700 focus:outline-none"
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="container-custom py-4 flex flex-col space-y-4">
            <Link 
              to="/" 
              className="font-medium text-gray-700 hover:text-zempro-green py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Accueil
            </Link>
            <Link 
              to="/about" 
              className="font-medium text-gray-700 hover:text-zempro-green py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              À propos
            </Link>
            <Link 
              to="/services" 
              className="font-medium text-gray-700 hover:text-zempro-green py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Services
            </Link>
            <Link 
              to="/contact" 
              className="font-medium text-gray-700 hover:text-zempro-green py-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>
            <Button className="btn-primary w-full" asChild>
              <a href="#download">Télécharger l'App</a>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
