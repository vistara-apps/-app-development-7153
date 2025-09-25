import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Device, Customer, Transaction, SubscriptionPlan, CustomerPlan } from '../types';

interface AppContextType {
  user: User | null;
  devices: Device[];
  customers: Customer[];
  transactions: Transaction[];
  subscriptionPlans: SubscriptionPlan[];
  customerPlans: CustomerPlan[];
  addDevice: (device: Device) => void;
  addCustomer: (customer: Customer) => void;
  addTransaction: (transaction: Transaction) => void;
  updateDevice: (deviceID: string, updates: Partial<Device>) => void;
  getDeviceValuation: (make: string, model: string, condition: string) => Promise<number>;
  isLoading: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

// Mock data
const mockUser: User = {
  userID: '1',
  email: 'admin@tradeflow.com',
  role: 'admin',
  companyName: 'TechTrade Solutions',
  subscriptionTier: 'pro'
};

const mockDevices: Device[] = [
  {
    deviceID: '1',
    make: 'Apple',
    model: 'iPhone 14 Pro',
    serialNumber: 'ABC123456',
    imei: '123456789012345',
    condition: 'excellent',
    valuationAmount: 850,
    valuationDate: new Date(),
    userID: '1',
    customerID: '1'
  },
  {
    deviceID: '2',
    make: 'Samsung',
    model: 'Galaxy S23',
    condition: 'good',
    valuationAmount: 650,
    valuationDate: new Date(),
    userID: '1',
    customerID: '2'
  }
];

const mockCustomers: Customer[] = [
  {
    customerID: '1',
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@example.com',
    phone: '+1-555-0123',
    address: '123 Main St, City, State 12345',
    userID: '1'
  },
  {
    customerID: '2',
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane@example.com',
    phone: '+1-555-0124',
    address: '456 Oak Ave, City, State 12345',
    userID: '1'
  }
];

const mockTransactions: Transaction[] = [
  {
    transactionID: '1',
    customerID: '1',
    deviceID: '1',
    transactionType: 'trade-in',
    amount: 850,
    paymentMethod: 'store-credit',
    status: 'completed',
    transactionDate: new Date(),
    userID: '1'
  }
];

const mockSubscriptionPlans: SubscriptionPlan[] = [
  {
    planID: '1',
    name: 'Device Protection Plus',
    description: 'Comprehensive device protection and warranty',
    price: 12.99,
    billingFrequency: 'monthly',
    features: ['Accidental damage coverage', 'Theft protection', '24/7 support']
  },
  {
    planID: '2',
    name: 'Upgrade Assurance',
    description: 'Annual upgrade protection plan',
    price: 149.99,
    billingFrequency: 'yearly',
    features: ['Annual upgrade guarantee', 'Trade-in value protection', 'Priority service']
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user] = useState<User | null>(mockUser);
  const [devices, setDevices] = useState<Device[]>(mockDevices);
  const [customers, setCustomers] = useState<Customer[]>(mockCustomers);
  const [transactions, setTransactions] = useState<Transaction[]>(mockTransactions);
  const [subscriptionPlans] = useState<SubscriptionPlan[]>(mockSubscriptionPlans);
  const [customerPlans, setCustomerPlans] = useState<CustomerPlan[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const addDevice = (device: Device) => {
    setDevices(prev => [...prev, device]);
  };

  const addCustomer = (customer: Customer) => {
    setCustomers(prev => [...prev, customer]);
  };

  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [...prev, transaction]);
  };

  const updateDevice = (deviceID: string, updates: Partial<Device>) => {
    setDevices(prev => prev.map(device => 
      device.deviceID === deviceID ? { ...device, ...updates } : device
    ));
  };

  // Mock device valuation API
  const getDeviceValuation = async (make: string, model: string, condition: string): Promise<number> => {
    setIsLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock valuation logic
    const baseValues: Record<string, Record<string, number>> = {
      'Apple': {
        'iPhone 15 Pro': 1000,
        'iPhone 15': 800,
        'iPhone 14 Pro': 850,
        'iPhone 14': 650,
        'iPhone 13': 550,
        'iPhone 12': 450
      },
      'Samsung': {
        'Galaxy S24': 900,
        'Galaxy S23': 700,
        'Galaxy S22': 550,
        'Galaxy Note 20': 500
      },
      'Google': {
        'Pixel 8': 600,
        'Pixel 7': 450,
        'Pixel 6': 350
      }
    };

    const conditionMultipliers: Record<string, number> = {
      'excellent': 1.0,
      'good': 0.85,
      'fair': 0.65,
      'poor': 0.40
    };

    const baseValue = baseValues[make]?.[model] || 200;
    const multiplier = conditionMultipliers[condition] || 0.5;
    const finalValue = Math.round(baseValue * multiplier);

    setIsLoading(false);
    return finalValue;
  };

  const value: AppContextType = {
    user,
    devices,
    customers,
    transactions,
    subscriptionPlans,
    customerPlans,
    addDevice,
    addCustomer,
    addTransaction,
    updateDevice,
    getDeviceValuation,
    isLoading
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};