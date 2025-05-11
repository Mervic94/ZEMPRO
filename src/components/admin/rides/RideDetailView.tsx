
import React from 'react';
import { formatDate } from '@/utils/dashboardUtils';

interface RideDetailsProps {
  rideDetails: any;
  isLoading: boolean;
}

export const RideDetailView: React.FC<RideDetailsProps> = ({ rideDetails, isLoading }) => {
  if (isLoading) {
    return (
      <div className="space-y-2 p-4">
        <div className="h-6 w-full bg-gray-200 rounded animate-pulse"></div>
        <div className="h-6 w-full bg-gray-200 rounded animate-pulse"></div>
        <div className="h-6 w-full bg-gray-200 rounded animate-pulse"></div>
      </div>
    );
  }
  
  if (!rideDetails) {
    return (
      <div className="text-center py-4 text-red-500">
        Impossible de charger les détails du trajet.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div>
        <h3 className="font-bold mb-2">Informations du trajet</h3>
        <p><span className="font-medium">Type:</span> {rideDetails.type === 'scheduled' ? 'Programmé' : 'Historique'}</p>
        <p><span className="font-medium">Départ:</span> {rideDetails.pickup_location}</p>
        <p><span className="font-medium">Arrivée:</span> {rideDetails.dropoff_location}</p>
        
        {rideDetails.type === 'scheduled' ? (
          <p><span className="font-medium">Date prévue:</span> {formatDate(rideDetails.scheduled_time)}</p>
        ) : (
          <>
            <p><span className="font-medium">Date de début:</span> {rideDetails.start_time ? formatDate(rideDetails.start_time) : 'N/A'}</p>
            <p><span className="font-medium">Date de fin:</span> {rideDetails.end_time ? formatDate(rideDetails.end_time) : 'N/A'}</p>
          </>
        )}
        
        <p><span className="font-medium">Statut:</span> {rideDetails.status}</p>
        
        {rideDetails.type === 'history' && (
          <p><span className="font-medium">Distance:</span> {rideDetails.distance} km</p>
        )}
        
        <p><span className="font-medium">Prix:</span> {
          rideDetails.type === 'scheduled' 
            ? `${Number(rideDetails.estimated_price).toLocaleString('fr-FR')} FCFA (estimé)` 
            : `${Number(rideDetails.price).toLocaleString('fr-FR')} FCFA`
        }</p>
        
        {rideDetails.type === 'history' && rideDetails.rating !== null && (
          <p><span className="font-medium">Note:</span> {rideDetails.rating}/5</p>
        )}
      </div>
      
      <div>
        <h3 className="font-bold mb-2">Client</h3>
        <p><span className="font-medium">Nom:</span> {rideDetails.profile?.full_name || 'Non renseigné'}</p>
        <p><span className="font-medium">Téléphone:</span> {rideDetails.profile?.phone || 'Non renseigné'}</p>
        
        <h3 className="font-bold mt-4 mb-2">Transporteur</h3>
        {rideDetails.driver ? (
          <>
            <p><span className="font-medium">Nom:</span> {rideDetails.driver.full_name || 'Non renseigné'}</p>
            <p><span className="font-medium">Téléphone:</span> {rideDetails.driver.phone || 'Non renseigné'}</p>
          </>
        ) : (
          <p className="text-sm text-gray-500">Aucun transporteur assigné</p>
        )}
        
        {rideDetails.type === 'history' && 'payment' in rideDetails && rideDetails.payment && (
          <>
            <h3 className="font-bold mt-4 mb-2">Paiement</h3>
            <p><span className="font-medium">Montant:</span> {Number(rideDetails.payment.amount).toLocaleString('fr-FR')} FCFA</p>
            <p><span className="font-medium">Méthode:</span> {rideDetails.payment.payment_method || 'Non spécifié'}</p>
            <p><span className="font-medium">Statut:</span> {rideDetails.payment.status}</p>
            <p><span className="font-medium">Date:</span> {formatDate(rideDetails.payment.created_at)}</p>
          </>
        )}
      </div>
    </div>
  );
};
