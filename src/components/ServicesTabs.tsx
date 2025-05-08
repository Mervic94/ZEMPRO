
import React from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Info, Clock, Navigation } from 'lucide-react';

interface ServicesTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const ServicesTabs = ({ activeTab, setActiveTab }: ServicesTabsProps) => {
  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-3 max-w-xl mx-auto">
        <TabsTrigger 
          value="overview" 
          className="flex items-center gap-2 hover:text-zempro-red data-[state=active]:text-zempro-green data-[state=active]:border-b-2 data-[state=active]:border-zempro-green"
        >
          <Info className="h-4 w-4" />
          <span>Détails</span>
        </TabsTrigger>
        <TabsTrigger 
          value="pricing" 
          className="flex items-center gap-2 hover:text-zempro-red data-[state=active]:text-zempro-green data-[state=active]:border-b-2 data-[state=active]:border-zempro-green"
        >
          <Clock className="h-4 w-4" />
          <span>Tarifs</span>
        </TabsTrigger>
        <TabsTrigger 
          value="stations" 
          className="flex items-center gap-2 hover:text-zempro-red data-[state=active]:text-zempro-green data-[state=active]:border-b-2 data-[state=active]:border-zempro-green"
        >
          <Navigation className="h-4 w-4" />
          <span>Stations</span>
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
};

export default ServicesTabs;
