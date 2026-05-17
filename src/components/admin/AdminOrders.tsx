import React, { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from '@/components/ui/table';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select';
import { formatDate } from '@/utils/dashboardUtils';

const paymentStatusBadge = (status: string) => {
  const map: Record<string, string> = {
    paid: 'bg-green-500',
    pending: 'bg-yellow-500',
    failed: 'bg-red-500',
    cancelled: 'bg-gray-500',
  };
  return <Badge className={map[status] || 'bg-gray-400'}>{status}</Badge>;
};

const orderStatusBadge = (status: string) => {
  const map: Record<string, string> = {
    confirmed: 'bg-green-500',
    pending: 'bg-yellow-500',
    cancelled: 'bg-red-500',
    delivered: 'bg-blue-500',
  };
  return <Badge className={map[status] || 'bg-gray-400'}>{status}</Badge>;
};

const AdminOrders: React.FC = () => {
  const [search, setSearch] = useState('');
  const [paymentFilter, setPaymentFilter] = useState<string>('all');
  const [orderFilter, setOrderFilter] = useState<string>('all');
  const [methodFilter, setMethodFilter] = useState<string>('all');

  const { data: orders, isLoading } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(500);
      if (error) throw error;
      return data;
    },
  });

  const filtered = useMemo(() => {
    return (orders || []).filter((o: any) => {
      if (paymentFilter !== 'all' && o.payment_status !== paymentFilter) return false;
      if (orderFilter !== 'all' && o.order_status !== orderFilter) return false;
      if (methodFilter !== 'all' && o.payment_method !== methodFilter) return false;
      if (search) {
        const s = search.toLowerCase();
        return (
          o.full_name?.toLowerCase().includes(s) ||
          o.email?.toLowerCase().includes(s) ||
          o.phone?.toLowerCase().includes(s) ||
          o.service_name?.toLowerCase().includes(s) ||
          o.fedapay_reference?.toLowerCase().includes(s) ||
          o.id?.toLowerCase().includes(s)
        );
      }
      return true;
    });
  }, [orders, search, paymentFilter, orderFilter, methodFilter]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Toutes les commandes ({filtered.length})</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-4">
          <Input
            placeholder="Rechercher (nom, email, réf, service)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <Select value={paymentFilter} onValueChange={setPaymentFilter}>
            <SelectTrigger><SelectValue placeholder="Paiement" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous paiements</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
              <SelectItem value="paid">Payé</SelectItem>
              <SelectItem value="failed">Échoué</SelectItem>
              <SelectItem value="cancelled">Annulé</SelectItem>
            </SelectContent>
          </Select>
          <Select value={orderFilter} onValueChange={setOrderFilter}>
            <SelectTrigger><SelectValue placeholder="Statut commande" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Tous statuts</SelectItem>
              <SelectItem value="pending">En attente</SelectItem>
              <SelectItem value="confirmed">Confirmée</SelectItem>
              <SelectItem value="delivered">Livrée</SelectItem>
              <SelectItem value="cancelled">Annulée</SelectItem>
            </SelectContent>
          </Select>
          <Select value={methodFilter} onValueChange={setMethodFilter}>
            <SelectTrigger><SelectValue placeholder="Méthode" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Toutes méthodes</SelectItem>
              <SelectItem value="mobile">Mobile Money</SelectItem>
              <SelectItem value="card">Carte</SelectItem>
              <SelectItem value="cash">Espèces</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Méthode</TableHead>
                <TableHead>Paiement</TableHead>
                <TableHead>Commande</TableHead>
                <TableHead>Réf FedaPay</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array(6).fill(0).map((_, i) => (
                  <TableRow key={i}>
                    {Array(8).fill(0).map((_, j) => (
                      <TableCell key={j}><Skeleton className="h-5 w-20" /></TableCell>
                    ))}
                  </TableRow>
                ))
              ) : filtered.length > 0 ? (
                filtered.map((o: any) => (
                  <TableRow key={o.id}>
                    <TableCell className="text-xs">{formatDate(o.created_at)}</TableCell>
                    <TableCell>
                      <div className="font-medium">{o.full_name}</div>
                      <div className="text-xs text-muted-foreground">{o.email}</div>
                      <div className="text-xs text-muted-foreground">{o.phone}</div>
                    </TableCell>
                    <TableCell>{o.service_name}</TableCell>
                    <TableCell className="font-medium">
                      {Number(o.total_amount).toLocaleString('fr-FR')} {o.currency}
                    </TableCell>
                    <TableCell className="capitalize">{o.payment_method}</TableCell>
                    <TableCell>{paymentStatusBadge(o.payment_status)}</TableCell>
                    <TableCell>{orderStatusBadge(o.order_status)}</TableCell>
                    <TableCell className="font-mono text-xs">
                      {o.fedapay_reference || '—'}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={8} className="text-center py-8 text-muted-foreground">
                    Aucune commande trouvée
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
};

export default AdminOrders;
