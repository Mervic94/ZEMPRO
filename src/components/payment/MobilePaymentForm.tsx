
import React, { useState } from 'react';
import { CreditCard, Smartphone, DollarSign } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { usePayments } from '@/hooks/usePayments';

interface MobilePaymentFormProps {
  amount: number;
  rideId?: string;
  deliveryId?: string;
  onSuccess?: () => void;
}

const MobilePaymentForm: React.FC<MobilePaymentFormProps> = ({
  amount,
  rideId,
  deliveryId,
  onSuccess,
}) => {
  const [paymentMethod, setPaymentMethod] = useState<'orange_money' | 'mtn_money' | 'moov_money' | 'card'>('orange_money');
  const [phoneNumber, setPhoneNumber] = useState('');
  
  const { initiatePayment, isProcessing } = usePayments();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!phoneNumber && ['orange_money', 'mtn_money', 'moov_money'].includes(paymentMethod)) {
      return;
    }

    initiatePayment({
      amount,
      payment_method: paymentMethod,
      phone_number: phoneNumber,
      ride_id: rideId,
      delivery_id: deliveryId,
    });

    if (onSuccess) {
      onSuccess();
    }
  };

  const paymentOptions = [
    {
      id: 'orange_money',
      name: 'Orange Money',
      icon: '🟠',
      color: 'orange',
    },
    {
      id: 'mtn_money',
      name: 'MTN Mobile Money',
      icon: '🟡',
      color: 'yellow',
    },
    {
      id: 'moov_money',
      name: 'Moov Money',
      icon: '🔵',
      color: 'blue',
    },
    {
      id: 'card',
      name: 'Carte bancaire',
      icon: '💳',
      color: 'gray',
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="h-5 w-5" />
          Paiement - {amount.toLocaleString()} FCFA
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label>Méthode de paiement</Label>
            <RadioGroup
              value={paymentMethod}
              onValueChange={(value) => setPaymentMethod(value as any)}
              className="mt-2"
            >
              {paymentOptions.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.id} id={option.id} />
                  <Label htmlFor={option.id} className="flex items-center gap-2 cursor-pointer">
                    <span className="text-lg">{option.icon}</span>
                    <span>{option.name}</span>
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>

          {['orange_money', 'mtn_money', 'moov_money'].includes(paymentMethod) && (
            <div>
              <Label htmlFor="phone">Numéro de téléphone</Label>
              <div className="relative">
                <Smartphone className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="phone"
                  type="tel"
                  placeholder="Ex: +225 07 XX XX XX XX"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Vous recevrez un message sur votre téléphone pour confirmer le paiement
              </p>
            </div>
          )}

          {paymentMethod === 'card' && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="cardNumber">Numéro de carte</Label>
                <div className="relative">
                  <CreditCard className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    id="cardNumber"
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="pl-10"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="expiry">Date d'expiration</Label>
                  <Input
                    id="expiry"
                    type="text"
                    placeholder="MM/AA"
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

          <Button 
            type="submit" 
            className="w-full"
            disabled={isProcessing}
          >
            {isProcessing ? 'Traitement en cours...' : `Payer ${amount.toLocaleString()} FCFA`}
          </Button>

          {isProcessing && (
            <div className="text-center text-sm text-gray-600">
              <p>Veuillez suivre les instructions sur votre téléphone pour confirmer le paiement</p>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
};

export default MobilePaymentForm;
