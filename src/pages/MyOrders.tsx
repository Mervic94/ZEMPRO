import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Package, Clock, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const statusMeta: Record<string, { label: string; icon: any; variant: any }> = {
  pending: { label: 'En attente', icon: Clock, variant: 'secondary' },
  paid: { label: 'Payée', icon: CheckCircle2, variant: 'default' },
  failed: { label: 'Échouée', icon: XCircle, variant: 'destructive' },
  cancelled: { label: 'Annulée', icon: XCircle, variant: 'outline' },
};

const MyOrders = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setLoading(false);
      return;
    }
    const fetchOrders = async () => {
      const { data } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });
      setOrders(data || []);
      setLoading(false);
    };
    fetchOrders();

    const channel = supabase
      .channel('orders-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders', filter: `user_id=eq.${user.id}` },
        () => fetchOrders()
      )
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [user]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="p-8 space-y-4">
            <Package className="h-16 w-16 mx-auto text-muted-foreground" />
            <h1 className="text-2xl font-bold">Connectez-vous</h1>
            <p className="text-muted-foreground">Vous devez être connecté pour voir vos commandes.</p>
            <Button asChild><Link to="/auth">Se connecter</Link></Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-2 text-foreground">Mes commandes</h1>
        <p className="text-muted-foreground mb-8">Suivez le statut de vos commandes en temps réel.</p>

        {loading ? (
          <div className="flex justify-center py-20"><div className="animate-spin h-10 w-10 border-2 border-primary border-t-transparent rounded-full" /></div>
        ) : orders.length === 0 ? (
          <Card><CardContent className="p-12 text-center space-y-4">
            <Package className="h-16 w-16 mx-auto text-muted-foreground" />
            <p className="text-muted-foreground">Aucune commande pour le moment.</p>
            <Button asChild><Link to="/boutique">Découvrir la boutique<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </CardContent></Card>
        ) : (
          <div className="space-y-4">
            {orders.map((o) => {
              const meta = statusMeta[o.payment_status] || statusMeta.pending;
              const Icon = meta.icon;
              return (
                <Card key={o.id} className="hover:shadow-md transition-shadow animate-fade-in">
                  <CardHeader className="flex flex-row items-start justify-between gap-4 pb-3">
                    <div>
                      <CardTitle className="text-lg">{o.service_name}</CardTitle>
                      <p className="text-xs text-muted-foreground mt-1">#{o.id.slice(0, 8)} • {new Date(o.created_at).toLocaleString('fr-FR')}</p>
                    </div>
                    <Badge variant={meta.variant} className="flex items-center gap-1"><Icon className="h-3 w-3" />{meta.label}</Badge>
                  </CardHeader>
                  <CardContent className="text-sm space-y-1 text-muted-foreground">
                    <div className="flex justify-between"><span>De → Vers</span><span className="text-foreground truncate max-w-[60%] text-right">{o.pickup_address} → {o.delivery_address}</span></div>
                    <div className="flex justify-between"><span>Paiement</span><span className="text-foreground capitalize">{o.payment_method}</span></div>
                    <div className="flex justify-between pt-2 border-t border-border mt-2">
                      <span>Total</span>
                      <span className="font-bold text-primary">{Number(o.total_amount).toLocaleString('fr-FR')} {o.currency}</span>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyOrders;
