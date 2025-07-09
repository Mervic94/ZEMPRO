import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const RevenueTracking = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Suivi des Revenus</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="text-center py-8 text-muted-foreground">
          Le suivi des revenus sera bientôt disponible
        </div>
      </CardContent>
    </Card>
  );
};

export default RevenueTracking;