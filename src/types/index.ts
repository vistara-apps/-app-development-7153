export interface User {
  userID: string;
  email: string;
  role: 'admin' | 'manager' | 'staff';
  companyName: string;
  subscriptionTier: 'free' | 'basic' | 'pro' | 'enterprise';
}

export interface Device {
  deviceID: string;
  make: string;
  model: string;
  serialNumber?: string;
  imei?: string;
  condition: 'excellent' | 'good' | 'fair' | 'poor';
  valuationAmount?: number;
  valuationDate?: Date;
  userID: string;
  customerID?: string;
}

export interface Customer {
  customerID: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  userID: string;
}

export interface Transaction {
  transactionID: string;
  customerID: string;
  deviceID: string;
  transactionType: 'trade-in' | 'upgrade' | 'purchase' | 'subscription';
  amount: number;
  paymentMethod: 'cash' | 'card' | 'store-credit' | 'bank-transfer';
  status: 'pending' | 'completed' | 'cancelled' | 'refunded';
  transactionDate: Date;
  userID: string;
}

export interface SubscriptionPlan {
  planID: string;
  name: string;
  description: string;
  price: number;
  billingFrequency: 'monthly' | 'yearly';
  features: string[];
}

export interface CustomerPlan {
  customerPlanID: string;
  customerID: string;
  planID: string;
  startDate: Date;
  endDate?: Date;
  status: 'active' | 'cancelled' | 'expired';
  nextBillingDate: Date;
}

export interface DeviceValuation {
  make: string;
  model: string;
  condition: string;
  baseValue: number;
  marketMultiplier: number;
  finalValue: number;
}