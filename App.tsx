
import React, { useState } from 'react';
import type { ViewType } from './types';
import Sidebar from './components/layout/Sidebar';
import Header from './components/layout/Header';
import Dashboard from './components/dashboard/Dashboard';
import AssetList from './components/assets/AssetList';
import OpportunityList from './components/opportunities/OpportunityList';
import RiskAnalysis from './components/risks/RiskAnalysis';
import ControlList from './components/controls/ControlList';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('dashboard');

  const renderContent = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'assets':
        return <AssetList />;
      case 'opportunities':
        return <OpportunityList />;
      case 'risks':
        return <RiskAnalysis />;
      case 'controls':
        return <ControlList />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-background font-sans">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-background">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default App;