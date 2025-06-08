
import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/components/ui/use-toast';

interface PaymentData {
  amount: number;
  payment_method: 'orange_money' | 'mtn_money' | 'moov_money' | 'card' | 'cash';
  phone_number?: string;
  ride_id?: string;
  delivery_id?: string;
}

export const usePayments = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isProcessing, setIsProcessing] = useState(false);

  // Récupérer l'historique des transactions
  const { data: transactions, isLoading } = useQuery({
    queryKey: ['transactions', user?.id],
    queryFn: async () => {
      if (!user) return [];
      
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });

  // Initier un paiement
  const initiatePayment = useMutation({
    mutationFn: async (paymentData: PaymentData) => {
      if (!user) throw new Error('User not authenticated');

      setIsProcessing(true);

      // Créer la transaction en base
      const { data: transaction, error } = await supabase
        .from('transactions')
        .insert({
          user_id: user.id,
          amount: paymentData.amount,
          payment_method: paymentData.payment_method,
          phone_number: paymentData.phone_number,
          ride_id: paymentData.ride_id,
          delivery_id: paymentData.delivery_id,
          status: 'pending',
        })
        .select()
        .single();

      if (error) throw error;

      // Simuler l'appel à l'API de paiement mobile
      if (['orange_money', 'mtn_money', 'moov_money'].includes(paymentData.payment_method)) {
        // Ici on appellerait l'API réelle du provider
        // Pour la démo, on simule un succès après 3 secondes
        await new Promise(resolve => setTimeout(resolve, 3000));
        
        // Marquer comme réussi
        const { data: updatedTransaction, error: updateError } = await supabase
          .from('transactions')
          .update({ 
            status: 'completed',
            completed_at: new Date().toISOString(),
            provider_transaction_id: `${paymentData.payment_method}_${Date.now()}`,
          })
          .eq('id', transaction.id)
          .select()
          .single();

        if (updateError) throw updateError;
        return updatedTransaction;
      }

      return transaction;
    },
    onSuccess: (data) => {
      toast({
        title: "Paiement réussi",
        description: `Paiement de ${data.amount.toLocaleString()} FCFA effectué avec succès`,
      });
      setIsProcessing(false);
    },
    onError: (error) => {
      toast({
        title: "Erreur de paiement",
        description: "Le paiement a échoué. Veuillez réessayer.",
        variant: "destructive",
      });
      setIsProcessing(false);
      console.error('Payment error:', error);
    },
  });

  return {
    transactions,
    isLoading,
    isProcessing,
    initiatePayment: initiatePayment.mutate,
    isPending: initiatePayment.isPending,
  };
};
