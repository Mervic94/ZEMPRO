
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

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

      <Card>
        <CardHeader>
          <CardTitle>Tarifs par Zone</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8">Chargement des tarifs...</div>
          ) : pricingZones.length > 0 ? (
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
          ) : (
            <div className="text-center py-8">Aucune donnée de tarification disponible.</div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Heures de Pointe</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Des tarifs majorés peuvent s'appliquer pendant les heures de pointe:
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
