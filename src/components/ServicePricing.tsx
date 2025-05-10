
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Package, Users, ShoppingCart, Utensils, Wallet, Box, Truck } from 'lucide-react';

interface PricingZone {
  id: string;
  name: string;
  base_price: number;
  price_per_km: number;
}

interface ServicePricingProps {
  pricingZones: PricingZone[];
  isLoading: boolean;
}

const ServicePricing = ({ pricingZones, isLoading }: ServicePricingProps) => {
  return (
    <div className="space-y-10">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold text-zempro-darkGray mb-4">Nos Tarifs</h2>
        <p className="text-gray-600 max-w-3xl mx-auto">
          Des tarifs compétitifs et transparents pour tous vos besoins de transport et de livraison.
        </p>
      </div>

      <Tabs defaultValue="transport">
        <TabsList className="grid grid-cols-4 md:grid-cols-7 max-w-6xl mx-auto mb-8">
          <TabsTrigger value="transport" className="flex items-center gap-2">
            <Truck className="h-4 w-4" />
            <span className="hidden md:inline">Transport</span>
          </TabsTrigger>
          <TabsTrigger value="express" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            <span className="hidden md:inline">Express</span>
          </TabsTrigger>
          <TabsTrigger value="people" className="flex items-center gap-2">
            <Users className="h-4 w-4" />
            <span className="hidden md:inline">Personnes</span>
          </TabsTrigger>
          <TabsTrigger value="grocery" className="flex items-center gap-2">
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden md:inline">Épicerie</span>
          </TabsTrigger>
          <TabsTrigger value="food" className="flex items-center gap-2">
            <Utensils className="h-4 w-4" />
            <span className="hidden md:inline">Nourriture</span>
          </TabsTrigger>
          <TabsTrigger value="logistics" className="flex items-center gap-2">
            <Box className="h-4 w-4" />
            <span className="hidden md:inline">Logistique</span>
          </TabsTrigger>
          <TabsTrigger value="wallet" className="flex items-center gap-2">
            <Wallet className="h-4 w-4" />
            <span className="hidden md:inline">Paiements</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="transport">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Truck className="h-5 w-5 text-zempro-red" />
                Transport de Marchandises
              </CardTitle>
              <CardDescription>Tarification pour le transport de marchandises et colis</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type de colis</TableHead>
                    <TableHead>Prix de base</TableHead>
                    <TableHead>Prix par km</TableHead>
                    <TableHead>Exemple (10 km)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Petit colis (&lt; 5kg)</TableCell>
                    <TableCell>1000 FCFA</TableCell>
                    <TableCell>100 FCFA</TableCell>
                    <TableCell>2000 FCFA</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Moyen colis (5-20kg)</TableCell>
                    <TableCell>1500 FCFA</TableCell>
                    <TableCell>150 FCFA</TableCell>
                    <TableCell>3000 FCFA</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Grand colis (&gt; 20kg)</TableCell>
                    <TableCell>2500 FCFA</TableCell>
                    <TableCell>200 FCFA</TableCell>
                    <TableCell>4500 FCFA</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Marchandises volumineuses</TableCell>
                    <TableCell>5000 FCFA</TableCell>
                    <TableCell>300 FCFA</TableCell>
                    <TableCell>8000 FCFA</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="express">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Package className="h-5 w-5 text-zempro-red" />
                Livraison Express
              </CardTitle>
              <CardDescription>Tarification pour les livraisons urgentes</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Zone</TableHead>
                    <TableHead>Délai</TableHead>
                    <TableHead>Prix de base</TableHead>
                    <TableHead>Prix par km</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Zone urbaine</TableCell>
                    <TableCell>1h maximum</TableCell>
                    <TableCell>2000 FCFA</TableCell>
                    <TableCell>200 FCFA</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Zone périurbaine</TableCell>
                    <TableCell>2h maximum</TableCell>
                    <TableCell>3000 FCFA</TableCell>
                    <TableCell>250 FCFA</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Inter-villes (&lt;100km)</TableCell>
                    <TableCell>4h maximum</TableCell>
                    <TableCell>5000 FCFA</TableCell>
                    <TableCell>300 FCFA</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="people">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users className="h-5 w-5 text-zempro-red" />
                Transport de Personnes
              </CardTitle>
              <CardDescription>Tarification pour le transport de personnes</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type de véhicule</TableHead>
                    <TableHead>Capacité</TableHead>
                    <TableHead>Prix de base</TableHead>
                    <TableHead>Prix par km</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Standard</TableCell>
                    <TableCell>1-4 personnes</TableCell>
                    <TableCell>1000 FCFA</TableCell>
                    <TableCell>150 FCFA</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Confort</TableCell>
                    <TableCell>1-4 personnes</TableCell>
                    <TableCell>2000 FCFA</TableCell>
                    <TableCell>200 FCFA</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Minibus</TableCell>
                    <TableCell>jusqu'à 10 personnes</TableCell>
                    <TableCell>5000 FCFA</TableCell>
                    <TableCell>300 FCFA</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="grocery">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-zempro-red" />
                Livraison d'Épicerie
              </CardTitle>
              <CardDescription>Tarification pour la livraison de courses</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Volume de courses</TableHead>
                    <TableHead>Frais de service</TableHead>
                    <TableHead>Prix de livraison</TableHead>
                    <TableHead>Total (exemple)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Petit panier (&lt; 10 000 FCFA)</TableCell>
                    <TableCell>500 FCFA</TableCell>
                    <TableCell>1000 FCFA</TableCell>
                    <TableCell>1500 FCFA + achats</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Panier moyen (10 000 - 30 000 FCFA)</TableCell>
                    <TableCell>800 FCFA</TableCell>
                    <TableCell>1000 FCFA</TableCell>
                    <TableCell>1800 FCFA + achats</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Grand panier (&gt; 30 000 FCFA)</TableCell>
                    <TableCell>1000 FCFA</TableCell>
                    <TableCell>1000 FCFA</TableCell>
                    <TableCell>2000 FCFA + achats</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="food">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Utensils className="h-5 w-5 text-zempro-red" />
                Livraison de Nourriture
              </CardTitle>
              <CardDescription>Tarification pour la livraison de repas</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Distance</TableHead>
                    <TableHead>Frais de service</TableHead>
                    <TableHead>Prix de livraison</TableHead>
                    <TableHead>Total (exemple)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Proche (&lt; 2km)</TableCell>
                    <TableCell>300 FCFA</TableCell>
                    <TableCell>700 FCFA</TableCell>
                    <TableCell>1000 FCFA + repas</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Moyenne distance (2-5km)</TableCell>
                    <TableCell>300 FCFA</TableCell>
                    <TableCell>1200 FCFA</TableCell>
                    <TableCell>1500 FCFA + repas</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Longue distance (&gt; 5km)</TableCell>
                    <TableCell>300 FCFA</TableCell>
                    <TableCell>1700 FCFA</TableCell>
                    <TableCell>2000 FCFA + repas</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="logistics">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Box className="h-5 w-5 text-zempro-red" />
                Logistique E-commerce
              </CardTitle>
              <CardDescription>Tarification pour les services logistiques</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Service</TableHead>
                    <TableHead>Prix unitaire</TableHead>
                    <TableHead>Prix mensuel</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Stockage</TableCell>
                    <TableCell>5000 FCFA/m³</TableCell>
                    <TableCell>100 000 FCFA</TableCell>
                    <TableCell>Minimum 1 mois</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Préparation de commandes</TableCell>
                    <TableCell>500 FCFA/colis</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>Emballage inclus</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Livraison</TableCell>
                    <TableCell>1000 FCFA + 100 FCFA/km</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>Dans la ville</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Solution complète</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>250 000 FCFA</TableCell>
                    <TableCell>Jusqu'à 200 colis/mois</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="wallet">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wallet className="h-5 w-5 text-zempro-red" />
                Portefeuille Numérique
              </CardTitle>
              <CardDescription>Tarification pour les services de paiement</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Opération</TableHead>
                    <TableHead>Frais</TableHead>
                    <TableHead>Limite</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">Création de compte</TableCell>
                    <TableCell>Gratuit</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>Instantané</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Recharge de compte</TableCell>
                    <TableCell>1%</TableCell>
                    <TableCell>Max 1000 FCFA</TableCell>
                    <TableCell>Depuis mobile money</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Transfert entre utilisateurs</TableCell>
                    <TableCell>Gratuit</TableCell>
                    <TableCell>500 000 FCFA/jour</TableCell>
                    <TableCell>Instantané</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">Paiement chez les commerçants</TableCell>
                    <TableCell>Gratuit</TableCell>
                    <TableCell>-</TableCell>
                    <TableCell>Réseau de partenaires</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {isLoading ? (
        <div className="text-center py-8">Chargement des tarifs par zone...</div>
      ) : pricingZones.length > 0 ? (
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Tarifs de base par Zone</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Zone</TableHead>
                  <TableHead>Prix de Base</TableHead>
                  <TableHead>Prix par KM</TableHead>
                  <TableHead>Exemple (10 km)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {pricingZones.map((zone) => (
                  <TableRow key={zone.id}>
                    <TableCell className="font-medium">{zone.name}</TableCell>
                    <TableCell>{zone.base_price} FCFA</TableCell>
                    <TableCell>{zone.price_per_km} FCFA</TableCell>
                    <TableCell>{zone.base_price + (zone.price_per_km * 10)} FCFA</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <div className="text-center py-8">Aucune donnée de tarification par zone disponible.</div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Heures de Pointe</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Des tarifs majorés s'appliquent pendant les heures de pointe:
            </p>
            <ul className="space-y-2">
              <li className="flex items-center justify-between">
                <span>Lundi - Vendredi</span>
                <span>7h - 9h & 17h - 19h</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Majoration</span>
                <span className="font-semibold">+25%</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Options Additionnelles</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center justify-between">
                <span>Service Express</span>
                <span className="font-semibold">+30%</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Assurance Premium</span>
                <span className="font-semibold">+15%</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Assistance Chargement</span>
                <span className="font-semibold">+10%</span>
              </li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Réductions</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              <li className="flex items-center justify-between">
                <span>Client Fidèle</span>
                <span className="font-semibold">-10%</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Entreprises</span>
                <span className="font-semibold">Tarifs Négociés</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Réservations Anticipées</span>
                <span className="font-semibold">-15%</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ServicePricing;
