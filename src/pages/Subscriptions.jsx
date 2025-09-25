import React, { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import DataTable from '../components/DataTable'
import { useApp } from '../context/AppContext'
import { Plus, Search, CreditCard, Calendar } from 'lucide-react'
import { format, addDays } from 'date-fns'

export default function Subscriptions() {
  const { state, dispatch } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  
  const [formData, setFormData] = useState({
    customerID: '',
    planID: ''
  })

  // Enhanced customer plans with customer details
  const customerPlansWithDetails = state.customerPlans.map(cp => {
    const customer = state.customers.find(c => c.customerID === cp.customerID)
    const plan = state.subscriptionPlans.find(p => p.planID === cp.planID)
    return {
      ...cp,
      customerName: customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown',
      customerEmail: customer ? customer.email : 'Unknown',
      planName: plan ? plan.name : 'Unknown Plan',
      planPrice: plan ? plan.price : 0,
      billingFrequency: plan ? plan.billingFrequency : 'monthly'
    }
  })

  const filteredPlans = customerPlansWithDetails.filter(plan => 
    plan.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    plan.customerEmail.toLowerCase().includes(searchTerm.toLowerCase()) ||
    plan.planName.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const subscriptionColumns = [
    {
      key: 'customerName',
      header: 'Customer',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-gray-500 text-sm">{row.customerEmail}</div>
        </div>
      ),
      sortable: true
    },
    {
      key: 'planName',
      header: 'Plan',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          <div className="text-gray-500 text-sm">
            ${row.planPrice}/{row.billingFrequency}
          </div>
        </div>
      )
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'active' ? 'bg-green-100 text-green-800' :
          value === 'cancelled' ? 'bg-red-100 text-red-800' :
          'bg-yellow-100 text-yellow-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'startDate',
      header: 'Start Date',
      render: (value) => format(new Date(value), 'MMM dd, yyyy'),
      sortable: true
    },
    {
      key: 'nextBillingDate',
      header: 'Next Billing',
      render: (value) => value ? (
        <div className="flex items-center text-gray-900">
          <Calendar className="w-4 h-4 mr-2 text-gray-400" />
          {format(new Date(value), 'MMM dd, yyyy')}
        </div>
      ) : '-'
    },
    {
      key: 'planPrice',
      header: 'Revenue',
      render: (value, row) => {
        const monthlyRevenue = row.billingFrequency === 'monthly' ? value : value / 12
        return `$${monthlyRevenue.toFixed(2)}/mo`
      },
      sortable: true
    }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newCustomerPlan = {
      customerPlanID: `cp_${Date.now()}`,
      ...formData,
      startDate: new Date().toISOString(),
      endDate: null,
      status: 'active',
      nextBillingDate: addDays(new Date(), 30).toISOString()
    }
    
    dispatch({ type: 'ADD_CUSTOMER_PLAN', payload: newCustomerPlan })
    
    setShowModal(false)
    setFormData({
      customerID: '',
      planID: ''
    })
  }

  // Calculate subscription metrics
  const activeSubscriptions = customerPlansWithDetails.filter(cp => cp.status === 'active')
  const monthlyRevenue = activeSubscriptions.reduce((sum, cp) => {
    const monthlyAmount = cp.billingFrequency === 'monthly' ? cp.planPrice : cp.planPrice / 12
    return sum + monthlyAmount
  }, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Subscriptions</h1>
          <p className="text-text-secondary">Manage customer subscription plans</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Subscription
        </Button>
      </div>

      {/* Revenue Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-text-primary">{activeSubscriptions.length}</div>
            <div className="text-text-secondary text-sm">Active Subscriptions</div>
          </div>
        </Card>
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">${monthlyRevenue.toFixed(0)}</div>
            <div className="text-text-secondary text-sm">Monthly Revenue</div>
          </div>
        </Card>
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">${(monthlyRevenue * 12).toFixed(0)}</div>
            <div className="text-text-secondary text-sm">Annual Revenue</div>
          </div>
        </Card>
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {activeSubscriptions.length > 0 ? (monthlyRevenue / activeSubscriptions.length).toFixed(0) : 0}
            </div>
            <div className="text-text-secondary text-sm">Avg. Revenue/Customer</div>
          </div>
        </Card>
      </div>

      {/* Available Plans */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Available Plans</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {state.subscriptionPlans.map(plan => (
            <div key={plan.planID} className="border border-gray-200 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-gray-900">{plan.name}</h4>
                <div className="flex items-center text-primary">
                  <CreditCard className="w-4 h-4 mr-1" />
                  <span className="font-semibold">${plan.price}</span>
                  <span className="text-sm text-gray-500">/{plan.billingFrequency}</span>
                </div>
              </div>
              <p className="text-gray-600 text-sm">{plan.description}</p>
            </div>
          ))}
        </div>
      </Card>

      {/* Search */}
      <Card>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search subscriptions by customer or plan..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </Card>

      {/* Subscriptions Table */}
      <DataTable 
        data={filteredPlans}
        columns={subscriptionColumns}
        sortable={true}
      />

      {/* Add Subscription Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Subscription"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Customer
            </label>
            <select
              className="input-field w-full"
              value={formData.customerID}
              onChange={(e) => setFormData({ ...formData, customerID: e.target.value })}
              required
            >
              <option value="">Select customer</option>
              {state.customers.map(customer => (
                <option key={customer.customerID} value={customer.customerID}>
                  {customer.firstName} {customer.lastName} - {customer.email}
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subscription Plan
            </label>
            <select
              className="input-field w-full"
              value={formData.planID}
              onChange={(e) => setFormData({ ...formData, planID: e.target.value })}
              required
            >
              <option value="">Select plan</option>
              {state.subscriptionPlans.map(plan => (
                <option key={plan.planID} value={plan.planID}>
                  {plan.name} - ${plan.price}/{plan.billingFrequency}
                </option>
              ))}
            </select>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Subscription
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}