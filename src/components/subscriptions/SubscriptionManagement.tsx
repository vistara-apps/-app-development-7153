import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { DataTable } from '../ui/DataTable';
import { Modal } from '../ui/Modal';
import { useApp } from '../../contexts/AppContext';
import { SubscriptionPlan, CustomerPlan } from '../../types';
import { Shield, Users, DollarSign, Plus } from 'lucide-react';

export const SubscriptionManagement: React.FC = () => {
  const { subscriptionPlans, customerPlans, customers } = useApp();
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [showNewPlanModal, setShowNewPlanModal] = useState(false);

  const getCustomerName = (customerID: string) => {
    const customer = customers.find(c => c.customerID === customerID);
    return customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown';
  };

  const activePlans = customerPlans.filter(cp => cp.status === 'active').length;
  const totalRevenue = customerPlans
    .filter(cp => cp.status === 'active')
    .reduce((sum, cp) => {
      const plan = subscriptionPlans.find(p => p.planID === cp.planID);
      return sum + (plan?.price || 0);
    }, 0);

  const planColumns = [
    { key: 'name' as keyof SubscriptionPlan, label: 'Plan Name' },
    { key: 'description' as keyof SubscriptionPlan, label: 'Description' },
    { 
      key: 'price' as keyof SubscriptionPlan, 
      label: 'Price',
      render: (value: number, plan: SubscriptionPlan) => `$${value}/${plan.billingFrequency === 'monthly' ? 'mo' : 'yr'}`
    },
    { 
      key: 'billingFrequency' as keyof SubscriptionPlan, 
      label: 'Billing',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'monthly' ? 'bg-blue-100 text-blue-800' : 'bg-purple-100 text-purple-800'
        }`}>
          {value}
        </span>
      )
    }
  ];

  const customerPlanColumns = [
    { 
      key: 'customerID' as keyof CustomerPlan, 
      label: 'Customer',
      render: (value: string) => getCustomerName(value)
    },
    { 
      key: 'planID' as keyof CustomerPlan, 
      label: 'Plan',
      render: (value: string) => {
        const plan = subscriptionPlans.find(p => p.planID === value);
        return plan?.name || 'Unknown Plan';
      }
    },
    { 
      key: 'startDate' as keyof CustomerPlan, 
      label: 'Start Date',
      render: (value: Date) => new Date(value).toLocaleDateString()
    },
    { 
      key: 'nextBillingDate' as keyof CustomerPlan, 
      label: 'Next Billing',
      render: (value: Date) => new Date(value).toLocaleDateString()
    },
    { 
      key: 'status' as keyof CustomerPlan, 
      label: 'Status',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'active' ? 'bg-green-100 text-green-800' :
          value === 'cancelled' ? 'bg-red-100 text-red-800' :
          'bg-gray-100 text-gray-800'
        }`}>
          {value}
        </span>
      )
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Subscription Management</h1>
          <p className="text-text-secondary mt-1">Manage subscription plans and customer enrollments</p>
        </div>
        <Button onClick={() => setShowNewPlanModal(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Create Plan
        </Button>
      </div>

      {/* Subscription Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Active Plans</p>
              <p className="text-2xl font-bold text-text-primary">{activePlans}</p>
            </div>
            <Shield className="w-8 h-8 text-blue-600" />
          </div>
        </Card>
        
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Monthly Revenue</p>
              <p className="text-2xl font-bold text-text-primary">${totalRevenue.toLocaleString()}</p>
            </div>
            <DollarSign className="w-8 h-8 text-green-600" />
          </div>
        </Card>
        
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Plans</p>
              <p className="text-2xl font-bold text-text-primary">{subscriptionPlans.length}</p>
            </div>
            <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-purple-600" />
            </div>
          </div>
        </Card>
        
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Subscribers</p>
              <p className="text-2xl font-bold text-text-primary">{customerPlans.length}</p>
            </div>
            <Users className="w-8 h-8 text-orange-600" />
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Available Plans */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Available Plans</h3>
          <DataTable
            data={subscriptionPlans}
            columns={planColumns}
            onRowClick={setSelectedPlan}
          />
        </Card>

        {/* Customer Subscriptions */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Customer Subscriptions</h3>
          <DataTable
            data={customerPlans}
            columns={customerPlanColumns}
          />
        </Card>
      </div>

      {/* Plan Detail Modal */}
      {selectedPlan && (
        <Modal
          isOpen={!!selectedPlan}
          onClose={() => setSelectedPlan(null)}
          title="Subscription Plan Details"
          size="lg"
        >
          <div className="space-y-6">
            <div className="bg-gray-50 p-4 rounded-lg">
              <h4 className="text-lg font-semibold text-text-primary">{selectedPlan.name}</h4>
              <p className="text-text-secondary mt-1">{selectedPlan.description}</p>
              <div className="mt-3 flex items-center gap-4">
                <span className="text-2xl font-bold text-primary">
                  ${selectedPlan.price}
                </span>
                <span className="text-text-secondary">
                  per {selectedPlan.billingFrequency === 'monthly' ? 'month' : 'year'}
                </span>
              </div>
            </div>
            
            <div>
              <h5 className="font-medium text-text-primary mb-2">Features Included:</h5>
              <ul className="list-disc list-inside space-y-1">
                {selectedPlan.features.map((feature, index) => (
                  <li key={index} className="text-sm text-text-secondary">{feature}</li>
                ))}
              </ul>
            </div>
            
            <div className="flex gap-3 justify-end pt-4 border-t">
              <Button variant="outline" onClick={() => setSelectedPlan(null)}>
                Close
              </Button>
              <Button variant="destructive">
                Delete Plan
              </Button>
              <Button>
                Edit Plan
              </Button>
            </div>
          </div>
        </Modal>
      )}

      {/* Create Plan Modal */}
      <Modal
        isOpen={showNewPlanModal}
        onClose={() => setShowNewPlanModal(false)}
        title="Create New Subscription Plan"
        size="lg"
      >
        <div className="space-y-4">
          <p className="text-text-secondary">This feature will be available in the next update.</p>
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => setShowNewPlanModal(false)}>
              Close
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};