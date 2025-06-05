
import React from 'react';
import { Link } from 'react-router-dom';

const Logo = () => {
  return (
    <Link to="/" className="flex items-center">
      <div className="bg-zempro-green text-white px-3 py-2 rounded-lg font-bold text-xl">
        ZEMPRO
      </div>
    </Link>
  );
};

export default Logo;
