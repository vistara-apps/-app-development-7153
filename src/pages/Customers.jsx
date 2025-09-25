import React, { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import DataTable from '../components/DataTable'
import { useApp } from '../context/AppContext'
import { Plus, Search, Mail, Phone } from 'lucide-react'

export default function Customers() {
  const { state, dispatch } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: ''
  })

  const filteredCustomers = state.customers.filter(customer => 
    customer.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  )

  const customerColumns = [
    {
      key: 'firstName',
      header: 'Name',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">
            {row.firstName} {row.lastName}
          </div>
          <div className="text-gray-500 text-sm">{row.email}</div>
        </div>
      ),
      sortable: true
    },
    {
      key: 'phone',
      header: 'Phone',
      render: (value) => (
        <div className="flex items-center text-gray-900">
          <Phone className="w-4 h-4 mr-2 text-gray-400" />
          {value}
        </div>
      )
    },
    {
      key: 'address',
      header: 'Address',
      render: (value) => (
        <div className="text-gray-900 text-sm max-w-xs truncate">
          {value}
        </div>
      )
    },
    {
      key: 'customerID',
      header: 'Devices',
      render: (customerID) => {
        const deviceCount = state.devices.filter(d => d.customerID === customerID).length
        return (
          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
            {deviceCount} devices
          </span>
        )
      }
    },
    {
      key: 'customerID',
      header: 'Subscriptions',
      render: (customerID) => {
        const subscriptionCount = state.customerPlans.filter(cp => cp.customerID === customerID && cp.status === 'active').length
        return (
          <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
            {subscriptionCount} active
          </span>
        )
      }
    }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    
    const newCustomer = {
      customerID: `cust_${Date.now()}`,
      ...formData
    }
    
    dispatch({ type: 'ADD_CUSTOMER', payload: newCustomer })
    
    setShowModal(false)
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      address: ''
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Customers</h1>
          <p className="text-text-secondary">Manage your customer database</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Add Customer
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-text-primary">{state.customers.length}</div>
            <div className="text-text-secondary text-sm">Total Customers</div>
          </div>
        </Card>
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-text-primary">
              {state.customerPlans.filter(cp => cp.status === 'active').length}
            </div>
            <div className="text-text-secondary text-sm">Active Subscriptions</div>
          </div>
        </Card>
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-text-primary">
              ${state.transactions
                .filter(t => t.status === 'completed')
                .reduce((sum, t) => sum + t.amount, 0)
                .toLocaleString()}
            </div>
            <div className="text-text-secondary text-sm">Total Revenue</div>
          </div>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search customers by name, email, or phone..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </Card>

      {/* Customers Table */}
      <DataTable 
        data={filteredCustomers}
        columns={customerColumns}
        sortable={true}
      />

      {/* Add Customer Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="Add New Customer"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              variant="withLabel"
              label="First Name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              required
            />
            <Input
              variant="withLabel"
              label="Last Name"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              required
            />
          </div>
          
          <Input
            variant="withLabel"
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          
          <Input
            variant="withLabel"
            label="Phone"
            type="tel"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            required
          />
          
          <Input
            variant="withLabel"
            label="Address"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            required
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              Add Customer
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}