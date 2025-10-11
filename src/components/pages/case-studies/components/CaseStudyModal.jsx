import React, { useState } from 'react';
import Icon from '../../../Appicon';
import Image from '../../../AppImage';
import Button from '../../../ui/Button';

const CaseStudyModal = ({ caseStudy, isOpen, onClose, onBookConsultation }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [beforeAfterSlider, setBeforeAfterSlider] = useState(50);

  if (!isOpen || !caseStudy) return null;

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'FileText' },
    { id: 'strategy', label: 'Strategy', icon: 'Target' },
    { id: 'results', label: 'Results', icon: 'TrendingUp' },
    { id: 'testimonial', label: 'Testimonial', icon: 'MessageSquare' }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className="bg-card rounded-2xl shadow-brand-lg max-w-4xl w-full max-h-[90vh] overflow-hidden animate-slide-up">
        {/* Header */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={caseStudy?.image}
            alt={caseStudy?.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors duration-200"
          >
            <Icon name="X" size={20} />
          </button>

          {/* Header Content */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center space-x-3 mb-3">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
                {caseStudy?.industry}
              </span>
              <span className="px-3 py-1 bg-accent/80 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
                {caseStudy?.serviceType}
              </span>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{caseStudy?.client}</h2>
            <p className="text-white/90 text-lg">{caseStudy?.title}</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-border bg-surface/50">
          <div className="flex overflow-x-auto">
            {tabs?.map((tab) => (
              <button
                key={tab?.id}
                onClick={() => setActiveTab(tab?.id)}
                className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                  activeTab === tab?.id
                    ? 'text-primary border-b-2 border-primary bg-white' :'text-text-secondary hover:text-primary hover:bg-white/50'
                }`}
              >
                <Icon name={tab?.icon} size={16} />
                <span>{tab?.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="p-6 max-h-96 overflow-y-auto">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Challenge & Solution */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-bold text-lg text-text-primary mb-3 flex items-center space-x-2">
                    <Icon name="AlertCircle" size={18} color="var(--color-error)" />
                    <span>Challenge</span>
                  </h3>
                  <p className="text-text-secondary leading-relaxed">{caseStudy?.challenge}</p>
                </div>
                <div>
                  <h3 className="font-bold text-lg text-text-primary mb-3 flex items-center space-x-2">
                    <Icon name="Lightbulb" size={18} color="var(--color-warning)" />
                    <span>Solution</span>
                  </h3>
                  <p className="text-text-secondary leading-relaxed">{caseStudy?.solution}</p>
                </div>
              </div>

              {/* Project Details */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-surface rounded-lg">
                  <Icon name="Calendar" size={24} color="var(--color-primary)" className="mx-auto mb-2" />
                  <div className="text-sm text-text-secondary">Timeline</div>
                  <div className="font-bold text-text-primary">{caseStudy?.timeline}</div>
                </div>
                <div className="text-center p-4 bg-surface rounded-lg">
                  <Icon name="Clock" size={24} color="var(--color-primary)" className="mx-auto mb-2" />
                  <div className="text-sm text-text-secondary">Duration</div>
                  <div className="font-bold text-text-primary">{caseStudy?.duration}</div>
                </div>
                <div className="text-center p-4 bg-surface rounded-lg">
                  <Icon name="MapPin" size={24} color="var(--color-primary)" className="mx-auto mb-2" />
                  <div className="text-sm text-text-secondary">Location</div>
                  <div className="font-bold text-text-primary">{caseStudy?.location}</div>
                </div>
                <div className="text-center p-4 bg-surface rounded-lg">
                  <Icon name="Users" size={24} color="var(--color-primary)" className="mx-auto mb-2" />
                  <div className="text-sm text-text-secondary">Team Size</div>
                  <div className="font-bold text-text-primary">{caseStudy?.teamSize}</div>
                </div>
              </div>
            </div>
          )}

          {/* Strategy Tab */}
          {activeTab === 'strategy' && (
            <div className="space-y-6">
              <h3 className="font-bold text-xl text-text-primary mb-4">Strategic Approach</h3>
              
              {caseStudy?.strategy?.map((step, index) => (
                <div key={index} className="flex space-x-4 p-4 bg-surface rounded-lg">
                  <div className="w-8 h-8 bg-gradient-brand rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <div>
                    <h4 className="font-semibold text-text-primary mb-2">{step?.title}</h4>
                    <p className="text-text-secondary">{step?.description}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Results Tab */}
          {activeTab === 'results' && (
            <div className="space-y-6">
              {/* Before/After Slider */}
              <div className="bg-surface rounded-lg p-6">
                <h3 className="font-bold text-lg text-text-primary mb-4 text-center">Before vs After</h3>
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <div className="absolute inset-0 flex">
                    <div 
                      className="bg-gradient-to-r from-red-100 to-red-200 flex items-center justify-center text-red-800 font-bold"
                      style={{ width: `${beforeAfterSlider}%` }}
                    >
                      BEFORE: {caseStudy?.beforeMetric}
                    </div>
                    <div 
                      className="bg-gradient-to-r from-green-100 to-green-200 flex items-center justify-center text-green-800 font-bold"
                      style={{ width: `${100 - beforeAfterSlider}%` }}
                    >
                      AFTER: {caseStudy?.afterMetric}
                    </div>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={beforeAfterSlider}
                    onChange={(e) => setBeforeAfterSlider(e?.target?.value)}
                    className="absolute bottom-4 left-4 right-4 w-auto"
                  />
                </div>
              </div>

              {/* Results Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {caseStudy?.results?.map((result, index) => (
                  <div key={index} className="text-center p-6 bg-surface rounded-lg hover-lift">
                    <div className="text-3xl font-bold text-success mb-2">{result?.value}</div>
                    <div className="text-sm text-text-secondary font-medium">{result?.metric}</div>
                    <div className="text-xs text-text-secondary mt-1">{result?.timeframe}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Testimonial Tab */}
          {activeTab === 'testimonial' && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-brand rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Icon name="Quote" size={32} color="white" />
                </div>
                <blockquote className="text-xl text-text-primary font-medium italic mb-6 leading-relaxed">
                  "{caseStudy?.testimonial?.quote}"
                </blockquote>
                <div className="flex items-center justify-center space-x-4">
                  <Image
                    src={caseStudy?.testimonial?.avatar}
                    alt={caseStudy?.testimonial?.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div className="text-left">
                    <div className="font-bold text-text-primary">{caseStudy?.testimonial?.name}</div>
                    <div className="text-sm text-text-secondary">{caseStudy?.testimonial?.position}</div>
                    <div className="text-sm text-text-secondary">{caseStudy?.client}</div>
                  </div>
                </div>
              </div>

              {/* Rating */}
              <div className="flex justify-center space-x-1 mb-4">
                {[...Array(5)]?.map((_, i) => (
                  <Icon key={i} name="Star" size={20} color="var(--color-warning)" className="fill-current" />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-border p-6 bg-surface/50">
          <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
            <Button
              variant="outline"
              fullWidth
              iconName="Download"
              iconPosition="left"
            >
              Download PDF
            </Button>
            <Button
              variant="secondary"
              fullWidth
              iconName="Share"
              iconPosition="left"
            >
              Share Case Study
            </Button>
            <Button
              variant="default"
              fullWidth
              onClick={() => onBookConsultation(caseStudy)}
              iconName="Calendar"
              iconPosition="left"
              className="bg-gradient-brand"
            >
              Book Similar Results
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;