import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Search, ArrowUpRight, ArrowDownRight, LineChart } from 'lucide-react';
import { formatDate } from '@/utils/dashboardUtils';

// Define a type for payment data with profile information
type PaymentWithProfile = {
  id: string;
  amount: number | null;
  created_at: string | null;
  payment_method: string | null;
  ride_id: string | null;
  status: string | null;
  user_id: string | null;
  profile?: {
    full_name: string | null;
    phone: string | null;
  } | null;
};

const AdminPayments = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const { data: payments, isLoading: paymentsLoading } = useQuery({
    queryKey: ['admin-payments'],
    queryFn: async () => {
      // First, get all payments
      const { data: paymentsData, error: paymentsError } = await supabase
        .from('payments')
        .select('*')
        .order('created_at', { ascending: false });

      if (paymentsError) throw paymentsError;
      if (!paymentsData) return [];

      // Then, for each payment, fetch the associated profile
      const paymentsWithProfiles: PaymentWithProfile[] = await Promise.all(
        paymentsData.map(async (payment) => {
          if (!payment.user_id) {
            return { ...payment, profile: null };
          }

          const { data: profileData } = await supabase
            .from('profiles')
            .select('full_name, phone')
            .eq('id', payment.user_id)
            .single();
            
          return { 
            ...payment, 
            profile: profileData || null
          };
        })
      );

      return paymentsWithProfiles;
    },
  });

  const { data: paymentsStats } = useQuery({
    queryKey: ['admin-payments-stats'],
    queryFn: async () => {
      const { data: payments } = await supabase
        .from('payments')
        .select('amount, created_at, status');

      if (!payments) return null;

      // Calculer le montant total des paiements
      const totalAmount = payments.reduce((sum, payment) => {
        return sum + Number(payment.amount);
      }, 0);

      // Calculer le montant des paiements du mois en cours
      const now = new Date();
      const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      
      const currentMonthPayments = payments.filter(payment => {
        const paymentDate = new Date(payment.created_at || '');
        return paymentDate >= firstDayOfMonth;
      });
      
      const currentMonthAmount = currentMonthPayments.reduce((sum, payment) => {
        return sum + Number(payment.amount);
      }, 0);

      // Calculer le taux de réussite des paiements
      const successfulPayments = payments.filter(payment => payment.status === 'completed').length;
      const successRate = payments.length > 0 ? (successfulPayments / payments.length) * 100 : 0;

      return {
        totalAmount,
        currentMonthAmount,
        successRate,
        totalCount: payments.length,
        currentMonthCount: currentMonthPayments.length
      };
    }
  });

  const filteredPayments = payments?.filter(payment => {
    const searchLower = searchTerm.toLowerCase();
    return (
      payment.profile?.full_name?.toLowerCase().includes(searchLower) ||
      payment.payment_method?.toLowerCase().includes(searchLower) ||
      payment.status?.toLowerCase().includes(searchLower) ||
      String(payment.amount).includes(searchTerm)
    );
  });

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'completed':
        return <Badge className="bg-green-500">Complété</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-500">En attente</Badge>;
      case 'failed':
        return <Badge className="bg-red-500">Échoué</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Total des revenus</p>
                <h3 className="text-2xl font-bold mt-1">
                  {paymentsStats ? `${Number(paymentsStats.totalAmount).toLocaleString('fr-FR')} FCFA` : <Skeleton className="h-7 w-32" />}
                </h3>
              </div>
              <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
                <ArrowUpRight className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Revenus ce mois</p>
                <h3 className="text-2xl font-bold mt-1">
                  {paymentsStats ? `${Number(paymentsStats.currentMonthAmount).toLocaleString('fr-FR')} FCFA` : <Skeleton className="h-7 w-32" />}
                </h3>
              </div>
              <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
                <LineChart className="h-6 w-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Nombre de transactions</p>
                <h3 className="text-2xl font-bold mt-1">
                  {paymentsStats ? paymentsStats.totalCount.toLocaleString('fr-FR') : <Skeleton className="h-7 w-16" />}
                </h3>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
                <ArrowDownRight className="h-6 w-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="pt-6">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Taux de réussite</p>
                <h3 className="text-2xl font-bold mt-1">
                  {paymentsStats ? `${paymentsStats.successRate.toFixed(1)}%` : <Skeleton className="h-7 w-16" />}
                </h3>
              </div>
              <div className="h-12 w-12 bg-amber-100 rounded-full flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-amber-600">
                  <path d="m12 14 4-4" />
                  <path d="M3.34 19a10 10 0 1 1 17.32 0" />
                </svg>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Historique des paiements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="mb-6 relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-500" />
            <Input 
              placeholder="Rechercher un paiement..." 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Transaction</TableHead>
                  <TableHead>Client</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Méthode</TableHead>
                  <TableHead>Statut</TableHead>
                  <TableHead>Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paymentsLoading ? (
                  Array(5).fill(0).map((_, index) => (
                    <TableRow key={index}>
                      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                      <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                    </TableRow>
                  ))
                ) : filteredPayments && filteredPayments.length > 0 ? (
                  filteredPayments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell className="font-mono text-xs">{payment.id.substring(0, 8)}...</TableCell>
                      <TableCell>{payment.profile?.full_name || "Utilisateur inconnu"}</TableCell>
                      <TableCell className="font-medium">{Number(payment.amount).toLocaleString('fr-FR')} FCFA</TableCell>
                      <TableCell>
                        {payment.payment_method === 'credit_card' ? 'Carte bancaire' : 
                         payment.payment_method === 'mobile_money' ? 'Mobile Money' : 
                         payment.payment_method === 'cash' ? 'Espèces' : 
                         payment.payment_method || 'N/A'}
                      </TableCell>
                      <TableCell>{getStatusBadge(payment.status || 'N/A')}</TableCell>
                      <TableCell>{formatDate(payment.created_at)}</TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center py-8">
                      {searchTerm 
                        ? "Aucun résultat trouvé pour votre recherche" 
                        : "Aucun paiement enregistré"}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminPayments;
