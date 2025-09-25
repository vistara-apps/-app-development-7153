import React from 'react';
import { Card } from '../ui/Card';
import { useApp } from '../../contexts/AppContext';
import { DollarSign, Smartphone, Users, TrendingUp } from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { devices, customers, transactions } = useApp();

  const totalRevenue = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const metrics = [
    {
      title: 'Total Revenue',
      value: `$${totalRevenue.toLocaleString()}`,
      change: '+12.5%',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      title: 'Devices Processed',
      value: devices.length.toString(),
      change: '+8.2%',
      icon: Smartphone,
      color: 'text-blue-600'
    },
    {
      title: 'Active Customers',
      value: customers.length.toString(),
      change: '+5.1%',
      icon: Users,
      color: 'text-purple-600'
    },
    {
      title: 'Avg. Valuation',
      value: `$${Math.round(devices.reduce((sum, d) => sum + (d.valuationAmount || 0), 0) / devices.length) || 0}`,
      change: '+2.8%',
      icon: TrendingUp,
      color: 'text-orange-600'
    }
  ];

  const recentTransactions = transactions.slice(0, 5);
  const recentDevices = devices.slice(0, 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-1">Welcome to TradeFlow Pro</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card key={index} variant="metrics">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-text-secondary">{metric.title}</p>
                  <p className="text-2xl font-bold text-text-primary mt-1">{metric.value}</p>
                  <p className={`text-sm mt-1 ${metric.color}`}>{metric.change}</p>
                </div>
                <div className={`p-3 rounded-full bg-gray-100`}>
                  <Icon className={`w-6 h-6 ${metric.color}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Transactions</h3>
          <div className="space-y-3">
            {recentTransactions.map((transaction) => (
              <div key={transaction.transactionID} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-text-primary">{transaction.transactionType}</p>
                  <p className="text-sm text-text-secondary">
                    {transaction.transactionDate.toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-text-primary">${transaction.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    transaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                    transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {transaction.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Devices */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Devices</h3>
          <div className="space-y-3">
            {recentDevices.map((device) => (
              <div key={device.deviceID} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div>
                  <p className="font-medium text-text-primary">{device.make} {device.model}</p>
                  <p className="text-sm text-text-secondary">Condition: {device.condition}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-text-primary">
                    ${device.valuationAmount || 0}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {device.valuationDate?.toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};