
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowUpRight, ArrowDownRight, LineChart } from 'lucide-react';

interface PaymentsStatsProps {
  stats: {
    totalAmount: number;
    currentMonthAmount: number;
    totalCount: number;
    successRate: number;
  } | undefined;
}

export const PaymentsStats = ({ stats }: PaymentsStatsProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-muted-foreground">Total des revenus</p>
              <h3 className="text-2xl font-bold mt-1">
                {stats ? `${Number(stats.totalAmount).toLocaleString('fr-FR')} FCFA` : <Skeleton className="h-7 w-32" />}
              </h3>
            </div>
            <div className="h-12 w-12 bg-green-100 rounded-full flex items-center justify-center">
              <ArrowUpRight className="h-6 w-6 text-green-600" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-muted-foreground">Revenus ce mois</p>
              <h3 className="text-2xl font-bold mt-1">
                {stats ? `${Number(stats.currentMonthAmount).toLocaleString('fr-FR')} FCFA` : <Skeleton className="h-7 w-32" />}
              </h3>
            </div>
            <div className="h-12 w-12 bg-blue-100 rounded-full flex items-center justify-center">
              <LineChart className="h-6 w-6 text-blue-600" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-muted-foreground">Nombre de transactions</p>
              <h3 className="text-2xl font-bold mt-1">
                {stats ? stats.totalCount.toLocaleString('fr-FR') : <Skeleton className="h-7 w-16" />}
              </h3>
            </div>
            <div className="h-12 w-12 bg-purple-100 rounded-full flex items-center justify-center">
              <ArrowDownRight className="h-6 w-6 text-purple-600" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardContent className="pt-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-muted-foreground">Taux de réussite</p>
              <h3 className="text-2xl font-bold mt-1">
                {stats ? `${stats.successRate.toFixed(1)}%` : <Skeleton className="h-7 w-16" />}
              </h3>
            </div>
            <div className="h-12 w-12 bg-amber-100 rounded-full flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-amber-600">
                <path d="m12 14 4-4" />
                <path d="M3.34 19a10 10 0 1 1 17.32 0" />
              </svg>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
