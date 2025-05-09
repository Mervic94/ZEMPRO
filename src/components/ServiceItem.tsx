
import React from 'react';
import { LucideIcon } from 'lucide-react';

interface ServiceItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceItem = ({ icon, title, description }: ServiceItemProps) => {
  return (
    <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col items-center text-center">
      <div className="mb-6 p-4 rounded-full bg-zempro-gray">{icon}</div>
      <h3 className="text-xl font-bold mb-4 text-zempro-darkGray">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

export default ServiceItem;
