
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Loader2 } from 'lucide-react';
import { Tables } from '@/integrations/supabase/types';
import { useRideLifecycle } from '@/hooks/useRideLifecycle';

interface ActiveRideCardProps {
    activeRide: Tables<'active_rides'> | null | undefined;
    isLoading: boolean;
}

const getStatusColor = (status: string) => {
    switch (status) {
        case 'driver_assigned':
            return 'bg-blue-500';
        case 'driver_arriving':
            return 'bg-yellow-500';
        case 'in_progress':
            return 'bg-green-500';
        default:
            return 'bg-gray-500';
    }
};

const getStatusText = (status: string) => {
    switch (status) {
        case 'driver_assigned':
            return 'Acceptée';
        case 'driver_arriving':
            return 'En route';
        case 'in_progress':
            return 'En cours';
        default:
            return status;
    }
};

const getActionButton = (status: string, rideId: string, updateRideStatus: any, completeRide: any, isUpdating: boolean, isCompleting: boolean) => {
    const isLoading = isUpdating || isCompleting;
    
    switch (status) {
        case 'driver_assigned':
            return (
                <Button 
                    onClick={() => updateRideStatus({ rideId, newStatus: 'driver_arriving' })}
                    disabled={isLoading}
                    className="w-full"
                >
                    {isUpdating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    J'arrive
                </Button>
            );
        case 'driver_arriving':
            return (
                <Button 
                    onClick={() => updateRideStatus({ rideId, newStatus: 'in_progress' })}
                    disabled={isLoading}
                    className="w-full"
                >
                    {isUpdating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Démarrer la course
                </Button>
            );
        case 'in_progress':
            return (
                <Button 
                    onClick={() => completeRide(rideId)}
                    disabled={isLoading}
                    className="w-full bg-red-600 hover:bg-red-700"
                >
                    {isCompleting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Terminer la course
                </Button>
            );
        default:
            return null;
    }
};

const ActiveRideCard: React.FC<ActiveRideCardProps> = ({ activeRide, isLoading }) => {
    const { updateRideStatus, completeRide, isUpdating, isCompleting } = useRideLifecycle();

    if (isLoading) {
        return (
            <Card className="mb-8">
                <CardContent className="p-4">
                    <Skeleton className="h-32 w-full" />
                </CardContent>
            </Card>
        );
    }
    
    if (!activeRide) {
        return null;
    }

    return (
        <Card className="mb-8 border-2 border-zempro-green">
            <CardHeader>
                <CardTitle>Course en cours</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div>
                    <p className="text-sm text-muted-foreground">De</p>
                    <p className="font-medium">{activeRide.pickup_location}</p>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">À</p>
                    <p className="font-medium">{activeRide.dropoff_location}</p>
                </div>
                <div>
                    <p className="text-sm text-muted-foreground">Client</p>
                    <p className="font-medium">Client #{activeRide.user_id.substring(0, 8)}</p>
                </div>
                {activeRide.estimated_price && (
                    <div>
                        <p className="text-sm text-muted-foreground">Prix estimé</p>
                        <p className="font-medium">{activeRide.estimated_price.toLocaleString()} FCFA</p>
                    </div>
                )}
                <div className="flex flex-col gap-3">
                    <Badge 
                        variant="outline" 
                        className={`${getStatusColor(activeRide.status)} text-white border-none w-fit`}
                    >
                        {getStatusText(activeRide.status)}
                    </Badge>
                    {getActionButton(
                        activeRide.status, 
                        activeRide.id, 
                        updateRideStatus, 
                        completeRide, 
                        isUpdating, 
                        isCompleting
                    )}
                </div>
            </CardContent>
        </Card>
    );
};

export default ActiveRideCard;
