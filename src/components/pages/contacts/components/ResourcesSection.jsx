import React, { useState } from 'react';
import Icon from '../../../Appicon';
import Button from '../../../ui/Button';
import Input from '../../../ui/Input';

const ResourcesSection = () => {
  const [email, setEmail] = useState('');
  const [selectedResources, setSelectedResources] = useState([]);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const resources = [
    {
      id: 'audit-checklist',
      title: 'Marketing Audit Checklist',
      description: 'Comprehensive 50-point checklist to evaluate your current marketing performance',
      type: 'PDF Guide',
      icon: 'CheckSquare',
      color: 'bg-blue-500',
      downloadCount: '2,847',
      features: [
        'SEO audit framework',
        'Social media assessment',
        'Content marketing review',
        'PPC campaign analysis'
      ]
    },
    {
      id: 'roi-calculator',
      title: 'Marketing ROI Calculator',
      description: 'Interactive spreadsheet to calculate and project your marketing return on investment',
      type: 'Excel Template',
      icon: 'Calculator',
      color: 'bg-green-500',
      downloadCount: '1,923',
      features: [
        'Campaign cost tracking',
        'Revenue attribution',
        'ROI projections',
        'Performance benchmarks'
      ]
    },
    {
      id: 'strategy-template',
      title: 'Digital Strategy Template',
      description: 'Step-by-step template to create a comprehensive digital marketing strategy',
      type: 'PowerPoint',
      icon: 'Target',
      color: 'bg-purple-500',
      downloadCount: '3,156',
      features: [
        'Goal setting framework',
        'Audience analysis',
        'Channel selection',
        'Budget allocation'
      ]
    },
    {
      id: 'trend-report',
      title: '2025 Marketing Trends Report',
      description: 'Latest insights and predictions for digital marketing trends in the coming year',
      type: 'PDF Report',
      icon: 'TrendingUp',
      color: 'bg-orange-500',
      downloadCount: '4,672',
      features: [
        'AI marketing trends',
        'Consumer behavior shifts',
        'Platform updates',
        'Industry predictions'
      ]
    }
  ];

  const handleResourceSelect = (resourceId) => {
    setSelectedResources(prev => {
      if (prev?.includes(resourceId)) {
        return prev?.filter(id => id !== resourceId);
      } else {
        return [...prev, resourceId];
      }
    });
  };

  const handleDownload = () => {
    if (!email?.trim()) {
      alert('Please enter your email address to download resources.');
      return;
    }

    if (selectedResources?.length === 0) {
      alert('Please select at least one resource to download.');
      return;
    }

    // Mock download process
    setIsSubscribed(true);
    setTimeout(() => {
      alert(`Resources sent to ${email}! Check your inbox for download links.`);
      setEmail('');
      setSelectedResources([]);
      setIsSubscribed(false);
    }, 2000);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            Free Marketing Resources
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Download our proven templates, calculators, and guides to jumpstart your marketing success. 
            All resources are completely free and ready to use.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Resources Grid */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {resources?.map((resource) => (
              <div
                key={resource?.id}
                className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover-lift ${
                  selectedResources?.includes(resource?.id)
                    ? 'border-primary bg-primary/5 shadow-brand-md'
                    : 'border-border bg-white hover:border-primary/30 hover:shadow-brand-sm'
                }`}
                onClick={() => handleResourceSelect(resource?.id)}
              >
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 ${resource?.color} rounded-xl flex items-center justify-center shadow-brand-sm`}>
                        <Icon name={resource?.icon} size={20} color="white" />
                      </div>
                      <div>
                        <span className="text-xs font-medium text-text-secondary bg-surface px-2 py-1 rounded-full">
                          {resource?.type}
                        </span>
                      </div>
                    </div>
                    
                    {selectedResources?.includes(resource?.id) && (
                      <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center">
                        <Icon name="Check" size={12} color="white" />
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="space-y-2">
                    <h3 className="font-bold text-primary">{resource?.title}</h3>
                    <p className="text-sm text-text-secondary">{resource?.description}</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-primary">Includes:</h4>
                    <div className="space-y-1">
                      {resource?.features?.slice(0, 2)?.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <Icon name="CheckCircle" size={12} color="var(--color-success)" />
                          <span className="text-xs text-text-secondary">{feature}</span>
                        </div>
                      ))}
                      {resource?.features?.length > 2 && (
                        <div className="text-xs text-text-secondary">
                          +{resource?.features?.length - 2} more features
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Download Count */}
                  <div className="flex items-center justify-between pt-2 border-t border-border">
                    <div className="flex items-center space-x-2">
                      <Icon name="Download" size={14} color="var(--color-text-secondary)" />
                      <span className="text-xs text-text-secondary">{resource?.downloadCount} downloads</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[...Array(5)]?.map((_, i) => (
                        <Icon key={i} name="Star" size={10} color="#F59E0B" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Download Form */}
          <div className="lg:sticky lg:top-8">
            <div className="bg-surface rounded-2xl p-8 shadow-brand-lg">
              <h3 className="text-2xl font-bold text-primary mb-6">
                Download Selected Resources
              </h3>

              {/* Selected Resources Summary */}
              {selectedResources?.length > 0 ? (
                <div className="mb-6">
                  <h4 className="font-semibold text-primary mb-3">
                    Selected ({selectedResources?.length}):
                  </h4>
                  <div className="space-y-2">
                    {selectedResources?.map(resourceId => {
                      const resource = resources?.find(r => r?.id === resourceId);
                      return (
                        <div key={resourceId} className="flex items-center space-x-3 p-3 bg-white rounded-lg">
                          <div className={`w-8 h-8 ${resource?.color} rounded-lg flex items-center justify-center`}>
                            <Icon name={resource?.icon} size={14} color="white" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-primary">{resource?.title}</p>
                            <p className="text-xs text-text-secondary">{resource?.type}</p>
                          </div>
                          <button
                            onClick={(e) => {
                              e?.stopPropagation();
                              handleResourceSelect(resourceId);
                            }}
                            className="text-text-secondary hover:text-destructive transition-colors"
                          >
                            <Icon name="X" size={14} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="mb-6 p-4 bg-white rounded-lg border-2 border-dashed border-border text-center">
                  <Icon name="MousePointer" size={24} color="var(--color-text-secondary)" className="mx-auto mb-2" />
                  <p className="text-sm text-text-secondary">
                    Select resources above to download
                  </p>
                </div>
              )}

              {/* Email Input */}
              <div className="space-y-4">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e?.target?.value)}
                  description="We'll send download links to your email"
                  required
                />

                <Button
                  variant="default"
                  fullWidth
                  onClick={handleDownload}
                  disabled={selectedResources?.length === 0 || !email?.trim() || isSubscribed}
                  loading={isSubscribed}
                  iconName="Download"
                  iconPosition="left"
                  className="bg-gradient-brand hover:shadow-brand-md"
                >
                  {isSubscribed ? 'Sending...' : 'Download Resources'}
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="mt-6 space-y-3 text-center">
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Shield" size={16} color="var(--color-success)" />
                  <span className="text-sm text-text-secondary">100% Free - No Credit Card Required</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Mail" size={16} color="var(--color-success)" />
                  <span className="text-sm text-text-secondary">No Spam - Unsubscribe Anytime</span>
                </div>
                <div className="flex items-center justify-center space-x-2">
                  <Icon name="Users" size={16} color="var(--color-success)" />
                  <span className="text-sm text-text-secondary">Join 12,000+ Marketers</span>
                </div>
              </div>
            </div>

            {/* Newsletter Signup */}
            <div className="mt-8 bg-white rounded-2xl p-6 shadow-brand-lg border border-border">
              <h4 className="font-bold text-primary mb-3">Stay Updated</h4>
              <p className="text-sm text-text-secondary mb-4">
                Get weekly marketing tips and new resources delivered to your inbox.
              </p>
              <div className="flex items-center space-x-2">
                <Icon name="TrendingUp" size={16} color="var(--color-accent)" />
                <span className="text-sm font-medium text-accent">Weekly Growth Tips</span>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Resources CTA */}
        <div className="mt-16 bg-gradient-brand rounded-2xl p-12 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Need Custom Resources?</h3>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Our team can create custom templates, calculators, and strategies 
            specifically tailored to your industry and business goals.
          </p>
          <Button
            variant="default"
            size="lg"
            iconName="MessageCircle"
            iconPosition="left"
            className="bg-accent hover:bg-accent/90 text-white border-none shadow-brand-lg"
          >
            Request Custom Resources
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ResourcesSection;