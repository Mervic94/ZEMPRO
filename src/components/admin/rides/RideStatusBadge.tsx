
import React from 'react';
import { Badge } from '@/components/ui/badge';

interface RideStatusBadgeProps {
  status: string;
  type: string;
}

export const RideStatusBadge: React.FC<RideStatusBadgeProps> = ({ status, type }) => {
  if (type === 'scheduled') {
    switch(status) {
      case 'pending':
        return <Badge className="bg-yellow-500">En attente</Badge>;
      case 'confirmed':
        return <Badge className="bg-blue-500">Confirmé</Badge>;
      case 'canceled':
        return <Badge className="bg-red-500">Annulé</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  } else {
    switch(status) {
      case 'completed':
        return <Badge className="bg-green-500">Terminé</Badge>;
      case 'canceled':
        return <Badge className="bg-red-500">Annulé</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  }
};
