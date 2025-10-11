import React, { useState, useEffect } from 'react';
import Icon from '../../../Appicon';
import Button from '../../../ui/Button';

const InteractiveDemo = ({ service }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [metrics, setMetrics] = useState({});

  const demoSteps = {
    seo: [
      {
        title: "Keyword Research",
        description: "Identifying high-value keywords for your industry",
        metrics: { keywords: 150, difficulty: 45, volume: 12500 },
        visual: "keyword-analysis"
      },
      {
        title: "On-Page Optimization",
        description: "Optimizing content and meta tags",
        metrics: { pages: 25, score: 85, improvements: 12 },
        visual: "page-optimization"
      },
      {
        title: "Link Building",
        description: "Acquiring high-quality backlinks",
        metrics: { backlinks: 45, domains: 28, authority: 72 },
        visual: "link-building"
      },
      {
        title: "Results Tracking",
        description: "Monitoring rankings and traffic growth",
        metrics: { ranking: 3, traffic: 340, conversions: 28 },
        visual: "results-tracking"
      }
    ],
    analytics: [
      {
        title: "Data Collection",
        description: "Setting up comprehensive tracking",
        metrics: { events: 25, goals: 8, segments: 12 },
        visual: "data-setup"
      },
      {
        title: "Analysis & Insights",
        description: "Identifying patterns and opportunities",
        metrics: { insights: 15, opportunities: 7, issues: 3 },
        visual: "data-analysis"
      },
      {
        title: "Custom Dashboards",
        description: "Creating actionable reporting",
        metrics: { dashboards: 5, kpis: 18, alerts: 6 },
        visual: "dashboard-creation"
      },
      {
        title: "Optimization",
        description: "Implementing data-driven improvements",
        metrics: { tests: 12, improvements: 8, roi: 185 },
        visual: "optimization"
      }
    ],
    social: [
      {
        title: "Content Strategy",
        description: "Developing engaging content calendar",
        metrics: { posts: 60, platforms: 4, themes: 8 },
        visual: "content-planning"
      },
      {
        title: "Community Building",
        description: "Growing and engaging your audience",
        metrics: { followers: 2500, engagement: 8.5, reach: 45000 },
        visual: "community-growth"
      },
      {
        title: "Campaign Execution",
        description: "Running targeted social campaigns",
        metrics: { campaigns: 6, clicks: 1250, ctr: 3.2 },
        visual: "campaign-management"
      },
      {
        title: "Performance Analysis",
        description: "Measuring and optimizing results",
        metrics: { roi: 280, conversions: 85, cost: 0.45 },
        visual: "social-analytics"
      }
    ]
  };

  const currentDemo = demoSteps?.[service?.demoType] || demoSteps?.seo;
  const currentStepData = currentDemo?.[currentStep];

  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev === currentDemo?.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 3000);

      return () => clearInterval(interval);
    }
  }, [isPlaying, currentDemo?.length]);

  useEffect(() => {
    // Animate metrics when step changes
    const targetMetrics = currentStepData?.metrics;
    const animatedMetrics = {};
    
    Object.keys(targetMetrics)?.forEach(key => {
      let current = 0;
      const target = targetMetrics?.[key];
      const increment = target / 20;
      
      const animate = () => {
        current += increment;
        if (current >= target) {
          animatedMetrics[key] = target;
          setMetrics({...animatedMetrics});
        } else {
          animatedMetrics[key] = Math.floor(current);
          setMetrics({...animatedMetrics});
          requestAnimationFrame(animate);
        }
      };
      
      animate();
    });
  }, [currentStep]);

  const handleStepClick = (index) => {
    setCurrentStep(index);
    setIsPlaying(false);
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const getMetricIcon = (key) => {
    const iconMap = {
      keywords: 'Search',
      difficulty: 'Target',
      volume: 'TrendingUp',
      pages: 'FileText',
      score: 'Award',
      improvements: 'Zap',
      backlinks: 'Link',
      domains: 'Globe',
      authority: 'Shield',
      ranking: 'Trophy',
      traffic: 'Users',
      conversions: 'ShoppingCart',
      events: 'Activity',
      goals: 'Flag',
      segments: 'PieChart',
      insights: 'Lightbulb',
      opportunities: 'Star',
      issues: 'AlertTriangle',
      dashboards: 'Monitor',
      kpis: 'BarChart3',
      alerts: 'Bell',
      tests: 'TestTube',
      roi: 'DollarSign',
      posts: 'MessageSquare',
      platforms: 'Smartphone',
      themes: 'Palette',
      followers: 'UserPlus',
      engagement: 'Heart',
      reach: 'Radio',
      campaigns: 'Megaphone',
      clicks: 'MousePointer',
      ctr: 'Percent',
      cost: 'CreditCard'
    };
    return iconMap?.[key] || 'BarChart3';
  };

  const getMetricLabel = (key) => {
    const labelMap = {
      keywords: 'Keywords Found',
      difficulty: 'Avg Difficulty',
      volume: 'Monthly Volume',
      pages: 'Pages Optimized',
      score: 'SEO Score',
      improvements: 'Improvements',
      backlinks: 'New Backlinks',
      domains: 'Referring Domains',
      authority: 'Domain Authority',
      ranking: 'Avg Position',
      traffic: 'Traffic Increase %',
      conversions: 'New Conversions',
      events: 'Tracked Events',
      goals: 'Conversion Goals',
      segments: 'User Segments',
      insights: 'Key Insights',
      opportunities: 'Opportunities',
      issues: 'Issues Found',
      dashboards: 'Custom Dashboards',
      kpis: 'KPIs Tracked',
      alerts: 'Smart Alerts',
      tests: 'A/B Tests',
      roi: 'ROI Increase %',
      posts: 'Monthly Posts',
      platforms: 'Platforms',
      themes: 'Content Themes',
      followers: 'New Followers',
      engagement: 'Engagement Rate %',
      reach: 'Monthly Reach',
      campaigns: 'Active Campaigns',
      clicks: 'Total Clicks',
      ctr: 'Click Rate %',
      cost: 'Cost Per Click'
    };
    return labelMap?.[key] || key;
  };

  return (
    <div className="bg-card rounded-2xl p-8 shadow-brand-lg border border-border">
      <div className="text-center mb-8">
        <div className={`w-16 h-16 bg-gradient-to-br from-${service?.color} to-${service?.color}/80 rounded-xl flex items-center justify-center mx-auto mb-4`}>
          <Icon name={service?.icon} size={28} color="white" strokeWidth={2} />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-3">Interactive Demo: {service?.title}</h3>
        <p className="text-text-secondary">See how our process delivers results</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Process Steps */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h4 className="text-lg font-semibold text-text-primary">Process Overview</h4>
            <Button
              variant="outline"
              size="sm"
              onClick={togglePlayback}
              iconName={isPlaying ? "Pause" : "Play"}
              iconPosition="left"
              iconSize={16}
              className="hover-scale"
            >
              {isPlaying ? "Pause" : "Play"} Demo
            </Button>
          </div>

          <div className="space-y-4">
            {currentDemo?.map((step, index) => (
              <div
                key={index}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 ${
                  index === currentStep
                    ? `border-${service?.color} bg-${service?.color}/5`
                    : index < currentStep
                    ? 'border-success bg-success/5' :'border-border hover:border-text-secondary'
                }`}
                onClick={() => handleStepClick(index)}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    index === currentStep
                      ? `bg-${service?.color} text-white`
                      : index < currentStep
                      ? 'bg-success text-white' :'bg-surface text-text-secondary'
                  }`}>
                    {index < currentStep ? (
                      <Icon name="Check" size={16} color="white" />
                    ) : (
                      <span className="text-sm font-semibold">{index + 1}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <h5 className="font-semibold text-text-primary">{step?.title}</h5>
                    <p className="text-sm text-text-secondary">{step?.description}</p>
                  </div>
                  {index === currentStep && isPlaying && (
                    <div className="w-3 h-3 bg-accent rounded-full animate-pulse-subtle"></div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Step Details */}
        <div className="space-y-6">
          <div className="bg-surface rounded-xl p-6">
            <h4 className="text-lg font-semibold text-text-primary mb-4">
              Step {currentStep + 1}: {currentStepData?.title}
            </h4>
            <p className="text-text-secondary mb-6">{currentStepData?.description}</p>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(metrics)?.map(([key, value]) => (
                <div key={key} className="bg-card rounded-lg p-4 text-center">
                  <Icon 
                    name={getMetricIcon(key)} 
                    size={24} 
                    color={`var(--color-${service?.color})`} 
                    className="mx-auto mb-2" 
                  />
                  <p className={`text-2xl font-bold text-${service?.color} mb-1`}>
                    {typeof value === 'number' && value > 100 ? value?.toLocaleString() : value}
                    {key?.includes('rate') || key?.includes('increase') ? '%' : ''}
                  </p>
                  <p className="text-xs text-text-secondary">{getMetricLabel(key)}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Bar */}
          <div className="bg-surface rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-text-primary">Demo Progress</span>
              <span className="text-sm text-text-secondary">
                {Math.round(((currentStep + 1) / currentDemo?.length) * 100)}%
              </span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div 
                className={`bg-gradient-to-r from-${service?.color} to-accent h-2 rounded-full transition-all duration-500`}
                style={{ width: `${((currentStep + 1) / currentDemo?.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <Button
              variant="default"
              onClick={() => {}}
              iconName="Calendar"
              iconPosition="left"
              iconSize={18}
              className={`bg-gradient-to-r from-${service?.color} to-${service?.color}/80 hover:shadow-brand-md`}
            >
              Schedule Demo Call
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InteractiveDemo;