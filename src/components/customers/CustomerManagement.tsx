import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { DataTable } from '../ui/DataTable';
import { useApp } from '../../contexts/AppContext';
import { Customer } from '../../types';
import { Users, Plus, Mail, Phone, MapPin } from 'lucide-react';

export const CustomerManagement: React.FC = () => {
  const { customers, addCustomer } = useApp();
  const [showNewCustomerModal, setShowNewCustomerModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [newCustomerForm, setNewCustomerForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: ''
  });

  const handleAddCustomer = () => {
    if (!newCustomerForm.firstName || !newCustomerForm.lastName || !newCustomerForm.email) return;

    const newCustomer: Customer = {
      customerID: `customer_${Date.now()}`,
      firstName: newCustomerForm.firstName,
      lastName: newCustomerForm.lastName,
      email: newCustomerForm.email,
      phone: newCustomerForm.phone,
      address: newCustomerForm.address,
      userID: '1'
    };

    addCustomer(newCustomer);
    setShowNewCustomerModal(false);
    setNewCustomerForm({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: ''
    });
  };

  const customerColumns = [
    { 
      key: 'firstName' as keyof Customer, 
      label: 'Name',
      render: (value: string, customer: Customer) => `${customer.firstName} ${customer.lastName}`
    },
    { 
      key: 'email' as keyof Customer, 
      label: 'Email',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-gray-400" />
          {value}
        </div>
      )
    },
    { 
      key: 'phone' as keyof Customer, 
      label: 'Phone',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-gray-400" />
          {value || '-'}
        </div>
      )
    },
    { 
      key: 'address' as keyof Customer, 
      label: 'Address',
      render: (value: string) => (
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-gray-400" />
          <span className="truncate max-w-xs">{value || '-'}</span>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Customer Management</h1>
          <p className="text-text-secondary mt-1">Manage your customer database and relationships</p>
        </div>
        <Button onClick={() => setShowNewCustomerModal(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Customer
        </Button>
      </div>

      {/* Customer Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Customers</p>
              <p className="text-2xl font-bold text-text-primary">{customers.length}</p>
            </div>
            <Users className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
        
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Active This Month</p>
              <p className="text-2xl font-bold text-text-primary">{Math.ceil(customers.length * 0.6)}</p>
            </div>
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-green-600" />
            </div>
          </div>
        </Card>
        
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Avg. Order Value</p>
              <p className="text-2xl font-bold text-text-primary">$425</p>
            </div>
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Customers Table */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">All Customers</h3>
          <div className="flex items-center gap-3">
            <Input
              placeholder="Search customers..."
              className="max-w-xs"
            />
          </div>
        </div>
        <DataTable
          data={customers}
          columns={customerColumns}
          onRowClick={setSelectedCustomer}
        />
      </Card>

      {/* Add Customer Modal */}
      <Modal
        isOpen={showNewCustomerModal}
        onClose={() => setShowNewCustomerModal(false)}
        title="Add New Customer"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="First Name"
              value={newCustomerForm.firstName}
              onChange={(e) => setNewCustomerForm({ ...newCustomerForm, firstName: e.target.value })}
              placeholder="John"
            />
            <Input
              label="Last Name"
              value={newCustomerForm.lastName}
              onChange={(e) => setNewCustomerForm({ ...newCustomerForm, lastName: e.target.value })}
              placeholder="Doe"
            />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Email"
              type="email"
              value={newCustomerForm.email}
              onChange={(e) => setNewCustomerForm({ ...newCustomerForm, email: e.target.value })}
              placeholder="john@example.com"
            />
            <Input
              label="Phone"
              value={newCustomerForm.phone}
              onChange={(e) => setNewCustomerForm({ ...newCustomerForm, phone: e.target.value })}
              placeholder="+1-555-0123"
            />
          </div>
          
          <Input
            label="Address"
            value={newCustomerForm.address}
            onChange={(e) => setNewCustomerForm({ ...newCustomerForm, address: e.target.value })}
            placeholder="123 Main St, City, State 12345"
          />
          
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => setShowNewCustomerModal(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddCustomer}
              disabled={!newCustomerForm.firstName || !newCustomerForm.lastName || !newCustomerForm.email}
            >
              Add Customer
            </Button>
          </div>
        </div>
      </Modal>

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <Modal
          isOpen={!!selectedCustomer}
          onClose={() => setSelectedCustomer(null)}
          title="Customer Details"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium text-text-primary">Contact Information</h4>
                <div className="mt-2 space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">Name:</span> {selectedCustomer.firstName} {selectedCustomer.lastName}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Email:</span> {selectedCustomer.email}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Phone:</span> {selectedCustomer.phone || 'Not provided'}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Address:</span> {selectedCustomer.address || 'Not provided'}
                  </p>
                </div>
              </div>
              
              <div>
                <h4 className="font-medium text-text-primary">Activity Summary</h4>
                <div className="mt-2 space-y-2">
                  <p className="text-sm">
                    <span className="font-medium">Total Transactions:</span> 0
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Total Spent:</span> $0
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Last Activity:</span> Never
                  </p>
                </div>
              </div>
            </div>
            
            <div className="flex gap-3 justify-end pt-4">
              <Button variant="outline" onClick={() => setSelectedCustomer(null)}>
                Close
              </Button>
              <Button>
                Edit Customer
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};