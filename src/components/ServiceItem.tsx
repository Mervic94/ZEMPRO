
import React from 'react';
import { Link } from 'react-router-dom';

interface ServiceItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link?: string;
  onClick?: () => void;
}

const ServiceItem = ({ icon, title, description, link, onClick }: ServiceItemProps) => {
  const content = (
    <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-1 h-full">
      <div className="mb-6 p-4 rounded-full bg-zempro-gray group-hover:bg-zempro-green transition-colors duration-300">
        <div className="text-zempro-red group-hover:text-white transition-colors duration-300">
          {icon}
        </div>
      </div>
      <h3 className="text-xl font-bold mb-4 text-zempro-darkGray">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );

  if (link) {
    return (
      <Link to={link} className="block h-full">
        {content}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button onClick={onClick} className="block w-full text-left h-full">
        {content}
      </button>
    );
  }

  return content;
};

export default ServiceItem;
