import React, { useState, useEffect } from 'react';
import Icon from '../../../Appicon';
import Button from '../../../ui/Button';
import Input from '../../../ui/Input';

const ROICalculator = () => {
  const [inputs, setInputs] = useState({
    monthlyRevenue: '',
    marketingBudget: '',
    conversionRate: '',
    averageOrderValue: '',
    monthlyTraffic: ''
  });

  const [results, setResults] = useState({
    projectedROI: 0,
    additionalRevenue: 0,
    paybackPeriod: 0,
    yearlyGrowth: 0
  });

  const [isCalculated, setIsCalculated] = useState(false);

  const handleInputChange = (field, value) => {
    setInputs(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const calculateROI = () => {
    const revenue = parseFloat(inputs?.monthlyRevenue) || 0;
    const budget = parseFloat(inputs?.marketingBudget) || 0;
    const conversion = parseFloat(inputs?.conversionRate) || 0;
    const orderValue = parseFloat(inputs?.averageOrderValue) || 0;
    const traffic = parseFloat(inputs?.monthlyTraffic) || 0;

    if (revenue > 0 && budget > 0) {
      // Conservative projections based on our case studies
      const improvedConversion = conversion * 1.75; // 75% improvement
      const improvedTraffic = traffic * 2.3; // 130% improvement
      const improvedOrderValue = orderValue * 1.25; // 25% improvement

      const currentMonthlyRevenue = revenue;
      const projectedMonthlyRevenue = (improvedTraffic * improvedConversion / 100) * improvedOrderValue;
      const additionalMonthlyRevenue = projectedMonthlyRevenue - currentMonthlyRevenue;
      const monthlyROI = ((additionalMonthlyRevenue - budget) / budget) * 100;
      const paybackMonths = budget / additionalMonthlyRevenue;
      const yearlyGrowthProjection = additionalMonthlyRevenue * 12;

      setResults({
        projectedROI: Math.max(0, monthlyROI),
        additionalRevenue: Math.max(0, additionalMonthlyRevenue),
        paybackPeriod: Math.max(0, paybackMonths),
        yearlyGrowth: Math.max(0, yearlyGrowthProjection)
      });

      setIsCalculated(true);
    }
  };

  const resetCalculator = () => {
    setInputs({
      monthlyRevenue: '',
      marketingBudget: '',
      conversionRate: '',
      averageOrderValue: '',
      monthlyTraffic: ''
    });
    setResults({
      projectedROI: 0,
      additionalRevenue: 0,
      paybackPeriod: 0,
      yearlyGrowth: 0
    });
    setIsCalculated(false);
  };

  return (
    <div className="bg-card rounded-xl shadow-brand-md p-6">
      {/* Header */}
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-brand rounded-full mx-auto mb-4 flex items-center justify-center">
          <Icon name="Calculator" size={24} color="white" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">ROI Calculator</h3>
        <p className="text-text-secondary">
          Calculate your potential return on investment based on our proven results
        </p>
      </div>
      {/* Input Form */}
      <div className="space-y-4 mb-6">
        <Input
          label="Current Monthly Revenue ($)"
          type="number"
          placeholder="50000"
          value={inputs?.monthlyRevenue}
          onChange={(e) => handleInputChange('monthlyRevenue', e?.target?.value)}
          description="Your current monthly revenue"
        />

        <Input
          label="Monthly Marketing Budget ($)"
          type="number"
          placeholder="5000"
          value={inputs?.marketingBudget}
          onChange={(e) => handleInputChange('marketingBudget', e?.target?.value)}
          description="Proposed monthly marketing investment"
        />

        <Input
          label="Current Conversion Rate (%)"
          type="number"
          placeholder="2.5"
          value={inputs?.conversionRate}
          onChange={(e) => handleInputChange('conversionRate', e?.target?.value)}
          description="Percentage of visitors who convert"
        />

        <Input
          label="Average Order Value ($)"
          type="number"
          placeholder="150"
          value={inputs?.averageOrderValue}
          onChange={(e) => handleInputChange('averageOrderValue', e?.target?.value)}
          description="Average value per customer transaction"
        />

        <Input
          label="Monthly Website Traffic"
          type="number"
          placeholder="10000"
          value={inputs?.monthlyTraffic}
          onChange={(e) => handleInputChange('monthlyTraffic', e?.target?.value)}
          description="Current monthly website visitors"
        />
      </div>
      {/* Action Buttons */}
      <div className="flex space-x-3 mb-6">
        <Button
          variant="default"
          fullWidth
          onClick={calculateROI}
          iconName="TrendingUp"
          iconPosition="left"
          className="bg-gradient-brand"
        >
          Calculate ROI
        </Button>
        <Button
          variant="outline"
          onClick={resetCalculator}
          iconName="RotateCcw"
        >
        </Button>
      </div>
      {/* Results Display */}
      {isCalculated && (
        <div className="animate-fade-in">
          <div className="border-t border-border pt-6">
            <h4 className="font-bold text-lg text-text-primary mb-4 text-center">
              Your Projected Results
            </h4>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-success/5 rounded-lg border border-success/20">
                <div className="text-2xl font-bold text-success mb-1">
                  {results?.projectedROI?.toFixed(0)}%
                </div>
                <div className="text-sm text-text-secondary">Monthly ROI</div>
              </div>
              
              <div className="text-center p-4 bg-primary/5 rounded-lg border border-primary/20">
                <div className="text-2xl font-bold text-primary mb-1">
                  ${results?.additionalRevenue?.toLocaleString()}
                </div>
                <div className="text-sm text-text-secondary">Additional Revenue</div>
              </div>
              
              <div className="text-center p-4 bg-warning/5 rounded-lg border border-warning/20">
                <div className="text-2xl font-bold text-warning mb-1">
                  {results?.paybackPeriod?.toFixed(1)} mo
                </div>
                <div className="text-sm text-text-secondary">Payback Period</div>
              </div>
              
              <div className="text-center p-4 bg-accent/5 rounded-lg border border-accent/20">
                <div className="text-2xl font-bold text-accent mb-1">
                  ${results?.yearlyGrowth?.toLocaleString()}
                </div>
                <div className="text-sm text-text-secondary">Yearly Growth</div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="bg-surface p-4 rounded-lg mb-4">
              <div className="flex items-start space-x-3">
                <Icon name="Info" size={16} color="var(--color-primary)" className="mt-0.5 flex-shrink-0" />
                <div className="text-sm text-text-secondary">
                  <strong className="text-text-primary">Projections based on:</strong> Average improvements from our case studies including 75% conversion rate increase, 130% traffic growth, and 25% order value improvement. Individual results may vary.
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button
              variant="default"
              fullWidth
              iconName="Calendar"
              iconPosition="left"
              className="bg-gradient-brand animate-pulse-subtle"
            >
              Book Strategy Session to Achieve These Results
            </Button>
          </div>
        </div>
      )}
      {/* Sample Results Teaser */}
      {!isCalculated && (
        <div className="border-t border-border pt-6">
          <h4 className="font-semibold text-text-primary mb-3 text-center">
            Based on Our Case Studies
          </h4>
          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <div className="text-lg font-bold text-success">340%</div>
              <div className="text-xs text-text-secondary">Avg ROI</div>
            </div>
            <div>
              <div className="text-lg font-bold text-primary">2.3x</div>
              <div className="text-xs text-text-secondary">Traffic Growth</div>
            </div>
            <div>
              <div className="text-lg font-bold text-accent">75%</div>
              <div className="text-xs text-text-secondary">Conversion Boost</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ROICalculator;