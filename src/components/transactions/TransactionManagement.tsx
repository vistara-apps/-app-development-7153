import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { DataTable } from '../ui/DataTable';
import { Modal } from '../ui/Modal';
import { useApp } from '../../contexts/AppContext';
import { Transaction } from '../../types';
import { CreditCard, TrendingUp, DollarSign, Plus } from 'lucide-react';

export const TransactionManagement: React.FC = () => {
  const { transactions, customers, devices } = useApp();
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const getCustomerName = (customerID: string) => {
    const customer = customers.find(c => c.customerID === customerID);
    return customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown';
  };

  const getDeviceInfo = (deviceID: string) => {
    const device = devices.find(d => d.deviceID === deviceID);
    return device ? `${device.make} ${device.model}` : 'Unknown Device';
  };

  const totalRevenue = transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const pendingTransactions = transactions.filter(t => t.status === 'pending').length;
  const completedTransactions = transactions.filter(t => t.status === 'completed').length;

  const transactionColumns = [
    { 
      key: 'transactionID' as keyof Transaction, 
      label: 'ID',
      render: (value: string) => (
        <span className="font-mono text-sm">{value.slice(-8)}</span>
      )
    },
    { 
      key: 'customerID' as keyof Transaction, 
      label: 'Customer',
      render: (value: string) => getCustomerName(value)
    },
    { 
      key: 'deviceID' as keyof Transaction, 
      label: 'Device',
      render: (value: string) => getDeviceInfo(value)
    },
    { 
      key: 'transactionType' as keyof Transaction, 
      label: 'Type',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'trade-in' ? 'bg-blue-100 text-blue-800' :
          value === 'upgrade' ? 'bg-green-100 text-green-800' :
          value === 'purchase' ? 'bg-purple-100 text-purple-800' :
          'bg-orange-100 text-orange-800'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'amount' as keyof Transaction, 
      label: 'Amount',
      render: (value: number) => `$${value.toLocaleString()}`
    },
    { 
      key: 'status' as keyof Transaction, 
      label: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'completed' ? 'bg-green-100 text-green-800' :
          value === 'pending' ? 'bg-yellow-100 text-yellow-800' :
          value === 'cancelled' ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'transactionDate' as keyof Transaction, 
      label: 'Date',
      render: (value: Date) => new Date(value).toLocaleDateString()
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Transaction Management</h1>
          <p className="text-text-secondary mt-1">Monitor and manage all transactions</p>
        </div>
        <Button className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          New Transaction
        </Button>
      </div>

      {/* Transaction Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Revenue</p>
              <p className="text-2xl font-bold text-text-primary">${totalRevenue.toLocaleString()}</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Completed</p>
              <p className="text-2xl font-bold text-text-primary">{completedTransactions}</p>
            </div>
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>
        
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Pending</p>
              <p className="text-2xl font-bold text-text-primary">{pendingTransactions}</p>
            </div>
            <div className="w-8 h-8 bg-yellow-100 rounded-full flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-yellow-600" />
            </div>
          </div>
        </Card>
        
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Avg. Value</p>
              <p className="text-2xl font-bold text-text-primary">
                ${transactions.length > 0 ? Math.round(totalRevenue / transactions.length) : 0}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
      </div>

      {/* Transactions Table */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">All Transactions</h3>
          <div className="flex items-center gap-3">
            <select className="px-3 py-2 border border-gray-300 rounded-md text-sm">
              <option value="">All Statuses</option>
              <option value="completed">Completed</option>
              <option value="pending">Pending</option>
              <option value="cancelled">Cancelled</option>
            </select>
            <select className="px-3 py-2 border border-gray-300 rounded-md text-sm">
              <option value="">All Types</option>
              <option value="trade-in">Trade-in</option>
              <option value="upgrade">Upgrade</option>
              <option value="purchase">Purchase</option>
              <option value="subscription">Subscription</option>
            </select>
          </div>
        </div>
        <DataTable
          data={transactions}
          columns={transactionColumns}
          onRowClick={setSelectedTransaction}
        />
      </Card>

      {/* Transaction Detail Modal */}
      {selectedTransaction && (
        <Modal
          isOpen={!!selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
          title="Transaction Details"
          size="lg"
        >
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium text-text-primary mb-3">Transaction Information</h4>
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">ID:</span> {selectedTransaction.transactionID}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Type:</span> {selectedTransaction.transactionType}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Amount:</span> ${selectedTransaction.amount.toLocaleString()}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Payment Method:</span> {selectedTransaction.paymentMethod}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Status:</span> 
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs ${
                      selectedTransaction.status === 'completed' ? 'bg-green-100 text-green-800' :
                      selectedTransaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {selectedTransaction.status}
                    </span>
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Date:</span> {selectedTransaction.transactionDate.toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-text-primary mb-3">Customer & Device</h4>
                <div className="space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">Customer:</span> {getCustomerName(selectedTransaction.customerID)}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Device:</span> {getDeviceInfo(selectedTransaction.deviceID)}
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button variant="outline" onClick={() => setSelectedTransaction(null)}>
                Close
              </Button>
              {selectedTransaction.status === 'pending' && (
                <>
                  <Button variant="destructive">
                    Cancel Transaction
                  </Button>
                  <Button>
                    Complete Transaction
                  </Button>
                </>
              )}
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};