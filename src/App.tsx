import React, { useState } from 'react';
import { AppProvider } from './contexts/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './components/dashboard/Dashboard';
import { DeviceValuation } from './components/devices/DeviceValuation';
import { CustomerManagement } from './components/customers/CustomerManagement';
import { TransactionManagement } from './components/transactions/TransactionManagement';
import { SubscriptionManagement } from './components/subscriptions/SubscriptionManagement';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'devices':
        return <DeviceValuation />;
      case 'customers':
        return <CustomerManagement />;
      case 'transactions':
        return <TransactionManagement />;
      case 'subscriptions':
        return <SubscriptionManagement />;
      case 'inventory':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-text-primary">Inventory Management</h1>
            <div className="bg-surface rounded-lg shadow-card p-8 text-center">
              <p className="text-text-secondary">Inventory management features coming soon...</p>
            </div>
          </div>
        );
      case 'analytics':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-text-primary">Analytics</h1>
            <div className="bg-surface rounded-lg shadow-card p-8 text-center">
              <p className="text-text-secondary">Advanced analytics features coming soon...</p>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-semibold text-text-primary">Settings</h1>
            <div className="bg-surface rounded-lg shadow-card p-8 text-center">
              <p className="text-text-secondary">Settings panel coming soon...</p>
            </div>
          </div>
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <AppProvider>
      <div className="flex min-h-screen bg-bg">
        {/* Mobile menu button */}
        <div className="lg:hidden">
          {/* Mobile sidebar would go here */}
        </div>
        
        {/* Desktop sidebar */}
        <div className="hidden lg:block">
          <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        </div>
        
        {/* Main content */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Mobile header */}
          <div className="lg:hidden bg-surface border-b px-4 py-3">
            <h1 className="text-lg font-semibold text-text-primary">TradeFlow Pro</h1>
          </div>
          
          {/* Content area */}
          <main className="flex-1 p-4 lg:p-8 overflow-auto">
            <div className="max-w-7xl mx-auto">
              {renderContent()}
            </div>
          </main>
        </div>
      </div>
    </AppProvider>
  );
}

export default App;