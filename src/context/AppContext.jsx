import React, { createContext, useContext, useReducer } from 'react'

const AppContext = createContext()

const initialState = {
  user: {
    userID: 'user_123',
    email: 'admin@phonestore.com',
    role: 'admin',
    companyName: 'TechMobile Store',
    subscriptionTier: 'pro'
  },
  devices: [
    {
      deviceID: 'dev_001',
      make: 'Apple',
      model: 'iPhone 14 Pro',
      serialNumber: 'ABC123456',
      imei: '123456789012345',
      condition: 'Excellent',
      valuationAmount: 850,
      valuationDate: new Date().toISOString(),
      customerID: 'cust_001'
    },
    {
      deviceID: 'dev_002',
      make: 'Samsung',
      model: 'Galaxy S23 Ultra',
      serialNumber: 'XYZ789012',
      imei: '987654321098765',
      condition: 'Good',
      valuationAmount: 720,
      valuationDate: new Date().toISOString(),
      customerID: 'cust_002'
    }
  ],
  customers: [
    {
      customerID: 'cust_001',
      firstName: 'John',
      lastName: 'Smith',
      email: 'john.smith@email.com',
      phone: '(555) 123-4567',
      address: '123 Main St, City, State 12345'
    },
    {
      customerID: 'cust_002',
      firstName: 'Sarah',
      lastName: 'Johnson',
      email: 'sarah.j@email.com',
      phone: '(555) 987-6543',
      address: '456 Oak Ave, City, State 12345'
    }
  ],
  transactions: [
    {
      transactionID: 'trans_001',
      customerID: 'cust_001',
      deviceID: 'dev_001',
      transactionType: 'trade-in',
      amount: 850,
      paymentMethod: 'store_credit',
      status: 'completed',
      transactionDate: new Date().toISOString()
    },
    {
      transactionID: 'trans_002',
      customerID: 'cust_002',
      deviceID: 'dev_002',
      transactionType: 'trade-in',
      amount: 720,
      paymentMethod: 'cash',
      status: 'pending',
      transactionDate: new Date().toISOString()
    }
  ],
  subscriptionPlans: [
    {
      planID: 'plan_001',
      name: 'Device Protection Plus',
      description: 'Comprehensive device insurance with accidental damage coverage',
      price: 15.99,
      billingFrequency: 'monthly'
    },
    {
      planID: 'plan_002',
      name: 'Extended Warranty',
      description: '2-year extended warranty beyond manufacturer coverage',
      price: 199.99,
      billingFrequency: 'one-time'
    }
  ],
  customerPlans: [
    {
      customerPlanID: 'cp_001',
      customerID: 'cust_001',
      planID: 'plan_001',
      startDate: new Date().toISOString(),
      endDate: null,
      status: 'active',
      nextBillingDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    }
  ]
}

function appReducer(state, action) {
  switch (action.type) {
    case 'ADD_DEVICE':
      return {
        ...state,
        devices: [...state.devices, action.payload]
      }
    case 'ADD_CUSTOMER':
      return {
        ...state,
        customers: [...state.customers, action.payload]
      }
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [...state.transactions, action.payload]
      }
    case 'UPDATE_TRANSACTION_STATUS':
      return {
        ...state,
        transactions: state.transactions.map(t => 
          t.transactionID === action.payload.id 
            ? { ...t, status: action.payload.status }
            : t
        )
      }
    case 'ADD_CUSTOMER_PLAN':
      return {
        ...state,
        customerPlans: [...state.customerPlans, action.payload]
      }
    default:
      return state
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}