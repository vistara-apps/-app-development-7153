import React, { useState } from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
import { Modal } from '../ui/Modal';
import { DataTable } from '../ui/DataTable';
import { useApp } from '../../contexts/AppContext';
import { Device } from '../../types';
import { Smartphone, Search, Plus } from 'lucide-react';

export const DeviceValuation: React.FC = () => {
  const { devices, addDevice, getDeviceValuation, isLoading } = useApp();
  const [showNewDeviceModal, setShowNewDeviceModal] = useState(false);
  const [showQuoteModal, setShowQuoteModal] = useState(false);
  const [selectedDevice, setSelectedDevice] = useState<Device | null>(null);
  const [quoteForm, setQuoteForm] = useState({
    make: '',
    model: '',
    condition: 'good' as Device['condition']
  });
  const [quoteResult, setQuoteResult] = useState<number | null>(null);
  const [newDeviceForm, setNewDeviceForm] = useState({
    make: '',
    model: '',
    condition: 'good' as Device['condition'],
    serialNumber: '',
    imei: ''
  });

  const handleGetQuote = async () => {
    if (!quoteForm.make || !quoteForm.model) return;
    
    const valuation = await getDeviceValuation(quoteForm.make, quoteForm.model, quoteForm.condition);
    setQuoteResult(valuation);
    setShowQuoteModal(true);
  };

  const handleAddDevice = async () => {
    if (!newDeviceForm.make || !newDeviceForm.model) return;

    const valuation = await getDeviceValuation(newDeviceForm.make, newDeviceForm.model, newDeviceForm.condition);
    
    const newDevice: Device = {
      deviceID: `device_${Date.now()}`,
      make: newDeviceForm.make,
      model: newDeviceForm.model,
      condition: newDeviceForm.condition,
      serialNumber: newDeviceForm.serialNumber || undefined,
      imei: newDeviceForm.imei || undefined,
      valuationAmount: valuation,
      valuationDate: new Date(),
      userID: '1'
    };

    addDevice(newDevice);
    setShowNewDeviceModal(false);
    setNewDeviceForm({
      make: '',
      model: '',
      condition: 'good',
      serialNumber: '',
      imei: ''
    });
  };

  const deviceColumns = [
    { key: 'make' as keyof Device, label: 'Make' },
    { key: 'model' as keyof Device, label: 'Model' },
    { 
      key: 'condition' as keyof Device, 
      label: 'Condition',
      render: (value: string) => (
        <span className={`px-2 py-1 rounded-full text-xs ${
          value === 'excellent' ? 'bg-green-100 text-green-800' :
          value === 'good' ? 'bg-blue-100 text-blue-800' :
          value === 'fair' ? 'bg-yellow-100 text-yellow-800' :
          'bg-red-100 text-red-800'
        }`}>
          {value}
        </span>
      )
    },
    { 
      key: 'valuationAmount' as keyof Device, 
      label: 'Valuation',
      render: (value: number) => `$${value || 0}`
    },
    { 
      key: 'valuationDate' as keyof Device, 
      label: 'Date',
      render: (value: Date) => value ? new Date(value).toLocaleDateString() : '-'
    }
  ];

  const popularDevices = [
    { make: 'Apple', model: 'iPhone 15 Pro' },
    { make: 'Apple', model: 'iPhone 15' },
    { make: 'Apple', model: 'iPhone 14 Pro' },
    { make: 'Samsung', model: 'Galaxy S24' },
    { make: 'Samsung', model: 'Galaxy S23' },
    { make: 'Google', model: 'Pixel 8' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-text-primary">Device Valuation</h1>
          <p className="text-text-secondary mt-1">Get instant quotes and manage device inventory</p>
        </div>
        <Button onClick={() => setShowNewDeviceModal(true)} className="flex items-center gap-2">
          <Plus className="w-4 h-4" />
          Add Device
        </Button>
      </div>

      {/* Quick Quote Section */}
      <Card>
        <div className="flex items-center gap-3 mb-4">
          <Smartphone className="w-6 h-6 text-primary" />
          <h3 className="text-lg font-semibold text-text-primary">Quick Quote</h3>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          <Input
            label="Make"
            value={quoteForm.make}
            onChange={(e) => setQuoteForm({ ...quoteForm, make: e.target.value })}
            placeholder="e.g., Apple"
          />
          <Input
            label="Model"
            value={quoteForm.model}
            onChange={(e) => setQuoteForm({ ...quoteForm, model: e.target.value })}
            placeholder="e.g., iPhone 15 Pro"
          />
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">Condition</label>
            <select
              value={quoteForm.condition}
              onChange={(e) => setQuoteForm({ ...quoteForm, condition: e.target.value as Device['condition'] })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            >
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
              <option value="poor">Poor</option>
            </select>
          </div>
          <div className="flex items-end">
            <Button 
              onClick={handleGetQuote}
              disabled={isLoading || !quoteForm.make || !quoteForm.model}
              className="w-full flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              {isLoading ? 'Loading...' : 'Get Quote'}
            </Button>
          </div>
        </div>

        {/* Popular Devices */}
        <div>
          <h4 className="text-sm font-medium text-text-secondary mb-2">Popular Devices:</h4>
          <div className="flex flex-wrap gap-2">
            {popularDevices.map((device, index) => (
              <button
                key={index}
                onClick={() => setQuoteForm({ 
                  ...quoteForm, 
                  make: device.make, 
                  model: device.model 
                })}
                className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded-full transition-colors duration-150"
              >
                {device.make} {device.model}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Devices Table */}
      <Card>
        <h3 className="text-lg font-semibold text-text-primary mb-4">Device Inventory</h3>
        <DataTable
          data={devices}
          columns={deviceColumns}
          onRowClick={setSelectedDevice}
        />
      </Card>

      {/* Quote Result Modal */}
      <Modal
        isOpen={showQuoteModal}
        onClose={() => setShowQuoteModal(false)}
        title="Device Valuation Quote"
      >
        <div className="text-center space-y-4">
          <div className="p-6 bg-gray-50 rounded-lg">
            <h4 className="text-lg font-medium text-text-primary">
              {quoteForm.make} {quoteForm.model}
            </h4>
            <p className="text-text-secondary">Condition: {quoteForm.condition}</p>
            <div className="mt-4">
              <span className="text-3xl font-bold text-primary">
                ${quoteResult}
              </span>
            </div>
          </div>
          <p className="text-sm text-text-secondary">
            This quote is valid for 24 hours and subject to device inspection.
          </p>
          <div className="flex gap-3 justify-center">
            <Button variant="outline" onClick={() => setShowQuoteModal(false)}>
              Close
            </Button>
            <Button onClick={() => {
              setShowQuoteModal(false);
              setShowNewDeviceModal(true);
              setNewDeviceForm({
                make: quoteForm.make,
                model: quoteForm.model,
                condition: quoteForm.condition,
                serialNumber: '',
                imei: ''
              });
            }}>
              Add to Inventory
            </Button>
          </div>
        </div>
      </Modal>

      {/* Add Device Modal */}
      <Modal
        isOpen={showNewDeviceModal}
        onClose={() => setShowNewDeviceModal(false)}
        title="Add New Device"
        size="lg"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Make"
              value={newDeviceForm.make}
              onChange={(e) => setNewDeviceForm({ ...newDeviceForm, make: e.target.value })}
              placeholder="e.g., Apple"
            />
            <Input
              label="Model"
              value={newDeviceForm.model}
              onChange={(e) => setNewDeviceForm({ ...newDeviceForm, model: e.target.value })}
              placeholder="e.g., iPhone 15 Pro"
            />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">Condition</label>
              <select
                value={newDeviceForm.condition}
                onChange={(e) => setNewDeviceForm({ ...newDeviceForm, condition: e.target.value as Device['condition'] })}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="fair">Fair</option>
                <option value="poor">Poor</option>
              </select>
            </div>
            <Input
              label="Serial Number (Optional)"
              value={newDeviceForm.serialNumber}
              onChange={(e) => setNewDeviceForm({ ...newDeviceForm, serialNumber: e.target.value })}
              placeholder="Device serial number"
            />
          </div>
          
          <Input
            label="IMEI (Optional)"
            value={newDeviceForm.imei}
            onChange={(e) => setNewDeviceForm({ ...newDeviceForm, imei: e.target.value })}
            placeholder="15-digit IMEI number"
          />
          
          <div className="flex gap-3 justify-end pt-4">
            <Button variant="outline" onClick={() => setShowNewDeviceModal(false)}>
              Cancel
            </Button>
            <Button 
              onClick={handleAddDevice}
              disabled={isLoading || !newDeviceForm.make || !newDeviceForm.model}
            >
              {isLoading ? 'Adding...' : 'Add Device'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};