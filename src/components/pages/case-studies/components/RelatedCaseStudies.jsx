import React from 'react';
import Icon from '../../../Appicon';
import Image from '../../../AppImage';
import Button from '../../../ui/Button';

const RelatedCaseStudies = ({ currentCaseStudy, allCaseStudies, onViewCaseStudy }) => {
  // Filter related case studies based on industry or service type
  const relatedStudies = allCaseStudies?.filter(study => 
      study?.id !== currentCaseStudy?.id && 
      (study?.industry === currentCaseStudy?.industry || 
       study?.serviceType === currentCaseStudy?.serviceType)
    )?.slice(0, 3);

  if (relatedStudies?.length === 0) {
    return null;
  }

  return (
    <div className="bg-card rounded-xl shadow-brand-md p-6">
      {/* Header */}
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-gradient-brand rounded-lg flex items-center justify-center">
          <Icon name="Link" size={18} color="white" />
        </div>
        <div>
          <h3 className="font-bold text-lg text-text-primary">Related Case Studies</h3>
          <p className="text-sm text-text-secondary">Similar success stories you might find interesting</p>
        </div>
      </div>
      {/* Related Studies Grid */}
      <div className="space-y-4">
        {relatedStudies?.map((study) => (
          <div 
            key={study?.id}
            className="flex space-x-4 p-4 bg-surface rounded-lg hover:shadow-brand-sm transition-all duration-300 cursor-pointer group"
            onClick={() => onViewCaseStudy(study)}
          >
            {/* Thumbnail */}
            <div className="w-20 h-20 flex-shrink-0 rounded-lg overflow-hidden">
              <Image
                src={study?.image}
                alt={study?.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <span className="px-2 py-1 bg-primary/10 text-primary text-xs font-medium rounded">
                  {study?.industry}
                </span>
                <span className="px-2 py-1 bg-accent/10 text-accent text-xs font-medium rounded">
                  {study?.serviceType}
                </span>
              </div>
              
              <h4 className="font-semibold text-text-primary group-hover:text-primary transition-colors duration-200 line-clamp-1 mb-1">
                {study?.client}
              </h4>
              
              <p className="text-sm text-text-secondary line-clamp-2 mb-2">
                {study?.title}
              </p>

              {/* Key Result */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  {study?.results?.slice(0, 2)?.map((result, index) => (
                    <div key={index} className="text-center">
                      <div className="text-sm font-bold text-success">{result?.value}</div>
                      <div className="text-xs text-text-secondary">{result?.metric}</div>
                    </div>
                  ))}
                </div>
                
                <Icon 
                  name="ArrowRight" 
                  size={16} 
                  color="var(--color-primary)" 
                  className="group-hover:translate-x-1 transition-transform duration-200" 
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* View All Button */}
      <div className="mt-6 pt-4 border-t border-border">
        <Button
          variant="outline"
          fullWidth
          iconName="Grid3X3"
          iconPosition="left"
          className="hover-scale"
        >
          View All Case Studies
        </Button>
      </div>
      {/* Quick Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <h4 className="font-semibold text-text-primary mb-3 text-center">
          Why Choose Branding Pioneers?
        </h4>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="p-3 bg-success/5 rounded-lg">
            <div className="text-lg font-bold text-success">24+</div>
            <div className="text-xs text-text-secondary">Success Stories</div>
          </div>
          <div className="p-3 bg-primary/5 rounded-lg">
            <div className="text-lg font-bold text-primary">98%</div>
            <div className="text-xs text-text-secondary">Success Rate</div>
          </div>
          <div className="p-3 bg-accent/5 rounded-lg">
            <div className="text-lg font-bold text-accent">6mo</div>
            <div className="text-xs text-text-secondary">Avg Timeline</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RelatedCaseStudies;