
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, MapPin, Calendar, Clock, User, Phone, Mail, Check } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useToast } from "@/components/ui/use-toast";

interface OrderFormProps {
  serviceName: string;
  servicePrice: number;
  serviceDescription: string;
  serviceImage?: string;
}

const OrderForm = ({ serviceName, servicePrice, serviceDescription, serviceImage }: OrderFormProps) => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Pickup details
    pickupAddress: '',
    pickupDate: '',
    pickupTime: '',
    // Delivery details
    deliveryAddress: '',
    // Contact information
    fullName: '',
    phone: '',
    email: '',
    // Special instructions
    instructions: '',
    // Payment method
    paymentMethod: 'cash' // Default to cash
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRadioChange = (value: string) => {
    setFormData(prev => ({
      ...prev,
      paymentMethod: value
    }));
  };

  const handleNext = () => {
    setStep(prevStep => prevStep + 1);
  };

  const handleBack = () => {
    setStep(prevStep => prevStep - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Order submitted:', formData);
    
    toast({
      title: "Commande confirmée !",
      description: `Votre commande de ${serviceName} a été enregistrée avec succès.`,
    });
    
    // Redirect to success page or dashboard after short delay
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  return (
    <Card className="shadow-lg">
      <CardHeader className="border-b bg-muted/40">
        <CardTitle className="text-2xl">{serviceName}</CardTitle>
        <CardDescription>{serviceDescription}</CardDescription>
      </CardHeader>
      
      <CardContent className="pt-6">
        <form onSubmit={handleSubmit}>
          {/* Step 1: Pickup Details */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 rounded-full bg-zempro-green flex items-center justify-center">
                  <Truck className="h-4 w-4 text-white" />
                </div>
                <h2 className="text-xl font-semibold">Détails de la collecte</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="pickupAddress">Adresse de collecte</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="pickupAddress"
                      name="pickupAddress"
                      value={formData.pickupAddress}
                      onChange={handleChange}
                      className="pl-10"
                      placeholder="Entrez l'adresse complète"
                      required
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pickupDate">Date de collecte</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="pickupDate"
                        name="pickupDate"
                        type="date"
                        value={formData.pickupDate}
                        onChange={handleChange}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <Label htmlFor="pickupTime">Heure de collecte</Label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        id="pickupTime"
                        name="pickupTime"
                        type="time"
                        value={formData.pickupTime}
                        onChange={handleChange}
                        className="pl-10"
                        required
                      />
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex justify-end mt-6">
                <Button type="button" onClick={handleNext} className="bg-zempro-green hover:bg-zempro-green/80 text-white">
                  Continuer
                </Button>
              </div>
            </div>
          )}
          
          {/* Step 2: Delivery Details */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 rounded-full bg-zempro-green flex items-center justify-center">
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <h2 className="text-xl font-semibold">Détails de la livraison</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="deliveryAddress">Adresse de livraison</Label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="deliveryAddress"
                      name="deliveryAddress"
                      value={formData.deliveryAddress}
                      onChange={handleChange}
                      className="pl-10"
                      placeholder="Entrez l'adresse de livraison"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="instructions">Instructions spéciales (optionnel)</Label>
                  <Textarea
                    id="instructions"
                    name="instructions"
                    value={formData.instructions}
                    onChange={handleChange}
                    placeholder="Détails supplémentaires pour la livraison"
                    rows={3}
                    className="resize-none"
                  />
                </div>
              </div>
              
              <div className="flex justify-between mt-6">
                <Button type="button" onClick={handleBack} variant="outline">
                  Retour
                </Button>
                <Button type="button" onClick={handleNext} className="bg-zempro-green hover:bg-zempro-green/80 text-white">
                  Continuer
                </Button>
              </div>
            </div>
          )}
          
          {/* Step 3: Contact Information */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 rounded-full bg-zempro-green flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <h2 className="text-xl font-semibold">Vos coordonnées</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <Label htmlFor="fullName">Nom complet</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="fullName"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="pl-10"
                      placeholder="Votre nom et prénom"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="phone">Téléphone</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      className="pl-10"
                      placeholder="+229 XX XXX XX XX"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email</Label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="pl-10"
                      placeholder="votre@email.com"
                      required
                    />
                  </div>
                </div>
              </div>
              
              <div className="flex justify-between mt-6">
                <Button type="button" onClick={handleBack} variant="outline">
                  Retour
                </Button>
                <Button type="button" onClick={handleNext} className="bg-zempro-green hover:bg-zempro-green/80 text-white">
                  Continuer
                </Button>
              </div>
            </div>
          )}
          
          {/* Step 4: Payment Method & Confirmation */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 mb-6">
                <div className="h-8 w-8 rounded-full bg-zempro-green flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
                <h2 className="text-xl font-semibold">Récapitulatif et paiement</h2>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gray-50 p-4 rounded-md">
                  <h3 className="font-medium mb-2">Détails du service</h3>
                  <div className="flex items-center gap-4">
                    {serviceImage && (
                      <img 
                        src={serviceImage} 
                        alt={serviceName} 
                        className="h-16 w-16 object-cover rounded-md"
                      />
                    )}
                    <div>
                      <p className="font-semibold">{serviceName}</p>
                      <p className="text-sm text-gray-600">{serviceDescription}</p>
                      <p className="font-bold text-zempro-green mt-1">{servicePrice.toLocaleString('fr-FR')} FCFA</p>
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-medium">Méthode de paiement</h3>
                  <RadioGroup value={formData.paymentMethod} onValueChange={handleRadioChange} className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="cash" id="cash" />
                      <Label htmlFor="cash">Paiement en espèces à la livraison</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="mobile" id="mobile" />
                      <Label htmlFor="mobile">Mobile Money (MTN, Moov, etc.)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="card" id="card" />
                      <Label htmlFor="card">Carte bancaire</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
              
              <div className="flex justify-between mt-6">
                <Button type="button" onClick={handleBack} variant="outline">
                  Retour
                </Button>
                <Button type="submit" className="bg-zempro-green hover:bg-zempro-red transition-colors text-white">
                  Confirmer la commande
                </Button>
              </div>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
};

export default OrderForm;
