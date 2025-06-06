
import React from 'react';
import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex items-center">
      <img 
        src="/lovable-uploads/258a9af7-e3d5-4d1e-8b65-e4cf14867fcb.png" 
        alt="ZEMPRO Logo" 
        className="h-10 w-auto object-contain"
        style={{ filter: 'brightness(0) invert(1)' }}
      />
    </Link>
  );
};

export default Logo;
