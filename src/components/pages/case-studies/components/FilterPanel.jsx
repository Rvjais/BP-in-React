import React from 'react';
import Icon from '../../../Appicon';
import Button from '../../../ui/Button';

const FilterPanel = ({ 
  filters, 
  onFilterChange, 
  onClearFilters, 
  isOpen, 
  onToggle 
}) => {
  const filterOptions = {
    industry: [
      'All Industries',
      'E-commerce',
      'Healthcare',
      'Technology',
      'Finance',
      'Education',
      'Real Estate',
      'Manufacturing',
      'Hospitality',
      'Non-profit'
    ],
    serviceType: [
      'All Services',
      'SEO Optimization',
      'Social Media Marketing',
      'PPC Advertising',
      'Content Marketing',
      'Email Marketing',
      'Video Marketing',
      'Analytics & Tracking',
      'Brand Strategy'
    ],
    resultsType: [
      'All Results',
      'Revenue Growth',
      'Traffic Increase',
      'Lead Generation',
      'Conversion Rate',
      'Brand Awareness',
      'Cost Reduction',
      'Market Share'
    ]
  };

  const handleFilterSelect = (category, value) => {
    onFilterChange(category, value === `All ${category?.charAt(0)?.toUpperCase() + category?.slice(1)}` ? '' : value);
  };

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-6">
        <Button
          variant="outline"
          fullWidth
          onClick={onToggle}
          iconName={isOpen ? "X" : "Filter"}
          iconPosition="left"
        >
          {isOpen ? 'Close Filters' : 'Filter Results'}
        </Button>
      </div>
      {/* Filter Panel */}
      <div className={`bg-card rounded-xl shadow-brand-md p-6 transition-all duration-300 ${
        isOpen ? 'block' : 'hidden lg:block'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-brand rounded-lg flex items-center justify-center">
              <Icon name="Filter" size={16} color="white" />
            </div>
            <h3 className="font-bold text-lg text-text-primary">Filter Results</h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            iconName="RotateCcw"
            iconPosition="left"
            className="text-text-secondary hover:text-primary"
          >
            Clear All
          </Button>
        </div>

        {/* Active Filters Count */}
        {(filters?.industry || filters?.serviceType || filters?.resultsType) && (
          <div className="mb-4 p-3 bg-primary/5 rounded-lg border-l-3 border-primary">
            <div className="flex items-center space-x-2">
              <Icon name="CheckCircle" size={16} color="var(--color-primary)" />
              <span className="text-sm font-medium text-primary">
                {[filters?.industry, filters?.serviceType, filters?.resultsType]?.filter(Boolean)?.length} filters active
              </span>
            </div>
          </div>
        )}

        {/* Industry Filter */}
        <div className="mb-6">
          <h4 className="font-semibold text-text-primary mb-3 flex items-center space-x-2">
            <Icon name="Building2" size={16} />
            <span>Industry</span>
          </h4>
          <div className="space-y-2">
            {filterOptions?.industry?.map((industry) => (
              <button
                key={industry}
                onClick={() => handleFilterSelect('industry', industry)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  (industry === 'All Industries' && !filters?.industry) || 
                  filters?.industry === industry
                    ? 'bg-primary text-white shadow-brand-sm'
                    : 'text-text-secondary hover:text-primary hover:bg-surface'
                }`}
              >
                {industry}
              </button>
            ))}
          </div>
        </div>

        {/* Service Type Filter */}
        <div className="mb-6">
          <h4 className="font-semibold text-text-primary mb-3 flex items-center space-x-2">
            <Icon name="Briefcase" size={16} />
            <span>Service Type</span>
          </h4>
          <div className="space-y-2">
            {filterOptions?.serviceType?.map((service) => (
              <button
                key={service}
                onClick={() => handleFilterSelect('serviceType', service)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  (service === 'All Services' && !filters?.serviceType) || 
                  filters?.serviceType === service
                    ? 'bg-primary text-white shadow-brand-sm'
                    : 'text-text-secondary hover:text-primary hover:bg-surface'
                }`}
              >
                {service}
              </button>
            ))}
          </div>
        </div>

        {/* Results Type Filter */}
        <div className="mb-6">
          <h4 className="font-semibold text-text-primary mb-3 flex items-center space-x-2">
            <Icon name="TrendingUp" size={16} />
            <span>Results Achieved</span>
          </h4>
          <div className="space-y-2">
            {filterOptions?.resultsType?.map((result) => (
              <button
                key={result}
                onClick={() => handleFilterSelect('resultsType', result)}
                className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all duration-200 ${
                  (result === 'All Results' && !filters?.resultsType) || 
                  filters?.resultsType === result
                    ? 'bg-primary text-white shadow-brand-sm'
                    : 'text-text-secondary hover:text-primary hover:bg-surface'
                }`}
              >
                {result}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="border-t border-border pt-4">
          <h4 className="font-semibold text-text-primary mb-3">Quick Stats</h4>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Total Case Studies</span>
              <span className="font-bold text-primary">24</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Average ROI</span>
              <span className="font-bold text-success">340%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-text-secondary">Success Rate</span>
              <span className="font-bold text-success">98%</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FilterPanel;