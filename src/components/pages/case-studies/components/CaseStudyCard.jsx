import React, { useState } from 'react';
import Icon from '../../../Appicon';
import Image from '../../../AppImage';
import Button from '../../../ui/Button';

const CaseStudyCard = ({ caseStudy, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="bg-card rounded-xl shadow-brand-md hover:shadow-brand-lg transition-all duration-500 overflow-hidden group hover-lift"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Section */}
      <div className="relative h-48 overflow-hidden">
        <Image
          src={caseStudy?.image}
          alt={caseStudy?.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Industry Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-primary rounded-full">
            {caseStudy?.industry}
          </span>
        </div>

        {/* Service Type Badge */}
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-accent/90 backdrop-blur-sm text-xs font-semibold text-white rounded-full">
            {caseStudy?.serviceType}
          </span>
        </div>

        {/* Hover Overlay */}
        <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
          isHovered ? 'opacity-100' : 'opacity-0'
        }`}>
          <Button
            variant="default"
            size="sm"
            onClick={() => onViewDetails(caseStudy)}
            iconName="Eye"
            iconPosition="left"
            className="bg-white text-primary hover:bg-primary hover:text-white shadow-brand-lg"
          >
            View Details
          </Button>
        </div>
      </div>
      {/* Content Section */}
      <div className="p-6">
        {/* Client Info */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-brand rounded-lg flex items-center justify-center">
            <Icon name="Building2" size={18} color="white" />
          </div>
          <div>
            <h3 className="font-bold text-lg text-text-primary group-hover:text-primary transition-colors duration-300">
              {caseStudy?.client}
            </h3>
            <p className="text-sm text-text-secondary">{caseStudy?.location}</p>
          </div>
        </div>

        {/* Title */}
        <h4 className="font-semibold text-text-primary mb-3 line-clamp-2 leading-relaxed">
          {caseStudy?.title}
        </h4>

        {/* Challenge Preview */}
        <p className="text-sm text-text-secondary mb-4 line-clamp-2">
          {caseStudy?.challenge}
        </p>

        {/* Results Grid */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          {caseStudy?.results?.slice(0, 2)?.map((result, index) => (
            <div key={index} className="text-center p-3 bg-surface rounded-lg">
              <div className="text-2xl font-bold text-success mb-1">
                {result?.value}
              </div>
              <div className="text-xs text-text-secondary font-medium">
                {result?.metric}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Calendar" size={14} />
            <span>{caseStudy?.timeline}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Icon name="Clock" size={14} />
            <span>{caseStudy?.duration}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-2">
          <Button
            variant="outline"
            size="sm"
            fullWidth
            onClick={() => onViewDetails(caseStudy)}
            iconName="FileText"
            iconPosition="left"
          >
            Read Case Study
          </Button>
          <Button
            variant="ghost"
            size="sm"
            iconName="Download"
            className="px-3"
          >
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyCard;