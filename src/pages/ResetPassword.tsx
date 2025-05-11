
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
import { Mail, ArrowLeft } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/integrations/supabase/client';

const ResetPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      console.log("Tentative de réinitialisation du mot de passe pour:", email);
      
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/update-password`,
      });
      
      if (error) {
        console.error("Erreur de réinitialisation:", error);
        throw error;
      }
      
      console.log("Email de réinitialisation envoyé avec succès");
      setIsSubmitted(true);
      toast({
        title: "Email envoyé",
        description: "Consultez votre boîte de réception pour réinitialiser votre mot de passe",
      });
    } catch (error: any) {
      console.error("Erreur complète:", error);
      toast({
        title: "Erreur",
        description: error?.message || "Une erreur est survenue lors de l'envoi du mail",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow bg-gray-50 py-16">
        <div className="container-custom max-w-md">
          <Card>
            <CardHeader>
              <CardTitle>Réinitialisation du mot de passe</CardTitle>
              <CardDescription>
                Entrez votre adresse e-mail pour recevoir un lien de réinitialisation
              </CardDescription>
            </CardHeader>
            
            {isSubmitted ? (
              <CardContent className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded p-4 text-green-800">
                  <p className="text-center">
                    Un email de réinitialisation a été envoyé à <strong>{email}</strong>.
                    Veuillez vérifier votre boîte de réception et suivre les instructions.
                  </p>
                </div>
                <Button 
                  className="w-full bg-zempro-green hover:bg-emerald-600"
                  onClick={() => navigate('/auth')}
                >
                  Retour à la page de connexion
                </Button>
              </CardContent>
            ) : (
              <form onSubmit={handleResetPassword}>
                <CardContent className="space-y-4">
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
                    <Input
                      type="email"
                      placeholder="Adresse email"
                      className="pl-10"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full bg-zempro-green hover:bg-emerald-600" 
                    disabled={isLoading}
                  >
                    {isLoading ? "Envoi en cours..." : "Envoyer le lien de réinitialisation"}
                  </Button>
                </CardContent>
              </form>
            )}
            
            <CardFooter>
              <Link 
                to="/auth" 
                className="text-sm text-zempro-green hover:text-zempro-red transition-colors flex items-center justify-center w-full"
              >
                <ArrowLeft className="h-4 w-4 mr-2" /> Retour à la page de connexion
              </Link>
            </CardFooter>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ResetPassword;
