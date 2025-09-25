import React from 'react'
import Card from '../components/Card'
import DataTable from '../components/DataTable'
import { useApp } from '../context/AppContext'
import { 
  TrendingUp, 
  Smartphone, 
  Users, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react'
import { format } from 'date-fns'

export default function Dashboard() {
  const { state } = useApp()

  // Calculate metrics
  const totalRevenue = state.transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const pendingTransactions = state.transactions.filter(t => t.status === 'pending').length
  const totalCustomers = state.customers.length
  const activeSubscriptions = state.customerPlans.filter(cp => cp.status === 'active').length

  // Recent transactions for display
  const recentTransactions = state.transactions
    .slice(0, 5)
    .map(transaction => {
      const customer = state.customers.find(c => c.customerID === transaction.customerID)
      const device = state.devices.find(d => d.deviceID === transaction.deviceID)
      return {
        ...transaction,
        customerName: customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown',
        deviceName: device ? `${device.make} ${device.model}` : 'Unknown Device'
      }
    })

  const transactionColumns = [
    {
      key: 'transactionID',
      header: 'Transaction ID',
      render: (value) => <span className="font-mono text-xs">{value}</span>
    },
    {
      key: 'customerName',
      header: 'Customer'
    },
    {
      key: 'deviceName',
      header: 'Device'
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (value) => `$${value.toFixed(2)}`
    },
    {
      key: 'status',
      header: 'Status',
      render: (value) => (
        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
          value === 'completed' ? 'bg-green-100 text-green-800' :
          value === 'pending' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      )
    },
    {
      key: 'transactionDate',
      header: 'Date',
      render: (value) => format(new Date(value), 'MMM dd, yyyy')
    }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary">Monitor your trade-in business performance</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Revenue</p>
              <p className="text-2xl font-bold text-text-primary">${totalRevenue.toLocaleString()}</p>
            </div>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <div className="flex items-center mt-2 text-sm">
            <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">12%</span>
            <span className="text-text-secondary ml-1">from last month</span>
          </div>
        </Card>

        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Devices</p>
              <p className="text-2xl font-bold text-text-primary">{state.devices.length}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="flex items-center mt-2 text-sm">
            <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">8%</span>
            <span className="text-text-secondary ml-1">from last month</span>
          </div>
        </Card>

        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Total Customers</p>
              <p className="text-2xl font-bold text-text-primary">{totalCustomers}</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="flex items-center mt-2 text-sm">
            <ArrowUpRight className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">15%</span>
            <span className="text-text-secondary ml-1">from last month</span>
          </div>
        </Card>

        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Subscriptions</p>
              <p className="text-2xl font-bold text-text-primary">{activeSubscriptions}</p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="flex items-center mt-2 text-sm">
            <ArrowDownRight className="w-4 h-4 text-red-500 mr-1" />
            <span className="text-red-500">3%</span>
            <span className="text-text-secondary ml-1">from last month</span>
          </div>
        </Card>
      </div>

      {/* Recent Transactions */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-text-primary">Recent Transactions</h2>
          <button className="text-primary hover:text-blue-700 text-sm font-medium">
            View all
          </button>
        </div>
        <DataTable 
          data={recentTransactions}
          columns={transactionColumns}
          sortable={true}
        />
      </div>
    </div>
  )
}