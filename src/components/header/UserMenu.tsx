
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogOut } from 'lucide-react';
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
import { useToast } from '@/components/ui/use-toast';

interface UserMenuProps {
  userRole: 'client' | 'transporteur' | 'admin' | null;
  onLogout: () => Promise<void>;
}

const UserMenu: React.FC<UserMenuProps> = ({ userRole, onLogout }) => {
  const navigate = useNavigate();

  const getDashboardLink = () => {
    if (userRole === 'transporteur') return '/dashboard/transporteur';
    if (userRole === 'admin') return '/admin';
    return '/dashboard/client';
  };

  return (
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
        <DropdownMenuItem onClick={onLogout} className="text-red-500">
          <LogOut className="h-4 w-4 mr-2" /> Se déconnecter
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserMenu;
