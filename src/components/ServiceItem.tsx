
import React from 'react';
import { Link } from 'react-router-dom';

interface ServiceItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  link?: string;
  onClick?: () => void;
  altStyle?: boolean;
}

const ServiceItem = ({ icon, title, description, link, onClick, altStyle = false }: ServiceItemProps) => {
  const content = (
    <div className={`p-8 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 flex flex-col items-center text-center group hover:-translate-y-1 h-full 
      ${altStyle ? 'bg-zempro-green' : 'bg-white'}`}>
      <div className={`mb-6 p-4 rounded-full transition-colors duration-300 
        ${altStyle ? 'bg-white group-hover:bg-zempro-gray' : 'bg-zempro-gray group-hover:bg-zempro-green'}`}>
        <div className={`transition-colors duration-300 
          ${altStyle ? 'text-zempro-green group-hover:text-zempro-red' : 'text-zempro-red group-hover:text-white'}`}>
          {icon}
        </div>
      </div>
      <h3 className={`text-xl font-bold mb-4 ${altStyle ? 'text-white' : 'text-zempro-darkGray'}`}>{title}</h3>
      <p className={altStyle ? 'text-white/90' : 'text-gray-600'}>{description}</p>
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
