
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, MapPin, Calendar, Clock, User, Phone, Mail, Check, ArrowLeft, ArrowRight, Package, CreditCard } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { supabase } from "@/integrations/supabase/client";

interface OrderFormProps {
  serviceName: string;
  servicePrice: number;
  serviceDescription: string;
  serviceImage?: string;
}

const steps = [
  { icon: Truck, label: 'Collecte' },
  { icon: MapPin, label: 'Livraison' },
  { icon: User, label: 'Contact' },
  { icon: CreditCard, label: 'Paiement' },
];

const OrderForm = ({ serviceName, servicePrice, serviceDescription, serviceImage }: OrderFormProps) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    pickupAddress: '',
    pickupDate: '',
    pickupTime: '',
    deliveryAddress: '',
    deliveryType: 'standard',
    packageWeight: '',
    instructions: '',
    fullName: '',
    phone: '',
    email: '',
    paymentMethod: 'cash',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateStep = (): boolean => {
    switch (step) {
      case 1:
        if (!formData.pickupAddress.trim() || !formData.pickupDate || !formData.pickupTime) {
          toast({ title: "Champs requis", description: "Veuillez remplir tous les champs de collecte.", variant: "destructive" });
          return false;
        }
        return true;
      case 2:
        if (!formData.deliveryAddress.trim()) {
          toast({ title: "Champs requis", description: "Veuillez entrer l'adresse de livraison.", variant: "destructive" });
          return false;
        }
        return true;
      case 3:
        if (!formData.fullName.trim() || !formData.phone.trim() || !formData.email.trim()) {
          toast({ title: "Champs requis", description: "Veuillez remplir vos coordonnées.", variant: "destructive" });
          return false;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
          toast({ title: "Email invalide", description: "Veuillez entrer un email valide.", variant: "destructive" });
          return false;
        }
        return true;
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (validateStep()) setStep(prev => prev + 1);
  };

  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Cash → just save the order
      if (formData.paymentMethod === 'cash') {
        const { data: { user } } = await supabase.auth.getUser();
        const { data: order, error } = await supabase.from('orders').insert({
          user_id: user?.id ?? null,
          service_name: serviceName,
          service_price: servicePrice,
          delivery_fee: deliveryFee,
          total_amount: totalPrice,
          pickup_address: formData.pickupAddress,
          pickup_date: formData.pickupDate || null,
          pickup_time: formData.pickupTime,
          delivery_address: formData.deliveryAddress,
          delivery_type: formData.deliveryType,
          package_weight: formData.packageWeight,
          instructions: formData.instructions,
          full_name: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          payment_method: 'cash',
          payment_status: 'pending',
          order_status: 'confirmed',
        }).select().single();
        if (error) throw error;
        toast({ title: "✅ Commande enregistrée", description: "Vous paierez en espèces à la livraison." });
        navigate(`/payment-status?order_id=${order.id}`);
        return;
      }

      // Mobile Money / Card → FedaPay
      const returnUrl = `${window.location.origin}/payment-status`;
      const { data, error } = await supabase.functions.invoke('fedapay-create-transaction', {
        body: {
          amount: totalPrice,
          currency: 'XOF',
          returnUrl,
          orderData: {
            ...formData,
            serviceName,
            servicePrice,
            deliveryFee,
          },
        },
      });

      if (error || !data?.paymentUrl) {
        throw new Error(data?.error || error?.message || "Erreur lors de l'initiation du paiement");
      }

      toast({ title: "Redirection vers FedaPay...", description: "Vous allez être redirigé pour finaliser le paiement." });
      window.location.href = data.paymentUrl;
    } catch (err: any) {
      console.error(err);
      toast({ title: "Erreur", description: err.message || "Impossible de traiter le paiement.", variant: "destructive" });
      setIsSubmitting(false);
    }
  };

  const deliveryFee = formData.deliveryType === 'express' ? 1500 : 0;
  const totalPrice = servicePrice + deliveryFee;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {steps.map((s, i) => {
          const StepIcon = s.icon;
          const isActive = step === i + 1;
          const isDone = step > i + 1;
          return (
            <React.Fragment key={i}>
              <div className="flex flex-col items-center gap-1">
                <div
                  className={`h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isDone
                      ? 'bg-primary text-primary-foreground'
                      : isActive
                      ? 'bg-primary text-primary-foreground ring-4 ring-primary/20'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  {isDone ? <Check className="h-5 w-5" /> : <StepIcon className="h-5 w-5" />}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                  {s.label}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className={`flex-1 h-0.5 mx-2 transition-colors duration-300 ${step > i + 1 ? 'bg-primary' : 'bg-border'}`} />
              )}
            </React.Fragment>
          );
        })}
      </div>

      <Card className="shadow-lg border-border/50">
        <CardHeader className="border-b bg-muted/30">
          <div className="flex items-center gap-4">
            {serviceImage && (
              <img src={serviceImage} alt={serviceName} className="h-12 w-12 rounded-lg object-cover" />
            )}
            <div>
              <CardTitle className="text-xl text-foreground">{serviceName}</CardTitle>
              <CardDescription>{serviceDescription}</CardDescription>
            </div>
            <span className="ml-auto font-bold text-primary text-lg">{servicePrice.toLocaleString('fr-FR')} FCFA</span>
          </div>
        </CardHeader>

        <CardContent className="pt-6">
          <form onSubmit={handleSubmit}>
            {/* Step 1: Pickup */}
            <div className={`space-y-5 transition-all duration-300 ${step === 1 ? 'animate-fade-in' : 'hidden'}`}>
              <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground">
                <Truck className="h-5 w-5 text-primary" /> Détails de la collecte
              </h2>

              <div>
                <Label htmlFor="pickupAddress">Adresse de collecte *</Label>
                <div className="relative mt-1">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="pickupAddress" name="pickupAddress" value={formData.pickupAddress} onChange={handleChange} className="pl-10" placeholder="Entrez l'adresse complète" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="pickupDate">Date *</Label>
                  <div className="relative mt-1">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="pickupDate" name="pickupDate" type="date" value={formData.pickupDate} onChange={handleChange} className="pl-10" min={new Date().toISOString().split('T')[0]} />
                  </div>
                </div>
                <div>
                  <Label htmlFor="pickupTime">Heure *</Label>
                  <div className="relative mt-1">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input id="pickupTime" name="pickupTime" type="time" value={formData.pickupTime} onChange={handleChange} className="pl-10" />
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Delivery */}
            <div className={`space-y-5 transition-all duration-300 ${step === 2 ? 'animate-fade-in' : 'hidden'}`}>
              <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground">
                <MapPin className="h-5 w-5 text-primary" /> Détails de la livraison
              </h2>

              <div>
                <Label htmlFor="deliveryAddress">Adresse de livraison *</Label>
                <div className="relative mt-1">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="deliveryAddress" name="deliveryAddress" value={formData.deliveryAddress} onChange={handleChange} className="pl-10" placeholder="Adresse de destination" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Type de livraison</Label>
                  <Select value={formData.deliveryType} onValueChange={(v) => handleSelectChange('deliveryType', v)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="standard">Standard (24-48h)</SelectItem>
                      <SelectItem value="express">Express (+1 500 FCFA)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Poids du colis</Label>
                  <Select value={formData.packageWeight} onValueChange={(v) => handleSelectChange('packageWeight', v)}>
                    <SelectTrigger className="mt-1">
                      <SelectValue placeholder="Sélectionner" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-5">Moins de 5 kg</SelectItem>
                      <SelectItem value="5-15">5 à 15 kg</SelectItem>
                      <SelectItem value="15-30">15 à 30 kg</SelectItem>
                      <SelectItem value="30+">Plus de 30 kg</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="instructions">Instructions spéciales</Label>
                <Textarea id="instructions" name="instructions" value={formData.instructions} onChange={handleChange} placeholder="Détails supplémentaires pour le livreur..." rows={3} className="mt-1 resize-none" />
              </div>
            </div>

            {/* Step 3: Contact */}
            <div className={`space-y-5 transition-all duration-300 ${step === 3 ? 'animate-fade-in' : 'hidden'}`}>
              <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground">
                <User className="h-5 w-5 text-primary" /> Vos coordonnées
              </h2>

              <div>
                <Label htmlFor="fullName">Nom complet *</Label>
                <div className="relative mt-1">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} className="pl-10" placeholder="Votre nom et prénom" />
                </div>
              </div>

              <div>
                <Label htmlFor="phone">Téléphone *</Label>
                <div className="relative mt-1">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} className="pl-10" placeholder="+229 XX XXX XX XX" />
                </div>
              </div>

              <div>
                <Label htmlFor="email">Email *</Label>
                <div className="relative mt-1">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} className="pl-10" placeholder="votre@email.com" />
                </div>
              </div>
            </div>

            {/* Step 4: Payment & Summary */}
            <div className={`space-y-5 transition-all duration-300 ${step === 4 ? 'animate-fade-in' : 'hidden'}`}>
              <h2 className="text-lg font-semibold flex items-center gap-2 text-foreground">
                <CreditCard className="h-5 w-5 text-primary" /> Récapitulatif et paiement
              </h2>

              {/* Summary */}
              <Card className="bg-muted/30 border-border/50">
                <CardContent className="p-4 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">De</span>
                    <span className="font-medium text-foreground">{formData.pickupAddress || '—'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Vers</span>
                    <span className="font-medium text-foreground">{formData.deliveryAddress || '—'}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Date</span>
                    <span className="font-medium text-foreground">{formData.pickupDate} à {formData.pickupTime}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Type</span>
                    <span className="font-medium text-foreground">{formData.deliveryType === 'express' ? 'Express' : 'Standard'}</span>
                  </div>
                  <div className="border-t border-border pt-3 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Service</span>
                      <span className="text-foreground">{servicePrice.toLocaleString('fr-FR')} FCFA</span>
                    </div>
                    {deliveryFee > 0 && (
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Supplément express</span>
                        <span className="text-foreground">{deliveryFee.toLocaleString('fr-FR')} FCFA</span>
                      </div>
                    )}
                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-border">
                      <span className="text-foreground">Total</span>
                      <span className="text-primary">{totalPrice.toLocaleString('fr-FR')} FCFA</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment method */}
              <div>
                <Label className="text-base font-medium">Méthode de paiement</Label>
                <RadioGroup value={formData.paymentMethod} onValueChange={(v) => handleSelectChange('paymentMethod', v)} className="mt-3 space-y-2">
                  <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${formData.paymentMethod === 'cash' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'}`}>
                    <RadioGroupItem value="cash" id="cash" />
                    <span className="text-foreground">💵 Espèces à la livraison</span>
                  </label>
                  <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${formData.paymentMethod === 'mobile' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'}`}>
                    <RadioGroupItem value="mobile" id="mobile" />
                    <span className="text-foreground">📱 Mobile Money (MTN, Moov, Orange)</span>
                  </label>
                  <label className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${formData.paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-border hover:bg-muted/50'}`}>
                    <RadioGroupItem value="card" id="card" />
                    <span className="text-foreground">💳 Carte bancaire</span>
                  </label>
                </RadioGroup>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border">
              {step > 1 ? (
                <Button type="button" onClick={handleBack} variant="outline">
                  <ArrowLeft className="mr-2 h-4 w-4" /> Retour
                </Button>
              ) : (
                <div />
              )}
              {step < 4 ? (
                <Button type="button" onClick={handleNext}>
                  Continuer <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              ) : (
                <Button type="submit" disabled={isSubmitting} className="min-w-[180px]">
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="animate-spin h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full" />
                      Traitement...
                    </span>
                  ) : (
                    <>
                      <Check className="mr-2 h-4 w-4" /> Confirmer la commande
                    </>
                  )}
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default OrderForm;
