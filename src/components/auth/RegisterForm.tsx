
import React, { useState } from 'react';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { Eye, EyeOff, Mail, Lock, UserPlus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';

interface RegisterFormProps {
  switchToLogin: () => void;
  handleGoogleLogin: () => Promise<void>;
}

const RegisterForm = ({ switchToLogin, handleGoogleLogin }: RegisterFormProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userRole, setUserRole] = useState<'client' | 'transporteur'>('client');
  
  const { toast } = useToast();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast({
        title: "Erreur",
        description: "Les mots de passe ne correspondent pas",
        variant: "destructive",
      });
      return;
    }
    
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            role: userRole,
          },
          emailRedirectTo: `${window.location.origin}/auth-callback`,
        },
      });
      
      if (error) {
        throw error;
      }
      
      // Créer un profil utilisateur
      if (data.user) {
        // Pour les clients, nous créons simplement un profil
        await supabase.from('profiles').insert({
          id: data.user.id,
          full_name: '',
          phone: '',
        });
        
        // Pour les transporteurs, nous créons également une entrée dans la table drivers
        if (userRole === 'transporteur') {
          await supabase.from('drivers').insert({
            user_id: data.user.id,
            status: 'offline',
            full_name: '',
            phone: '',
            station_id: '00000000-0000-0000-0000-000000000000', // ID temporaire, à mettre à jour plus tard
          });
        }
      }
      
      toast({
        title: "Inscription réussie",
        description: "Veuillez vérifier votre email pour confirmer votre compte",
      });
      
      // Rediriger vers le login pour que l'utilisateur se connecte
      switchToLogin();
    } catch (error: any) {
      toast({
        title: "Erreur d'inscription",
        description: error?.message || "Une erreur est survenue lors de l'inscription",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inscription</CardTitle>
        <CardDescription>
          Créez un compte pour accéder à tous les services ZEMPRO
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleRegister}>
        <CardContent className="space-y-4">
          <div className="relative">
            <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <Input
              type="email"
              placeholder="Email"
              className="pl-10"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Mot de passe"
              className="pl-10 pr-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4 text-red-500" />
              ) : (
                <Eye className="h-4 w-4 text-green-500" />
              )}
            </button>
          </div>
          <div className="relative">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Confirmer le mot de passe"
              className="pl-10"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Button 
              type="button" 
              variant={userRole === 'client' ? 'default' : 'outline'} 
              className={`${userRole === 'client' ? 'bg-zempro-green hover:bg-emerald-600' : ''}`}
              onClick={() => setUserRole('client')}
            >
              Client
            </Button>
            <Button 
              type="button" 
              variant={userRole === 'transporteur' ? 'default' : 'outline'} 
              className={`${userRole === 'transporteur' ? 'bg-zempro-green hover:bg-emerald-600' : ''}`}
              onClick={() => setUserRole('transporteur')}
            >
              Transporteur
            </Button>
          </div>
          
          <Button 
            type="submit" 
            className="w-full bg-zempro-green hover:bg-emerald-600" 
            disabled={isLoading}
          >
            {isLoading ? "Inscription en cours..." : "S'inscrire"}
          </Button>
          
          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-gray-300"></div>
            <span className="flex-shrink mx-4 text-gray-600">ou</span>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
          
          <Button 
            type="button" 
            variant="outline" 
            className="w-full border-gray-300" 
            onClick={handleGoogleLogin}
            disabled={isLoading}
          >
            <img src="https://upload.wikimedia.org/wikipedia/commons/5/53/Google_%22G%22_Logo.svg" alt="Google" className="h-5 w-5 mr-2" />
            Continuer avec Google
          </Button>
        </CardContent>
      </form>
      <CardFooter>
        <p className="text-sm text-center w-full text-gray-600">
          Déjà un compte?{" "}
          <button 
            type="button" 
            className="text-zempro-green hover:text-zempro-red font-medium transition-colors"
            onClick={switchToLogin}
          >
            Connexion
          </button>
        </p>
      </CardFooter>
    </Card>
  );
};

export default RegisterForm;
