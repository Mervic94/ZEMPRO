
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/components/ui/use-toast';
import { formatDate } from '@/utils/dashboardUtils';

const ClientPayments = () => {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('mtn_money');
  const [rechargeAmount, setRechargeAmount] = useState('');
  const [isWalletDialogOpen, setIsWalletDialogOpen] = useState(false);
  
  // Fetcher pour les paiements
  const { data: payments, isLoading: paymentsLoading } = useQuery({
    queryKey: ['payments'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('payments')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(10);
      
      if (error) throw error;
      return data || [];
    },
  });

  // Recharger le portefeuille
  const handleRechargeWallet = () => {
    const amount = parseFloat(rechargeAmount);
    if (!amount || amount <= 0) {
      toast({
        title: "Erreur",
        description: "Veuillez entrer un montant valide.",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Rechargement en cours",
      description: `Redirection vers ${selectedPaymentMethod} pour un rechargement de ${amount} FCFA...`,
    });

    // Simuler un rechargement réussi après un délai
    setTimeout(() => {
      toast({
        title: "Rechargement réussi",
        description: `Votre portefeuille a été rechargé de ${amount} FCFA.`,
      });
      setIsWalletDialogOpen(false);
      setRechargeAmount('');
    }, 2000);
  };

  return (
    <>
      <Card className="mb-8">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <CardTitle>Mon portefeuille</CardTitle>
            <Dialog open={isWalletDialogOpen} onOpenChange={setIsWalletDialogOpen}>
              <DialogTrigger asChild>
                <Button>Recharger mon portefeuille</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Recharger mon portefeuille</DialogTitle>
                  <DialogDescription>
                    Choisissez votre méthode de paiement et entrez le montant à recharger.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Méthode de paiement</label>
                    <Select value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
                      <SelectTrigger>
                        <SelectValue placeholder="Choisir une méthode de paiement" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mtn_money">MTN Mobile Money</SelectItem>
                        <SelectItem value="moov_money">Moov Money</SelectItem>
                        <SelectItem value="celtiis_cash">Celtiis Cash</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Montant (FCFA)</label>
                    <Input 
                      type="number" 
                      placeholder="Entrez le montant" 
                      value={rechargeAmount}
                      onChange={(e) => setRechargeAmount(e.target.value)}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsWalletDialogOpen(false)}>Annuler</Button>
                  <Button onClick={handleRechargeWallet}>Procéder au paiement</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
          <CardDescription>
            Solde actuel: <span className="font-bold">25 000 FCFA</span>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center">
                    <img src="/placeholder.svg" alt="MTN Money" className="w-5 h-5 mr-2" />
                    MTN Mobile Money
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full" onClick={() => {
                    setSelectedPaymentMethod('mtn_money');
                    setIsWalletDialogOpen(true);
                  }}>Recharger</Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center">
                    <img src="/placeholder.svg" alt="Moov Money" className="w-5 h-5 mr-2" />
                    Moov Money
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full" onClick={() => {
                    setSelectedPaymentMethod('moov_money');
                    setIsWalletDialogOpen(true);
                  }}>Recharger</Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium flex items-center">
                    <img src="/placeholder.svg" alt="Celtiis Cash" className="w-5 h-5 mr-2" />
                    Celtiis Cash
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" className="w-full" onClick={() => {
                    setSelectedPaymentMethod('celtiis_cash');
                    setIsWalletDialogOpen(true);
                  }}>Recharger</Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Historique des paiements</CardTitle>
        </CardHeader>
        <CardContent>
          {paymentsLoading ? (
            <div className="space-y-2">
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
              <Skeleton className="h-12 w-full" />
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Montant</TableHead>
                  <TableHead>Méthode</TableHead>
                  <TableHead>Statut</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {payments && payments.length > 0 ? (
                  payments.map((payment) => (
                    <TableRow key={payment.id}>
                      <TableCell>{formatDate(payment.created_at)}</TableCell>
                      <TableCell className="font-medium">
                        {Number(payment.amount).toLocaleString('fr-FR')} FCFA
                      </TableCell>
                      <TableCell>{payment.payment_method || "N/A"}</TableCell>
                      <TableCell>
                        <span className="px-2 py-1 rounded-full bg-green-100 text-green-800 text-xs">
                          {payment.status}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                      Aucun paiement effectué
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </>
  );
};

export default ClientPayments;
