
import React from 'react';
import { useDriverRidesData } from '@/hooks/useDriverRidesData';
import ActiveRideCard from './ActiveRideCard';
import ScheduledRidesTable from './ScheduledRidesTable';
import RideHistoryTable from './RideHistoryTable';

const TransporterRides = () => {
    const { 
        activeRide, 
        activeRideLoading, 
        rideHistory, 
        historyLoading, 
        scheduledRides, 
        scheduledLoading 
    } = useDriverRidesData();

    return (
        <>
            <ActiveRideCard activeRide={activeRide} isLoading={activeRideLoading} />
            <ScheduledRidesTable scheduledRides={scheduledRides} isLoading={scheduledLoading} />
            <RideHistoryTable rideHistory={rideHistory} isLoading={historyLoading} />
        </>
    );
};

export default TransporterRides;
