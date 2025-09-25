import React, { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import Modal from '../components/Modal'
import DataTable from '../components/DataTable'
import { useApp } from '../context/AppContext'
import { Plus, Search } from 'lucide-react'
import { format } from 'date-fns'

// Mock device valuation API
const getDeviceValuation = async (make, model, condition) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const baseValues = {
    'iPhone 14 Pro': 900,
    'iPhone 13': 650,
    'Samsung Galaxy S23': 750,
    'Samsung Galaxy S22': 550,
    'Google Pixel 7': 450
  }
  
  const conditionMultipliers = {
    'Excellent': 1.0,
    'Good': 0.85,
    'Fair': 0.65,
    'Poor': 0.4
  }
  
  const deviceKey = `${make} ${model}`
  const baseValue = baseValues[deviceKey] || 300
  const multiplier = conditionMultipliers[condition] || 0.5
  
  return Math.round(baseValue * multiplier)
}

export default function TradeIns() {
  const { state, dispatch } = useApp()
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  
  const [formData, setFormData] = useState({
    make: '',
    model: '',
    condition: '',
    serialNumber: '',
    imei: '',
    customerID: ''
  })

  const filteredDevices = state.devices.filter(device => 
    device.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
    device.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
    device.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const deviceColumns = [
    {
      key: 'make',
      header: 'Make',
      sortable: true
    },
    {
      key: 'model',
      header: 'Model',
      sortable: true
    },
    {
      key: 'condition',
      header: 'Condition',
      render: (value) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'Excellent' ? 'bg-green-100 text-green-800' :
          value === 'Good' ? 'bg-blue-100 text-blue-800' :
          value === 'Fair' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'valuationAmount',
      header: 'Valuation',
      render: (value) => `$${value.toFixed(2)}`,
      sortable: true
    },
    {
      key: 'valuationDate',
      header: 'Date',
      render: (value) => format(new Date(value), 'MMM dd, yyyy'),
      sortable: true
    },
    {
      key: 'serialNumber',
      header: 'Serial Number',
      render: (value) => <span className="font-mono text-xs">{value}</span>
    }
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      // Get valuation from mock API
      const valuationAmount = await getDeviceValuation(
        formData.make, 
        formData.model, 
        formData.condition
      )
      
      // Create new device
      const newDevice = {
        deviceID: `dev_${Date.now()}`,
        ...formData,
        valuationAmount,
        valuationDate: new Date().toISOString()
      }
      
      dispatch({ type: 'ADD_DEVICE', payload: newDevice })
      
      // Create transaction
      const newTransaction = {
        transactionID: `trans_${Date.now()}`,
        customerID: formData.customerID,
        deviceID: newDevice.deviceID,
        transactionType: 'trade-in',
        amount: valuationAmount,
        paymentMethod: 'pending',
        status: 'pending',
        transactionDate: new Date().toISOString()
      }
      
      dispatch({ type: 'ADD_TRANSACTION', payload: newTransaction })
      
      setShowModal(false)
      setFormData({
        make: '',
        model: '',
        condition: '',
        serialNumber: '',
        imei: '',
        customerID: ''
      })
    } catch (error) {
      console.error('Error processing trade-in:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Trade-ins</h1>
          <p className="text-text-secondary">Manage device trade-ins and valuations</p>
        </div>
        <Button onClick={() => setShowModal(true)}>
          <Plus className="w-4 h-4 mr-2" />
          New Trade-in
        </Button>
      </div>

      {/* Search */}
      <Card>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <Input
            placeholder="Search devices by make, model, or serial number..."
            className="pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </Card>

      {/* Devices Table */}
      <DataTable 
        data={filteredDevices}
        columns={deviceColumns}
        sortable={true}
      />

      {/* New Trade-in Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title="New Trade-in Valuation"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Input
              variant="withLabel"
              label="Make"
              value={formData.make}
              onChange={(e) => setFormData({ ...formData, make: e.target.value })}
              required
            />
            <Input
              variant="withLabel"
              label="Model"
              value={formData.model}
              onChange={(e) => setFormData({ ...formData, model: e.target.value })}
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Condition
            </label>
            <select
              className="input-field w-full"
              value={formData.condition}
              onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              required
            >
              <option value="">Select condition</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Fair">Fair</option>
              <option value="Poor">Poor</option>
            </select>
          </div>
          
          <Input
            variant="withLabel"
            label="Serial Number"
            value={formData.serialNumber}
            onChange={(e) => setFormData({ ...formData, serialNumber: e.target.value })}
            required
          />
          
          <Input
            variant="withLabel"
            label="IMEI"
            value={formData.imei}
            onChange={(e) => setFormData({ ...formData, imei: e.target.value })}
            required
          />
          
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
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button 
              type="button" 
              variant="secondary" 
              onClick={() => setShowModal(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Processing...' : 'Get Valuation'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  )
}