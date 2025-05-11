
import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { formatDate } from '@/utils/dashboardUtils';

interface PaymentWithProfile {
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
}

interface PaymentsTableProps {
  payments: PaymentWithProfile[] | undefined;
  isLoading: boolean;
  searchTerm: string;
}

export const getStatusBadge = (status: string) => {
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

export const PaymentsTable = ({ payments, isLoading, searchTerm }: PaymentsTableProps) => {
  const filteredPayments = payments?.filter(payment => {
    const searchLower = searchTerm.toLowerCase();
    return (
      payment.profile?.full_name?.toLowerCase().includes(searchLower) ||
      payment.payment_method?.toLowerCase().includes(searchLower) ||
      payment.status?.toLowerCase().includes(searchLower) ||
      String(payment.amount).includes(searchTerm)
    );
  });

  return (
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
          {isLoading ? (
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
  );
};
