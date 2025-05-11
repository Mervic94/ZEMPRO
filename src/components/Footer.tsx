
import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-zempro-darkGray text-white pt-16 pb-8">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <Link to="/" className="flex items-center mb-6">
              <span className="text-2xl font-bold text-white">ZEM<span className="text-zempro-gold">PRO</span></span>
            </Link>
            <p className="text-gray-300 mb-6">
              Transformez votre logistique avec notre plateforme intégrée de transport et livraison.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 rounded-full bg-gray-700 hover:bg-zempro-green flex items-center justify-center transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-gray-700 hover:bg-zempro-green flex items-center justify-center transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 rounded-full bg-gray-700 hover:bg-zempro-green flex items-center justify-center transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Liens rapides</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="text-gray-300 hover:text-zempro-red transition-colors">Accueil</Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 hover:text-zempro-red transition-colors">À propos</Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 hover:text-zempro-red transition-colors">Services</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-zempro-red transition-colors">Contact</Link>
              </li>
              <li>
                <Link to="/tarifs" className="text-gray-300 hover:text-zempro-red transition-colors">Tarifs</Link>
              </li>
              <li>
                <Link to="/faq" className="text-gray-300 hover:text-zempro-red transition-colors">FAQ</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Services</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/services/transport-marchandises" className="text-gray-300 hover:text-zempro-red transition-colors">Transport de marchandises</Link>
              </li>
              <li>
                <Link to="/services/livraison-express" className="text-gray-300 hover:text-zempro-red transition-colors">Livraison express</Link>
              </li>
              <li>
                <Link to="/services/transport-personnes" className="text-gray-300 hover:text-zempro-red transition-colors">Transport de personnes</Link>
              </li>
              <li>
                <Link to="/services/services-corporatifs" className="text-gray-300 hover:text-zempro-red transition-colors">Services corporatifs</Link>
              </li>
              <li>
                <Link to="/services/entreposage" className="text-gray-300 hover:text-zempro-red transition-colors">Entreposage</Link>
              </li>
              <li>
                <Link to="/services/logistique-internationale" className="text-gray-300 hover:text-zempro-red transition-colors">Logistique internationale</Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 text-zempro-gold mr-3 flex-shrink-0 mt-0.5" />
                <span className="text-gray-300">Rue 18 Avenue Amazone, Cotonou, Bénin</span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 text-zempro-gold mr-3 flex-shrink-0" />
                <span className="text-gray-300">+229 01 681 226 50</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 text-zempro-gold mr-3 flex-shrink-0" />
                <span className="text-gray-300">contact@zempro.com</span>
              </li>
            </ul>
          </div>
        </div>
        
        <hr className="border-gray-700 mb-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} ZEMPRO. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            <Link to="/conditions-utilisation" className="text-gray-400 hover:text-zempro-red text-sm transition-colors">
              Conditions d'utilisation
            </Link>
            <Link to="/confidentialite" className="text-gray-400 hover:text-zempro-red text-sm transition-colors">
              Politique de confidentialité
            </Link>
            <Link to="/cookies" className="text-gray-400 hover:text-zempro-red text-sm transition-colors">
              Cookies
            </Link>
            <Link to="/mentions-legales" className="text-gray-400 hover:text-zempro-red text-sm transition-colors">
              Mentions légales
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
