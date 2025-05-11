
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { PaymentsTable } from './payments/PaymentsTable';
import { PaymentsStats } from './payments/PaymentsStats';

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
            .maybeSingle();
            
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
        return sum + Number(payment.amount || 0);
      }, 0);

      // Calculer le montant des paiements du mois en cours
      const now = new Date();
      const firstDayOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      
      const currentMonthPayments = payments.filter(payment => {
        const paymentDate = new Date(payment.created_at || '');
        return paymentDate >= firstDayOfMonth;
      });
      
      const currentMonthAmount = currentMonthPayments.reduce((sum, payment) => {
        return sum + Number(payment.amount || 0);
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

  return (
    <div className="space-y-6">
      <PaymentsStats stats={paymentsStats} />
      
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
          
          <PaymentsTable 
            payments={payments}
            isLoading={paymentsLoading}
            searchTerm={searchTerm}
          />
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminPayments;
