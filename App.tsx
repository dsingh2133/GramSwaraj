import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import GrievancePortal from './components/GrievancePortal';
import Chatbot from './components/Chatbot';
import SchemeFinder from './components/SchemeFinder';
import ServiceHub from './components/ServiceHub';
import InfraMonitor from './components/InfraMonitor';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'grievance':
        return <GrievancePortal />;
      case 'chatbot':
        return <Chatbot />;
      case 'schemes':
        return <SchemeFinder />;
      case 'services':
        return <ServiceHub />;
      case 'infra':
        return <InfraMonitor />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} onNavigate={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
