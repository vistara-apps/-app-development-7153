import React, { useState } from 'react'
import Card from '../components/Card'
import { useApp } from '../context/AppContext'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  Smartphone,
  Calendar
} from 'lucide-react'

export default function Analytics() {
  const { state } = useApp()
  const [timeRange, setTimeRange] = useState('30d')

  // Mock data for charts (in a real app, this would come from your backend)
  const revenueData = [
    { month: 'Jan', revenue: 12000, transactions: 45 },
    { month: 'Feb', revenue: 15000, transactions: 52 },
    { month: 'Mar', revenue: 18000, transactions: 68 },
    { month: 'Apr', revenue: 16000, transactions: 58 },
    { month: 'May', revenue: 22000, transactions: 75 },
    { month: 'Jun', revenue: 25000, transactions: 82 }
  ]

  const deviceTypeData = [
    { name: 'iPhone', value: 45, color: '#3B82F6' },
    { name: 'Samsung', value: 30, color: '#10B981' },
    { name: 'Google', value: 15, color: '#F59E0B' },
    { name: 'Other', value: 10, color: '#6B7280' }
  ]

  const subscriptionGrowth = [
    { month: 'Jan', subscriptions: 12 },
    { month: 'Feb', subscriptions: 18 },
    { month: 'Mar', subscriptions: 25 },
    { month: 'Apr', subscriptions: 32 },
    { month: 'May', subscriptions: 41 },
    { month: 'Jun', subscriptions: 48 }
  ]

  // Calculate key metrics
  const totalRevenue = state.transactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0)
  
  const averageTransactionValue = totalRevenue / state.transactions.filter(t => t.status === 'completed').length || 0
  
  const conversionRate = (state.transactions.filter(t => t.status === 'completed').length / state.customers.length) * 100 || 0

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Analytics</h1>
          <p className="text-text-secondary">Business performance insights and metrics</p>
        </div>
        <div className="flex items-center space-x-2">
          <Calendar className="w-5 h-5 text-gray-400" />
          <select
            className="input-field"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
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
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+12.5%</span>
            <span className="text-text-secondary ml-1">vs last month</span>
          </div>
        </Card>

        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Avg Transaction</p>
              <p className="text-2xl font-bold text-text-primary">${averageTransactionValue.toFixed(0)}</p>
            </div>
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Smartphone className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+8.2%</span>
            <span className="text-text-secondary ml-1">vs last month</span>
          </div>
        </Card>

        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Conversion Rate</p>
              <p className="text-2xl font-bold text-text-primary">{conversionRate.toFixed(1)}%</p>
            </div>
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
            <span className="text-red-500">-2.1%</span>
            <span className="text-text-secondary ml-1">vs last month</span>
          </div>
        </Card>

        <Card variant="metrics">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-text-secondary text-sm">Active Subscriptions</p>
              <p className="text-2xl font-bold text-text-primary">
                {state.customerPlans.filter(cp => cp.status === 'active').length}
              </p>
            </div>
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <div className="flex items-center mt-2 text-sm">
            <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
            <span className="text-green-500">+24.7%</span>
            <span className="text-text-secondary ml-1">vs last month</span>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Trend */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Revenue Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value.toLocaleString()}`, 'Revenue']} />
              <Bar dataKey="revenue" fill="#3B82F6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Device Types */}
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Device Types</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={deviceTypeData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {deviceTypeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Subscription Growth */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Subscription Growth</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={subscriptionGrowth}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="subscriptions" 
              stroke="#10B981" 
              strokeWidth={3}
              dot={{ fill: '#10B981', strokeWidth: 2, r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Performance Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Top Performing Devices</h3>
          <div className="space-y-3">
            {['iPhone 14 Pro', 'Samsung Galaxy S23', 'iPhone 13', 'Google Pixel 7'].map((device, index) => (
              <div key={device} className="flex items-center justify-between py-2">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                    {index + 1}
                  </div>
                  <span className="ml-3 font-medium text-gray-900">{device}</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">${(Math.random() * 1000 + 500).toFixed(0)}</div>
                  <div className="text-xs text-gray-500">{Math.floor(Math.random() * 20 + 5)} sold</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-4">Recent Activity</h3>
          <div className="space-y-3">
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">New trade-in completed</p>
                <p className="text-xs text-gray-500">iPhone 14 Pro - $850 - 2 minutes ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Subscription renewal</p>
                <p className="text-xs text-gray-500">Device Protection Plus - $15.99 - 1 hour ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">Device refurbishment completed</p>
                <p className="text-xs text-gray-500">Samsung Galaxy S22 - 3 hours ago</p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <div className="w-2 h-2 bg-purple-500 rounded-full mt-2"></div>
              <div>
                <p className="text-sm font-medium text-gray-900">New customer registered</p>
                <p className="text-xs text-gray-500">Sarah Johnson - sarah.j@email.com - 5 hours ago</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}