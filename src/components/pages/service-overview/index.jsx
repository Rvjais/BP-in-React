import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../ui/Header';
import Icon from '../../Appicon';
import Button from '../../ui/Button';
import ServiceCard from './components/ServiceCard';
import ServiceComparison from './components/ServiceComparison';
import ROICalculator from './components/ROICalculator';
import TestimonialCarousel from './components/TestimonialCarousel';
import ServicePackageComparison from './components/ServicePackageComparison';
import InteractiveDemo from './components/IntractiveDemo';

const ServicesOverview = () => {
  const navigate = useNavigate();
  const [activeDemo, setActiveDemo] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  const services = [
    {
      id: 'seo',
      title: 'SEO Optimization',
      description: `Transform your search visibility with our data-driven SEO strategies. We combine technical expertise with content optimization to drive organic traffic that converts into revenue.`,
      icon: 'Search',
      color: 'primary',
      roi: '340%',
      price: 1299,
      roiMultiplier: 4.2,
      demoType: 'seo',
      features: [
        'Comprehensive keyword research and analysis',
        'Technical SEO audits and optimization',
        'Content strategy and optimization',
        'Link building and authority development',
        'Local SEO for geographic targeting',
        'Performance tracking and reporting'
      ],
      comparison: ['2-3 months', '$1,299/mo', 'Weekly', '3-6 months', '2-3 specialists', 'Medium']
    },
    {
      id: 'analytics',
      title: 'Performance Analytics',
      description: `Unlock the power of your data with advanced analytics setup and insights. Make informed decisions with comprehensive tracking, custom dashboards, and actionable recommendations.`,
      icon: 'BarChart3',
      color: 'secondary',
      roi: '220%',
      price: 899,
      roiMultiplier: 3.8,
      demoType: 'analytics',
      features: [
        'Google Analytics 4 setup and configuration',
        'Custom conversion tracking implementation',
        'Advanced audience segmentation',
        'Automated reporting dashboards',
        'Data visualization and insights',
        'Performance optimization recommendations'
      ],
      comparison: ['1-2 months', '$899/mo', 'Daily', '2-4 months', '2 specialists', 'High']
    },
    {
      id: 'social',
      title: 'Social Media Marketing',
      description: `Build meaningful connections and drive engagement across all social platforms. Our strategic approach combines creative content with data-driven targeting for maximum impact.`,
      icon: 'Users',
      color: 'accent',
      roi: '280%',
      price: 1599,
      roiMultiplier: 3.5,
      demoType: 'social',
      features: [
        'Multi-platform content strategy development',
        'Community management and engagement',
        'Paid social advertising campaigns',
        'Influencer partnership coordination',
        'Social listening and reputation management',
        'Performance analytics and optimization'
      ],
      comparison: ['1-2 weeks', '$1,599/mo', 'Daily', '1-3 months', '3-4 specialists', 'Low']
    },
    {
      id: 'video',
      title: 'Video Marketing',
      description: `Captivate your audience with compelling video content that drives engagement and conversions. From strategy to production to distribution, we handle every aspect of your video marketing.`,
      icon: 'Video',
      color: 'success',
      roi: '195%',
      price: 2199,
      roiMultiplier: 3.2,
      demoType: 'video',
      features: [
        'Video content strategy and planning',
        'Professional video production services',
        'YouTube channel optimization',
        'Video advertising campaign management',
        'Cross-platform video distribution',
        'Performance tracking and analytics'
      ],
      comparison: ['3-4 weeks', '$2,199/mo', 'Bi-weekly', '2-5 months', '4-5 specialists', 'Medium']
    },
    {
      id: 'email',
      title: 'Email Campaigns',
      description: `Nurture leads and retain customers with personalized email marketing campaigns. Our automation and segmentation strategies ensure the right message reaches the right person at the right time.`,
      icon: 'Mail',
      color: 'warning',
      roi: '195%',
      price: 799,
      roiMultiplier: 4.5,
      demoType: 'email',
      features: [
        'Email automation workflow setup',
        'Advanced subscriber segmentation',
        'A/B testing and optimization',
        'Personalized content creation',
        'Deliverability optimization',
        'Comprehensive performance reporting'
      ],
      comparison: ['1-2 weeks', '$799/mo', 'Weekly', '1-2 months', '2 specialists', 'Low']
    },
    {
      id: 'tracking',
      title: 'Performance Tracking',
      description: `Monitor, measure, and optimize every aspect of your marketing performance. Our comprehensive tracking solutions provide the insights you need to maximize ROI across all channels.`,
      icon: 'Activity',
      color: 'destructive',
      roi: '185%',
      price: 699,
      roiMultiplier: 3.0,
      demoType: 'tracking',
      features: [
        'Multi-channel attribution modeling',
        'Custom KPI dashboard creation',
        'Real-time performance monitoring',
        'Automated alert systems',
        'Competitive benchmarking',
        'ROI optimization recommendations'
      ],
      comparison: ['1 week', '$699/mo', 'Real-time', '1-2 months', '1-2 specialists', 'Medium']
    }
  ];

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  const handleLearnMore = (service) => {
    setActiveDemo(service);
    // Scroll to demo section
    document.getElementById('interactive-demo')?.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  };

  const handleGetStarted = (service) => {
    navigate('/contact', { state: { selectedService: service?.title } });
  };

  const handleBookConsultation = () => {
    navigate('/contact', { state: { consultationType: 'strategy-session' } });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-16 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Icon name="Zap" size={16} color="var(--color-primary)" />
              <span>Complete Marketing Solutions</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
              Services That Drive
              <span className="bg-gradient-brand bg-clip-text text-transparent"> Real Growth</span>
            </h1>
            
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
              From SEO to social media, analytics to automation - our comprehensive suite of marketing services is designed to transform your digital presence into a revenue-generating powerhouse.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <Button
                variant="default"
                size="lg"
                onClick={handleBookConsultation}
                iconName="Calendar"
                iconPosition="left"
                iconSize={20}
                className="bg-gradient-brand hover:shadow-brand-lg animate-pulse-subtle"
              >
                Book Strategy Session
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={() => document.getElementById('services-grid')?.scrollIntoView({ behavior: 'smooth' })}
                iconName="ArrowDown"
                iconPosition="right"
                iconSize={20}
                className="hover-scale"
              >
                Explore Services
              </Button>
            </div>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { label: 'Services Offered', value: '6+', icon: 'Settings' },
              { label: 'Average ROI', value: '240%', icon: 'TrendingUp' },
              { label: 'Client Success Rate', value: '98%', icon: 'Award' },
              { label: 'Years Experience', value: '10+', icon: 'Clock' }
            ]?.map((stat, index) => (
              <div key={index} className="text-center group hover-lift">
                <div className="w-16 h-16 bg-gradient-brand rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                  <Icon name={stat?.icon} size={24} color="white" strokeWidth={2} />
                </div>
                <p className="text-3xl font-bold text-primary mb-2">{stat?.value}</p>
                <p className="text-text-secondary text-sm">{stat?.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Services Grid */}
      <section id="services-grid" className="py-16 px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
              Our Core Services
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Each service is designed to work independently or as part of an integrated marketing ecosystem
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services?.map((service, index) => (
              <div key={service?.id} className={`${isLoaded ? 'animate-slide-up' : 'opacity-0'}`} style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard
                  service={service}
                  onLearnMore={handleLearnMore}
                  onGetStarted={handleGetStarted}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Interactive Demo Section */}
      {activeDemo && (
        <section id="interactive-demo" className="py-16 px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <InteractiveDemo service={activeDemo} />
          </div>
        </section>
      )}
      {/* Service Comparison */}
      <section className="py-16 px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-text-primary mb-6">
              Compare Our Services
            </h2>
            <p className="text-xl text-text-secondary max-w-3xl mx-auto">
              Find the perfect service combination for your business needs and budget
            </p>
          </div>
          
          <ServiceComparison services={services} />
        </div>
      </section>
      {/* ROI Calculator */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ROICalculator services={services} />
        </div>
      </section>
      {/* Package Configurator */}
      <section className="py-16 px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <ServicePackageComparison services={services} />
        </div>
      </section>
      {/* Testimonials */}
      <section className="py-16 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <TestimonialCarousel />
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 px-6 lg:px-8 bg-gradient-brand text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-6">
            Ready to Transform Your Marketing?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Let's discuss which services will drive the best results for your business. Book a free strategy session today.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Button
              variant="secondary"
              size="lg"
              onClick={handleBookConsultation}
              iconName="Calendar"
              iconPosition="left"
              iconSize={20}
              className="bg-white text-primary hover:bg-white/90 hover:shadow-brand-lg"
            >
              Book Free Consultation
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/case-studies')}
              iconName="BarChart3"
              iconPosition="right"
              iconSize={20}
              className="border-white text-white hover:bg-white/10"
            >
              View Case Studies
            </Button>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-card border-t border-border py-12 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-brand rounded-lg flex items-center justify-center">
                  <Icon name="Zap" size={20} color="white" strokeWidth={2.5} />
                </div>
                <span className="text-lg font-bold text-primary">Branding Pioneers</span>
              </div>
              <p className="text-text-secondary text-sm">
                Transforming businesses through data-driven marketing strategies and innovative digital solutions.
              </p>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><button onClick={() => handleLearnMore(services?.[0])} className="hover:text-primary transition-colors">SEO Optimization</button></li>
                <li><button onClick={() => handleLearnMore(services?.[1])} className="hover:text-primary transition-colors">Performance Analytics</button></li>
                <li><button onClick={() => handleLearnMore(services?.[2])} className="hover:text-primary transition-colors">Social Media Marketing</button></li>
                <li><button onClick={() => handleLearnMore(services?.[3])} className="hover:text-primary transition-colors">Video Marketing</button></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-text-secondary">
                <li><button onClick={() => navigate('/about-us')} className="hover:text-primary transition-colors">About Us</button></li>
                <li><button onClick={() => navigate('/case-studies')} className="hover:text-primary transition-colors">Case Studies</button></li>
                <li><button onClick={() => navigate('/contact')} className="hover:text-primary transition-colors">Contact</button></li>
                <li><button onClick={() => navigate('/homepage')} className="hover:text-primary transition-colors">Blog</button></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-text-primary mb-4">Get Started</h4>
              <div className="space-y-3">
                <Button
                  variant="default"
                  size="sm"
                  fullWidth
                  onClick={handleBookConsultation}
                  iconName="Calendar"
                  iconPosition="left"
                  iconSize={16}
                  className="bg-gradient-brand"
                >
                  Book Consultation
                </Button>
                <p className="text-xs text-text-secondary">
                  Free 30-minute strategy session
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-text-secondary text-sm">
              © {new Date()?.getFullYear()} Branding Pioneers. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ServicesOverview;