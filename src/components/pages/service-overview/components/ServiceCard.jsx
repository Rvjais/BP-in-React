import React, { useState } from 'react';
import Icon from '../../../Appicon';

import Button from '../../../ui/Button';

const ServiceCard = ({ service, onLearnMore, onGetStarted }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative bg-card rounded-2xl p-8 shadow-brand-lg hover:shadow-brand-lg transition-all duration-500 hover-lift border border-border overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Gradient Overlay */}
      <div className={`absolute inset-0 bg-gradient-to-br from-${service?.color}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
      {/* Service Icon */}
      <div className="relative mb-6">
        <div className={`w-16 h-16 rounded-xl bg-gradient-to-br from-${service?.color} to-${service?.color}/80 flex items-center justify-center shadow-brand-md group-hover:scale-110 transition-transform duration-300`}>
          <Icon name={service?.icon} size={28} color="white" strokeWidth={2} />
        </div>
        <div className={`absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 ${isHovered ? 'animate-pulse-subtle' : ''}`}>
          <Icon name="Zap" size={12} color="white" strokeWidth={2.5} />
        </div>
      </div>
      {/* Service Content */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold text-text-primary mb-3 group-hover:text-primary transition-colors duration-300">
          {service?.title}
        </h3>
        
        <p className="text-text-secondary mb-6 leading-relaxed">
          {service?.description}
        </p>

        {/* Key Features */}
        <div className="mb-6">
          <h4 className="text-sm font-semibold text-text-primary mb-3">Key Features:</h4>
          <ul className="space-y-2">
            {service?.features?.slice(0, 3)?.map((feature, index) => (
              <li key={index} className="flex items-center text-sm text-text-secondary">
                <Icon name="Check" size={16} color="var(--color-success)" className="mr-2 flex-shrink-0" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        {/* ROI Metric */}
        <div className="bg-surface rounded-lg p-4 mb-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-text-secondary uppercase tracking-wide font-medium">Average ROI</p>
              <p className={`text-2xl font-bold text-${service?.color}`}>{service?.roi}</p>
            </div>
            <div className={`w-12 h-12 rounded-full bg-${service?.color}/10 flex items-center justify-center`}>
            <Icon name="TrendingUp" size={20} color={`var(--color-${service?.color})`} />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onLearnMore(service)}
            iconName="ArrowRight"
            iconPosition="right"
            iconSize={16}
            className="flex-1 hover-scale"
          >
            Learn More
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={() => onGetStarted(service)}
            iconName="Rocket"
            iconPosition="left"
            iconSize={16}
            className={`flex-1 bg-gradient-to-r from-${service?.color} to-${service?.color}/80 hover:shadow-brand-md`}
          >
            Get Started
          </Button>
        </div>
      </div>
      {/* Hover Effect Indicator */}
      <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-${service?.color} to-accent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left`}></div>
    </div>
  );
};

export default ServiceCard;