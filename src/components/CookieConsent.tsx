
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

const CookieConsent = () => {
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    // Vérifier si l'utilisateur a déjà fait un choix
    const cookieConsent = localStorage.getItem('zempro-cookie-consent');
    if (!cookieConsent) {
      // Si pas de choix préalable, afficher la bannière après un court délai
      const timer = setTimeout(() => {
        setShowBanner(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('zempro-cookie-consent', 'accepted');
    setShowBanner(false);
    // Ici, on pourrait activer tous les cookies
  };

  const handleRefuse = () => {
    localStorage.setItem('zempro-cookie-consent', 'refused');
    setShowBanner(false);
    // Ici, on ne garderait que les cookies essentiels
  };

  if (!showBanner) {
    return null;
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white shadow-lg z-50 border-t border-border">
      <div className="container-custom py-4 px-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex-grow pr-8 relative">
            <button 
              onClick={() => setShowBanner(false)}
              className="absolute -right-2 top-0 p-1 rounded-full hover:bg-accent md:hidden"
              aria-label="Fermer"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-lg font-semibold mb-1">Nous respectons votre vie privée</h3>
            <p className="text-muted-foreground text-sm md:text-base">
              Nous utilisons des cookies pour améliorer votre expérience, analyser le trafic du site et personnaliser le contenu.
              En cliquant sur "Accepter", vous consentez à notre utilisation des cookies. Pour en savoir plus, consultez notre{' '}
              <Link to="/cookies" className="text-primary hover:underline font-semibold">
                politique en matière de cookies
              </Link>.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 md:gap-3 self-end md:self-center">
            <Button
              variant="outline"
              onClick={handleRefuse}
              className="text-muted-foreground border-border hover:bg-accent"
            >
              Refuser
            </Button>
            <Button
              onClick={handleAccept}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              Accepter
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
