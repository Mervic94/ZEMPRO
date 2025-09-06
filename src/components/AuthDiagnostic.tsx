import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/integrations/supabase/client';
import { CheckCircle, XCircle, Loader, Smartphone, Chrome } from 'lucide-react';

const AuthDiagnostic = () => {
  const [diagnostics, setDiagnostics] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const runDiagnostics = async () => {
    setLoading(true);
    const results: any = {};

    try {
      // Test 1: Vérifier la session Supabase
      const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
      results.session = { 
        success: !sessionError && sessionData, 
        message: sessionError ? sessionError.message : 'Session Supabase OK',
        details: sessionData?.session ? 'Utilisateur connecté' : 'Aucune session active'
      };

      // Test 2: Tester la configuration OAuth Google
      try {
        const { error: oauthError } = await supabase.auth.signInWithOAuth({
          provider: 'google',
          options: {
            redirectTo: `${window.location.origin}/auth-callback`,
            skipBrowserRedirect: true // Pour éviter la redirection pendant le test
          },
        });
        
        results.googleOAuth = {
          success: !oauthError,
          message: oauthError ? `Erreur OAuth: ${oauthError.message}` : 'Configuration Google OAuth OK'
        };
      } catch (error: any) {
        results.googleOAuth = {
          success: false,
          message: `Erreur OAuth: ${error.message}`
        };
      }

      // Test 3: Vérifier si on est sur mobile
      const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      results.mobile = {
        success: true,
        message: isMobile ? 'Application détectée sur mobile' : 'Application sur desktop',
        details: navigator.userAgent
      };

      // Test 4: Vérifier PWA
      const isStandalone = window.matchMedia('(display-mode: standalone)').matches;
      const isPWA = (window.navigator as any).standalone || isStandalone;
      results.pwa = {
        success: true,
        message: isPWA ? 'PWA installée' : 'PWA non installée',
        details: `Standalone: ${isStandalone}`
      };

      // Test 5: Vérifier la connectivité
      results.connectivity = {
        success: navigator.onLine,
        message: navigator.onLine ? 'Connexion internet active' : 'Pas de connexion internet'
      };

    } catch (error: any) {
      results.global = {
        success: false,
        message: `Erreur générale: ${error.message}`
      };
    }

    setDiagnostics(results);
    setLoading(false);

    // Afficher le résumé
    const passedTests = Object.values(results).filter((r: any) => r.success).length;
    const totalTests = Object.keys(results).length;
    
    toast({
      title: "Diagnostic terminé",
      description: `${passedTests}/${totalTests} tests réussis`,
      variant: passedTests === totalTests ? "default" : "destructive"
    });
  };

  const testGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth-callback`,
        },
      });
      
      if (error) {
        toast({
          title: "Erreur d'authentification Google",
          description: error.message,
          variant: "destructive"
        });
      }
    } catch (error: any) {
      toast({
        title: "Erreur lors du test Google",
        description: error.message,
        variant: "destructive"
      });
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Smartphone className="h-5 w-5" />
          Diagnostic d'Authentification ZEMPRO
        </CardTitle>
        <CardDescription>
          Vérifiez le fonctionnement de l'authentification Gmail et de la compatibilité mobile
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Button onClick={runDiagnostics} disabled={loading} className="flex-1">
            {loading ? <Loader className="h-4 w-4 animate-spin mr-2" /> : null}
            Lancer le diagnostic
          </Button>
          <Button onClick={testGoogleLogin} variant="outline" className="flex-1">
            <Chrome className="h-4 w-4 mr-2" />
            Tester Google Login
          </Button>
        </div>

        {Object.keys(diagnostics).length > 0 && (
          <div className="space-y-3 mt-6">
            <h3 className="font-semibold">Résultats du diagnostic:</h3>
            {Object.entries(diagnostics).map(([key, result]: [string, any]) => (
              <div key={key} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                {result.success ? (
                  <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 mt-0.5" />
                )}
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <Badge variant={result.success ? "default" : "destructive"}>
                      {key.toUpperCase()}
                    </Badge>
                  </div>
                  <p className="text-sm mt-1">{result.message}</p>
                  {result.details && (
                    <p className="text-xs text-gray-500 mt-1">{result.details}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default AuthDiagnostic;