
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

interface ServiceItemProps {
  title: string;
  description: string;
  imageUrl: string;
  link: string;
}

const ServiceItem = ({ title, description, imageUrl, link }: ServiceItemProps) => {
  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden transition-all hover:shadow-md group">
      <div className="h-48 overflow-hidden relative">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
      </div>
      
      <div className="p-5">
        <h3 className="text-xl font-semibold mb-2 group-hover:text-zempro-green transition-colors">{title}</h3>
        <p className="text-gray-600 mb-4 text-sm">{description}</p>
        <Button variant="outline" asChild className="group-hover:border-zempro-green group-hover:text-zempro-green transition-all">
          <Link to={link}>
            En savoir plus <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default ServiceItem;
