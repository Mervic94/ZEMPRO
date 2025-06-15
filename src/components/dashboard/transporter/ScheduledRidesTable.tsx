
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { formatDate } from '@/utils/dashboardUtils';
import { Tables } from '@/integrations/supabase/types';

interface ScheduledRidesTableProps {
    scheduledRides: Tables<'scheduled_rides'>[] | undefined;
    isLoading: boolean;
}

const ScheduledRidesTable: React.FC<ScheduledRidesTableProps> = ({ scheduledRides, isLoading }) => {
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredRides = statusFilter === 'all' 
        ? scheduledRides 
        : scheduledRides?.filter(ride => ride.status === statusFilter);

    return (
        <Card className="mb-8">
            <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <CardTitle>Trajets à venir</CardTitle>
                    <div className="flex gap-4">
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Filtrer par statut" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Tous</SelectItem>
                                <SelectItem value="pending">En attente</SelectItem>
                                <SelectItem value="confirmed">Confirmés</SelectItem>
                                <SelectItem value="completed">Terminés</SelectItem>
                                <SelectItem value="cancelled">Annulés</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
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
                                <TableHead>Date prévue</TableHead>
                                <TableHead>Trajet</TableHead>
                                <TableHead>Client</TableHead>
                                <TableHead>Rémunération</TableHead>
                                <TableHead>Statut</TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredRides && filteredRides.length > 0 ? (
                                filteredRides.map((ride) => (
                                    <TableRow key={ride.id}>
                                        <TableCell>{formatDate(ride.scheduled_time)}</TableCell>
                                        <TableCell>
                                            <div className="font-medium">{ride.pickup_location}</div>
                                            <div className="text-muted-foreground">→ {ride.dropoff_location}</div>
                                        </TableCell>
                                        <TableCell>Client #{ride.user_id.substring(0, 8)}</TableCell>
                                        <TableCell>{Number(ride.estimated_price).toLocaleString('fr-FR')} FCFA</TableCell>
                                        <TableCell>
                                            <Badge variant={ride.status === 'pending' ? 'outline' : 'default'}>
                                                {ride.status}
                                            </Badge>
                                        </TableCell>
                                        <TableCell>
                                            {ride.status === 'pending' && (
                                                <Button size="sm" className="mr-2">Accepter</Button>
                                            )}
                                            {ride.status === 'confirmed' && (
                                                <Button size="sm" className="mr-2">Démarrer</Button>
                                            )}
                                            {ride.status === 'completed' && (
                                                <Button size="sm" variant="outline" className="mr-2">Détails</Button>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                                        Aucun trajet trouvé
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

export default ScheduledRidesTable;
