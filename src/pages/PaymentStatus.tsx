import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { CheckCircle2, XCircle, Clock, ArrowRight, Home } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const PaymentStatus = () => {
  const [params] = useSearchParams();
  const orderId = params.get('order_id');
  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!orderId) {
      setLoading(false);
      return;
    }

    const fetchOrder = async () => {
      const { data } = await supabase.from('orders').select('*').eq('id', orderId).maybeSingle();
      setOrder(data);
      setLoading(false);
    };
    fetchOrder();

    // Realtime: listen for status changes from webhook
    const channel = supabase
      .channel(`order-${orderId}`)
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'orders', filter: `id=eq.${orderId}` },
        (payload) => setOrder(payload.new)
      )
      .subscribe();

    // Poll fallback every 5s
    const interval = setInterval(fetchOrder, 5000);

    return () => {
      supabase.removeChannel(channel);
      clearInterval(interval);
    };
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin h-10 w-10 border-2 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-8 text-center space-y-4">
            <XCircle className="h-16 w-16 text-destructive mx-auto" />
            <h1 className="text-2xl font-bold">Commande introuvable</h1>
            <Button asChild><Link to="/boutique">Retour à la boutique</Link></Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const status = order.payment_status as string;
  const config = {
    paid: { icon: CheckCircle2, color: 'text-green-500', title: 'Paiement confirmé !', desc: 'Votre commande a été enregistrée et sera traitée sous peu.' },
    pending: { icon: Clock, color: 'text-yellow-500', title: 'Paiement en attente', desc: 'Nous attendons la confirmation de votre paiement. Cette page se met à jour automatiquement.' },
    failed: { icon: XCircle, color: 'text-destructive', title: 'Paiement échoué', desc: 'Votre paiement n\'a pas abouti. Veuillez réessayer.' },
    cancelled: { icon: XCircle, color: 'text-muted-foreground', title: 'Paiement annulé', desc: 'La transaction a été annulée.' },
  }[status] || { icon: Clock, color: 'text-muted-foreground', title: 'Statut inconnu', desc: '' };

  const Icon = config.icon;

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
      <Card className="max-w-lg w-full animate-fade-in shadow-lg">
        <CardHeader className="text-center">
          <Icon className={`h-20 w-20 mx-auto ${config.color} ${status === 'pending' ? 'animate-pulse' : ''}`} />
          <CardTitle className="text-2xl mt-4">{config.title}</CardTitle>
          <p className="text-muted-foreground mt-2">{config.desc}</p>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted/50 rounded-lg p-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Service</span><span className="font-medium">{order.service_name}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Montant</span><span className="font-bold text-primary">{Number(order.total_amount).toLocaleString('fr-FR')} {order.currency}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Référence</span><span className="font-mono text-xs">{order.id.slice(0, 8)}</span></div>
          </div>
          <div className="flex gap-2">
            <Button asChild variant="outline" className="flex-1"><Link to="/"><Home className="mr-2 h-4 w-4" />Accueil</Link></Button>
            <Button asChild className="flex-1"><Link to="/mes-commandes">Mes commandes<ArrowRight className="ml-2 h-4 w-4" /></Link></Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default PaymentStatus;
