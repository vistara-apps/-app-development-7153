import React, { useState } from 'react'
import Card from '../components/Card'
import Button from '../components/Button'
import Input from '../components/Input'
import DataTable from '../components/DataTable'
import { useApp } from '../context/AppContext'
import { Search, Package, RefreshCw, CheckCircle, Clock } from 'lucide-react'
import { format } from 'date-fns'

export default function Inventory() {
  const { state, dispatch } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  // Enhanced devices with inventory status
  const devicesWithStatus = state.devices.map(device => ({
    ...device,
    inventoryStatus: Math.random() > 0.7 ? 'processing' : 
                    Math.random() > 0.5 ? 'refurbishing' : 'ready',
    location: Math.random() > 0.5 ? 'Warehouse A' : 'Warehouse B',
    estimatedValue: device.valuationAmount * (0.9 + Math.random() * 0.2)
  }))

  const filteredDevices = devicesWithStatus.filter(device => {
    const matchesSearch = device.make.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         device.model.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         device.serialNumber.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || device.inventoryStatus === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const statusCounts = {
    total: devicesWithStatus.length,
    ready: devicesWithStatus.filter(d => d.inventoryStatus === 'ready').length,
    processing: devicesWithStatus.filter(d => d.inventoryStatus === 'processing').length,
    refurbishing: devicesWithStatus.filter(d => d.inventoryStatus === 'refurbishing').length
  }

  const inventoryColumns = [
    {
      key: 'make',
      header: 'Device',
      render: (value, row) => (
        <div>
          <div className="font-medium text-gray-900">
            {row.make} {row.model}
          </div>
          <div className="text-gray-500 text-sm font-mono">{row.serialNumber}</div>
        </div>
      ),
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
      key: 'inventoryStatus',
      header: 'Status',
      render: (value) => {
        const statusConfig = {
          ready: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
          processing: { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
          refurbishing: { color: 'bg-blue-100 text-blue-800', icon: RefreshCw }
        }
        const config = statusConfig[value]
        const Icon = config.icon
        
        return (
          <span className={`inline-flex items-center px-2 py-1 text-xs font-semibold rounded-full ${config.color}`}>
            <Icon className="w-3 h-3 mr-1" />
            {value}
          </span>
        )
      }
    },
    {
      key: 'location',
      header: 'Location',
      render: (value) => (
        <div className="flex items-center text-gray-900">
          <Package className="w-4 h-4 mr-2 text-gray-400" />
          {value}
        </div>
      )
    },
    {
      key: 'estimatedValue',
      header: 'Est. Value',
      render: (value) => `$${value.toFixed(2)}`,
      sortable: true
    },
    {
      key: 'valuationDate',
      header: 'Date Added',
      render: (value) => format(new Date(value), 'MMM dd, yyyy'),
      sortable: true
    }
  ]

  const handleStatusUpdate = (deviceId, newStatus) => {
    // In a real app, this would update the backend
    console.log(`Updating device ${deviceId} to status ${newStatus}`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Inventory</h1>
          <p className="text-text-secondary">Track and manage device inventory</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="secondary">
            <RefreshCw className="w-4 h-4 mr-2" />
            Sync Inventory
          </Button>
        </div>
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-text-primary">{statusCounts.total}</div>
            <div className="text-text-secondary text-sm">Total Devices</div>
          </div>
        </Card>
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{statusCounts.ready}</div>
            <div className="text-text-secondary text-sm">Ready for Sale</div>
          </div>
        </Card>
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">{statusCounts.processing}</div>
            <div className="text-text-secondary text-sm">Processing</div>
          </div>
        </Card>
        <Card variant="metrics">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{statusCounts.refurbishing}</div>
            <div className="text-text-secondary text-sm">Refurbishing</div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search devices by make, model, or serial number..."
              className="pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="sm:w-48">
            <select
              className="input-field w-full"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="ready">Ready</option>
              <option value="processing">Processing</option>
              <option value="refurbishing">Refurbishing</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Inventory Table */}
      <DataTable 
        data={filteredDevices}
        columns={inventoryColumns}
        sortable={true}
      />
    </div>
  )
}