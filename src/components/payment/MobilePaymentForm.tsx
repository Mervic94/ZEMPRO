
import React, { useState } from 'react';
import { CreditCard, Smartphone, Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { usePayments } from '@/hooks/usePayments';

interface MobilePaymentFormProps {
  amount: number;
  rideId?: string;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const MobilePaymentForm: React.FC<MobilePaymentFormProps> = ({
  amount,
  rideId,
  onSuccess,
  onCancel
}) => {
  const [paymentMethod, setPaymentMethod] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const { initiatePayment, isProcessing } = usePayments();

  const paymentMethods = [
    { value: 'orange_money', label: 'Orange Money', icon: '📱' },
    { value: 'mtn_money', label: 'MTN Mobile Money', icon: '💳' },
    { value: 'moov_money', label: 'Moov Money', icon: '💰' },
    { value: 'card', label: 'Carte bancaire', icon: '💳' },
    { value: 'cash', label: 'Espèces', icon: '💵' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!paymentMethod) return;

    const paymentData = {
      amount,
      payment_method: paymentMethod as 'orange_money' | 'mtn_money' | 'moov_money' | 'card' | 'cash',
      phone_number: phoneNumber || undefined,
      ride_id: rideId,
    };

    initiatePayment(paymentData);
    
    // Simulate success after payment
    setTimeout(() => {
      if (onSuccess) onSuccess();
    }, 3000);
  };

  const requiresPhoneNumber = ['orange_money', 'mtn_money', 'moov_money'].includes(paymentMethod);

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="h-5 w-5" />
          Paiement de la course
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="mb-4 p-3 bg-green-50 rounded-lg">
          <p className="text-lg font-bold text-green-800">
            Montant à payer: {amount.toLocaleString()} FCFA
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="payment-method">Mode de paiement</Label>
            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
              <SelectTrigger>
                <SelectValue placeholder="Choisir un mode de paiement" />
              </SelectTrigger>
              <SelectContent>
                {paymentMethods.map((method) => (
                  <SelectItem key={method.value} value={method.value}>
                    <div className="flex items-center gap-2">
                      <span>{method.icon}</span>
                      <span>{method.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {requiresPhoneNumber && (
            <div>
              <Label htmlFor="phone">Numéro de téléphone</Label>
              <div className="relative">
                <Smartphone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Ex: 90123456"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Vous recevrez une notification pour confirmer le paiement
              </p>
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="space-y-3">
              <div>
                <Label htmlFor="card-number">Numéro de carte</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="card-number"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <Label htmlFor="expiry">MM/YY</Label>
                  <Input
                    id="expiry"
                    type="text"
                    placeholder="12/25"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="cvv">CVV</Label>
                  <Input
                    id="cvv"
                    type="text"
                    placeholder="123"
                    required
                  />
                </div>
              </div>
            </div>
          )}

          {paymentMethod === 'cash' && (
            <div className="p-3 bg-yellow-50 rounded-lg">
              <p className="text-sm text-yellow-800">
                Vous payerez en espèces directement au conducteur à la fin de la course.
              </p>
            </div>
          )}

          <div className="flex gap-2">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel} className="flex-1">
                Annuler
              </Button>
            )}
            <Button 
              type="submit" 
              disabled={!paymentMethod || isProcessing || (requiresPhoneNumber && !phoneNumber)}
              className="flex-1"
            >
              {isProcessing ? 'Traitement...' : `Payer ${amount.toLocaleString()} FCFA`}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default MobilePaymentForm;
