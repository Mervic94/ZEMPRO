
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDate } from '@/utils/dashboardUtils';
import { Tables } from '@/integrations/supabase/types';

interface RideHistoryTableProps {
    rideHistory: Tables<'ride_history'>[] | undefined;
    isLoading: boolean;
}

const RideHistoryTable: React.FC<RideHistoryTableProps> = ({ rideHistory, isLoading }) => {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Historique des trajets</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="space-y-2">
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                        <Skeleton className="h-12 w-full" />
                    </div>
                ) : (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Date</TableHead>
                                <TableHead>Trajet</TableHead>
                                <TableHead>Distance</TableHead>
                                <TableHead>Rémunération</TableHead>
                                <TableHead>Note</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {rideHistory && rideHistory.length > 0 ? (
                                rideHistory.map((ride) => (
                                    <TableRow key={ride.id}>
                                        <TableCell>{formatDate(ride.created_at)}</TableCell>
                                        <TableCell>
                                            <div className="font-medium">{ride.pickup_location}</div>
                                            <div className="text-muted-foreground">→ {ride.dropoff_location}</div>
                                        </TableCell>
                                        <TableCell>{ride.distance} km</TableCell>
                                        <TableCell>{Number(ride.price).toLocaleString('fr-FR')} FCFA</TableCell>
                                        <TableCell>
                                            <div className="flex items-center">
                                                <span className="text-yellow-500 mr-1">★</span>
                                                <span>{ride.rating || 'N/A'}</span>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                                        Aucun trajet effectué
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                )}
            </CardContent>
        </Card>
    );
};

export default RideHistoryTable;
