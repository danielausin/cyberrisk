
import React from 'react';
import type { ViewType } from '../../types';
import { DashboardIcon, ShieldIcon, AssetIcon, OpportunityIcon, SettingsIcon, LogoIcon, ControlsIcon } from '../icons/Icons';

interface SidebarProps {
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
}

const NavItem: React.FC<{
  icon: React.ReactNode;
  label: string;
  isActive: boolean;
  onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
  <li>
    <a
      href="#"
      onClick={(e) => { e.preventDefault(); onClick(); }}
      className={`flex items-center p-3 my-1 rounded-lg text-text-light transition-colors duration-200 ${
        isActive ? 'bg-secondary font-semibold' : 'hover:bg-sidebar-accent'
      }`}
    >
      {icon}
      <span className="ml-3">{label}</span>
    </a>
  </li>
);

const Sidebar: React.FC<SidebarProps> = ({ activeView, setActiveView }) => {
  return (
    <aside className="w-64 bg-sidebar text-text-light flex flex-col" aria-label="Sidebar">
      <div className="p-6 border-b border-gray-700 flex items-center space-x-3">
        <LogoIcon className="h-8 w-8 text-accent" />
        <span className="text-xl font-bold self-center whitespace-nowrap">CyberRisk</span>
      </div>
      <div className="flex-1 overflow-y-auto px-4 py-4">
        <ul className="space-y-2">
          <NavItem
            icon={<DashboardIcon className="h-6 w-6" />}
            label="Dashboard"
            isActive={activeView === 'dashboard'}
            onClick={() => setActiveView('dashboard')}
          />
          <NavItem
            icon={<AssetIcon className="h-6 w-6" />}
            label="Gestión de Activos"
            isActive={activeView === 'assets'}
            onClick={() => setActiveView('assets')}
          />
          <NavItem
            icon={<ShieldIcon className="h-6 w-6" />}
            label="Análisis de Riesgos"
            isActive={activeView === 'risks'}
            onClick={() => setActiveView('risks')}
          />
          <NavItem
            icon={<OpportunityIcon className="h-6 w-6" />}
            label="Oportunidades"
            isActive={activeView === 'opportunities'}
            onClick={() => setActiveView('opportunities')}
          />
          <NavItem
            icon={<ControlsIcon className="h-6 w-6" />}
            label="Gestión de Controles"
            isActive={activeView === 'controls'}
            onClick={() => setActiveView('controls')}
          />
        </ul>
      </div>
       <div className="px-4 py-4 border-t border-gray-700">
        <NavItem
          icon={<SettingsIcon className="h-6 w-6" />}
          label="Configuración"
          isActive={false}
          onClick={() => alert('Configuración no implementada')}
        />
      </div>
    </aside>
  );
};

export default Sidebar;