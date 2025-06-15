
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Tables } from '@/integrations/supabase/types';

interface ActiveRideCardProps {
    activeRide: Tables<'active_rides'> | null | undefined;
    isLoading: boolean;
}

const ActiveRideCard: React.FC<ActiveRideCardProps> = ({ activeRide, isLoading }) => {
    if (isLoading) {
        return (
            <Card className="mb-8"><CardContent className="p-4"><Skeleton className="h-32 w-full" /></CardContent></Card>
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
                <div className="flex justify-between items-center">
                    <Badge variant="default">{activeRide.status}</Badge>
                    <Button>Démarrer la course</Button>
                </div>
            </CardContent>
        </Card>
    );
};

export default ActiveRideCard;
