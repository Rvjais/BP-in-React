import React, { useState } from 'react';
import Icon from '../../../Appicon';
import Button from '../../../ui/Button';
import { Checkbox } from '../../../ui/Checkbox';

const ServicePackageComparison = ({ services }) => {
  const [selectedServices, setSelectedServices] = useState([]);
  const [packageType, setPackageType] = useState('standard');
  const [addOns, setAddOns] = useState([]);

  const packageTypes = [
    {
      id: 'starter',
      name: 'Starter Package',
      description: 'Perfect for small businesses getting started',
      discount: 0,
      maxServices: 2,
      color: 'secondary'
    },
    {
      id: 'standard',
      name: 'Growth Package',
      description: 'Ideal for growing businesses',
      discount: 15,
      maxServices: 4,
      color: 'primary'
    },
    {
      id: 'premium',
      name: 'Enterprise Package',
      description: 'Complete solution for large organizations',
      discount: 25,
      maxServices: 6,
      color: 'accent'
    }
  ];

  const availableAddOns = [
    {
      id: 'priority-support',
      name: 'Priority Support',
      description: '24/7 dedicated support with 2-hour response time',
      price: 299,
      icon: 'Headphones'
    },
    {
      id: 'advanced-reporting',
      name: 'Advanced Reporting',
      description: 'Custom dashboards and detailed analytics',
      price: 199,
      icon: 'BarChart3'
    },
    {
      id: 'competitor-analysis',
      name: 'Competitor Analysis',
      description: 'Monthly competitive intelligence reports',
      price: 149,
      icon: 'Search'
    },
    {
      id: 'content-creation',
      name: 'Content Creation',
      description: 'Additional blog posts and social content',
      price: 399,
      icon: 'PenTool'
    }
  ];

  const handleServiceToggle = (serviceId) => {
    const currentPackage = packageTypes?.find(p => p?.id === packageType);
    
    if (selectedServices?.includes(serviceId)) {
      setSelectedServices(selectedServices?.filter(id => id !== serviceId));
    } else if (selectedServices?.length < currentPackage?.maxServices) {
      setSelectedServices([...selectedServices, serviceId]);
    }
  };

  const handleAddOnToggle = (addOnId) => {
    if (addOns?.includes(addOnId)) {
      setAddOns(addOns?.filter(id => id !== addOnId));
    } else {
      setAddOns([...addOns, addOnId]);
    }
  };

  const calculateTotal = () => {
    const selectedServiceObjects = services?.filter(s => selectedServices?.includes(s?.id));
    const basePrice = selectedServiceObjects?.reduce((sum, service) => sum + service?.price, 0);
    
    const currentPackage = packageTypes?.find(p => p?.id === packageType);
    const discountAmount = (basePrice * currentPackage?.discount) / 100;
    const discountedPrice = basePrice - discountAmount;
    
    const addOnPrice = availableAddOns?.filter(addon => addOns?.includes(addon?.id))?.reduce((sum, addon) => sum + addon?.price, 0);
    
    return {
      basePrice,
      discountAmount,
      discountedPrice,
      addOnPrice,
      total: discountedPrice + addOnPrice
    };
  };

  const pricing = calculateTotal();
  const currentPackage = packageTypes?.find(p => p?.id === packageType);

  return (
    <div className="bg-card rounded-2xl p-8 shadow-brand-lg border border-border">
      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-gradient-brand rounded-xl flex items-center justify-center mx-auto mb-4">
          <Icon name="Settings" size={28} color="white" strokeWidth={2} />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-3">Package Configurator</h3>
        <p className="text-text-secondary">Build your custom marketing package</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Package Selection */}
        <div className="space-y-6">
          <h4 className="text-lg font-semibold text-text-primary">Choose Package Type</h4>
          
          <div className="space-y-3">
            {packageTypes?.map((pkg) => (
              <div
                key={pkg?.id}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  packageType === pkg?.id
                    ? `border-${pkg?.color} bg-${pkg?.color}/5`
                    : 'border-border hover:border-text-secondary'
                }`}
                onClick={() => setPackageType(pkg?.id)}
              >
                <div className="flex items-center justify-between mb-2">
                  <h5 className="font-semibold text-text-primary">{pkg?.name}</h5>
                  {pkg?.discount > 0 && (
                    <span className={`text-xs font-medium px-2 py-1 rounded-full bg-${pkg?.color}/10 text-${pkg?.color}`}>
                      {pkg?.discount}% OFF
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-secondary mb-2">{pkg?.description}</p>
                <p className="text-xs text-text-secondary">
                  Up to {pkg?.maxServices} services
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Service Selection */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold text-text-primary">Select Services</h4>
            <span className="text-sm text-text-secondary">
              {selectedServices?.length}/{currentPackage?.maxServices}
            </span>
          </div>
          
          <div className="space-y-3">
            {services?.map((service) => (
              <div
                key={service?.id}
                className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 ${
                  selectedServices?.includes(service?.id)
                    ? 'border-primary bg-primary/5'
                    : selectedServices?.length >= currentPackage?.maxServices
                    ? 'border-border bg-surface opacity-50 cursor-not-allowed' :'border-border hover:border-text-secondary'
                }`}
                onClick={() => handleServiceToggle(service?.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br from-${service?.color} to-${service?.color}/80 flex items-center justify-center`}>
                      <Icon name={service?.icon} size={18} color="white" />
                    </div>
                    <div>
                      <h5 className="font-medium text-text-primary">{service?.title}</h5>
                      <p className="text-sm text-text-secondary">${service?.price}/mo</p>
                    </div>
                  </div>
                  <Checkbox
                    checked={selectedServices?.includes(service?.id)}
                    onChange={() => handleServiceToggle(service?.id)}
                    disabled={!selectedServices?.includes(service?.id) && selectedServices?.length >= currentPackage?.maxServices}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add-ons & Summary */}
        <div className="space-y-6">
          <h4 className="text-lg font-semibold text-text-primary">Add-ons</h4>
          
          <div className="space-y-3">
            {availableAddOns?.map((addon) => (
              <div
                key={addon?.id}
                className={`p-4 rounded-xl border cursor-pointer transition-all duration-300 ${
                  addOns?.includes(addon?.id)
                    ? 'border-accent bg-accent/5' :'border-border hover:border-text-secondary'
                }`}
                onClick={() => handleAddOnToggle(addon?.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0 mt-1">
                      <Icon name={addon?.icon} size={16} color="var(--color-accent)" />
                    </div>
                    <div>
                      <h5 className="font-medium text-text-primary text-sm">{addon?.name}</h5>
                      <p className="text-xs text-text-secondary mb-1">{addon?.description}</p>
                      <p className="text-sm font-medium text-accent">${addon?.price}/mo</p>
                    </div>
                  </div>
                  <Checkbox
                    checked={addOns?.includes(addon?.id)}
                    onChange={() => handleAddOnToggle(addon?.id)}
                    size="sm"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Price Summary */}
          <div className="bg-surface rounded-xl p-6 space-y-4">
            <h5 className="font-semibold text-text-primary">Package Summary</h5>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Base Price</span>
                <span className="text-text-primary">${pricing?.basePrice}/mo</span>
              </div>
              
              {pricing?.discountAmount > 0 && (
                <div className="flex justify-between">
                  <span className="text-text-secondary">Package Discount</span>
                  <span className="text-success">-${pricing?.discountAmount}/mo</span>
                </div>
              )}
              
              {pricing?.addOnPrice > 0 && (
                <div className="flex justify-between">
                  <span className="text-text-secondary">Add-ons</span>
                  <span className="text-text-primary">${pricing?.addOnPrice}/mo</span>
                </div>
              )}
              
              <div className="border-t border-border pt-2">
                <div className="flex justify-between">
                  <span className="font-semibold text-text-primary">Total</span>
                  <span className="font-bold text-primary text-lg">${pricing?.total}/mo</span>
                </div>
              </div>
            </div>

            <Button
              variant="default"
              fullWidth
              iconName="ShoppingCart"
              iconPosition="left"
              iconSize={18}
              className="bg-gradient-brand hover:shadow-brand-md"
              disabled={selectedServices?.length === 0}
            >
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServicePackageComparison;