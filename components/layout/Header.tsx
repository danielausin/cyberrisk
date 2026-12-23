
import React from 'react';
import { BellIcon, UserCircleIcon } from '../icons/Icons';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm p-4 flex justify-between items-center">
      <h1 className="text-2xl font-semibold text-text-main">Plataforma de Gestión de Riesgos</h1>
      <div className="flex items-center space-x-4">
        <button className="text-gray-500 hover:text-primary transition-colors">
          <BellIcon className="h-6 w-6" />
        </button>
        <div className="flex items-center space-x-2">
            <UserCircleIcon className="h-8 w-8 text-gray-400" />
            <span className="text-text-muted font-medium">Admin</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
