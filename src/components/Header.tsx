
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { supabase } from '@/integrations/supabase/client';
import logoImage from '@/assets/logo.png';
import { useToast } from '@/components/ui/use-toast';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [userRole, setUserRole] = useState<'client' | 'transporteur' | 'admin' | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    // Vérifier si l'utilisateur est déjà connecté
    const checkSession = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (session) {
        setUser(session.user);
        
        // Vérifier si l'utilisateur est un transporteur
        const { data: transporteur } = await supabase
          .from('drivers')
          .select('id')
          .eq('user_id', session.user.id)
          .single();
        
        if (transporteur) {
          setUserRole('transporteur');
        } else {
          // Par défaut, c'est un client
          setUserRole('client');
        }
      }
    };
    
    checkSession();
    
    // Abonnement aux changements d'authentification
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === 'SIGNED_IN' && session) {
          setUser(session.user);
          
          // Vérifier le rôle immédiatement après la connexion
          setTimeout(async () => {
            if (!session.user) return;
            
            const { data: transporteur } = await supabase
              .from('drivers')
              .select('id')
              .eq('user_id', session.user.id)
              .single();
            
            if (transporteur) {
              setUserRole('transporteur');
            } else {
              setUserRole('client');
            }
          }, 0);
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
          setUserRole(null);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setUserRole(null);
    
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
          
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="border-zempro-green text-zempro-green hover:text-zempro-green/90 hover:bg-zempro-green/10">
                  <User className="h-4 w-4 mr-2" /> Mon compte
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56">
                <DropdownMenuLabel>Mon compte</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate(getDashboardLink())}>
                  Tableau de bord
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate('/shop')}>
                  Boutique
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-500">
                  <LogOut className="h-4 w-4 mr-2" /> Se déconnecter
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <Button asChild className="bg-zempro-green hover:bg-emerald-600">
              <Link to="/auth">Connexion / Inscription</Link>
            </Button>
          )}
          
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
            
            {user ? (
              <>
                <Link 
                  to={getDashboardLink()} 
                  className="font-medium text-gray-700 hover:text-zempro-green py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Tableau de bord
                </Link>
                <button 
                  className="font-medium text-red-600 text-left hover:text-red-700 py-2"
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                >
                  Se déconnecter
                </button>
              </>
            ) : (
              <Button className="w-full bg-zempro-green hover:bg-emerald-600" asChild>
                <Link 
                  to="/auth"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Connexion / Inscription
                </Link>
              </Button>
            )}
            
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
