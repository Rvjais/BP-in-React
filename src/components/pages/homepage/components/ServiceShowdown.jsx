import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../ui/Button';
import Icon from '../../../Appicon';

const ServiceShowcase = () => {
  const navigate = useNavigate();
  const [activeService, setActiveService] = useState(0);
  const sectionRef = useRef(null);

  const services = [
    {
      id: 'seo',
      title: 'SEO Optimization',
      description: 'Dominate search results with data-driven SEO strategies that increase organic traffic by 300%+ and establish your brand as the industry authority.',
      icon: 'Search',
      metrics: { increase: '+347%', metric: 'Organic Traffic' },
      features: ['Keyword Research', 'Technical SEO', 'Content Strategy', 'Link Building'],
      color: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'analytics',
      title: 'Performance Analytics',
      description: 'Transform raw data into actionable insights with advanced analytics that reveal hidden opportunities and optimize every aspect of your digital presence.',
      icon: 'BarChart3',
      metrics: { increase: '+156%', metric: 'ROI Improvement' },
      features: ['Real-time Tracking', 'Custom Dashboards', 'Conversion Analysis', 'Predictive Insights'],
      color: 'from-emerald-500 to-teal-600'
    },
    {
      id: 'social',
      title: 'Social Media Marketing',
      description: 'Build engaged communities and drive conversions through strategic social media campaigns that turn followers into loyal customers.',
      icon: 'Users',
      metrics: { increase: '+289%', metric: 'Engagement Rate' },
      features: ['Content Creation', 'Community Management', 'Paid Campaigns', 'Influencer Partnerships'],
      color: 'from-purple-500 to-pink-600'
    },
    {
      id: 'video',
      title: 'Video Marketing',
      description: 'Captivate audiences with compelling video content that tells your brand story and drives action across all digital platforms.',
      icon: 'Video',
      metrics: { increase: '+423%', metric: 'Video Views' },
      features: ['Video Production', 'Animation', 'Live Streaming', 'Video SEO'],
      color: 'from-red-500 to-orange-600'
    },
    {
      id: 'email',
      title: 'Email Campaigns',
      description: 'Nurture leads and retain customers with personalized email campaigns that deliver the right message at the perfect moment.',
      icon: 'Mail',
      metrics: { increase: '+234%', metric: 'Open Rates' },
      features: ['Automation', 'Segmentation', 'A/B Testing', 'Personalization'],
      color: 'from-cyan-500 to-blue-600'
    },
    {
      id: 'tracking',
      title: 'Performance Tracking',
      description: 'Monitor, measure, and optimize every campaign with comprehensive tracking that ensures maximum ROI and continuous improvement.',
      icon: 'Activity',
      metrics: { increase: '+198%', metric: 'Conversion Rate' },
      features: ['Multi-channel Tracking', 'Attribution Modeling', 'Custom Reports', 'Real-time Alerts'],
      color: 'from-amber-500 to-yellow-600'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate-fade-in');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService((prev) => (prev + 1) % services?.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [services?.length]);

  const handleServiceClick = (index) => {
    setActiveService(index);
  };

  const handleExploreServices = () => {
    navigate('/services-overview');
  };

  return (
    <section ref={sectionRef} className="py-20 bg-white opacity-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/5 rounded-full mb-6">
            <Icon name="Zap" size={16} color="var(--color-primary)" className="mr-2" />
            <span className="text-sm font-medium text-primary">Our Core Services</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            Comprehensive Digital Marketing
            <span className="block bg-gradient-brand bg-clip-text text-transparent">Solutions That Deliver</span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            From SEO to social media, we provide end-to-end digital marketing services that work together to amplify your brand and accelerate growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center ">
          {/* Service Navigation */}
          <div className="space-y-4 h-screen overflow-y-auto ">
            {services?.map((service, index) => (
              <div
                key={service?.id}
                onClick={() => handleServiceClick(index)}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 hover-lift ${
                  activeService === index
                    ? 'bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20 shadow-brand-md'
                    : 'bg-surface hover:bg-primary/5 border border-border'
                }`}
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-lg bg-gradient-to-r ${service?.color} shadow-brand-sm`}>
                    <Icon name={service?.icon} size={24} color="white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-lg font-semibold text-primary">{service?.title}</h3>
                      <div className="text-right">
                        <div className="text-lg font-bold text-success">{service?.metrics?.increase}</div>
                        <div className="text-xs text-text-secondary">{service?.metrics?.metric}</div>
                      </div>
                    </div>
                    
                    <p className="text-text-secondary mb-3 leading-relaxed">
                      {service?.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2">
                      {service?.features?.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-white rounded-full text-xs font-medium text-primary border border-primary/20"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Service Display */}
          <div className="relative">
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 shadow-brand-lg">
              <div className="text-center mb-8">
                <div className={`inline-flex p-6 rounded-2xl bg-gradient-to-r ${services?.[activeService]?.color} shadow-brand-lg mb-6`}>
                  <Icon name={services?.[activeService]?.icon} size={48} color="white" />
                </div>
                
                <h3 className="text-2xl font-bold text-primary mb-4">
                  {services?.[activeService]?.title}
                </h3>
                
                <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 mb-6">
                  <div className="text-3xl font-bold text-success mb-2">
                    {services?.[activeService]?.metrics?.increase}
                  </div>
                  <div className="text-text-secondary">
                    Average {services?.[activeService]?.metrics?.metric}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-primary">Key Features:</h4>
                <div className="grid grid-cols-2 gap-3">
                  {services?.[activeService]?.features?.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <Icon name="CheckCircle" size={16} color="var(--color-success)" />
                      <span className="text-sm text-text-secondary">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Service Indicators */}
            <div className="flex justify-center space-x-2 mt-6">
              {services?.map((_, index) => (
                <button
                  key={index}
                  onClick={() => handleServiceClick(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    activeService === index ? 'bg-primary' : 'bg-border hover:bg-primary/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <Button
            variant="default"
            size="lg"
            onClick={handleExploreServices}
            iconName="ArrowRight"
            iconPosition="right"
            iconSize={18}
            className="bg-gradient-brand hover:shadow-brand-lg hover-lift px-8 py-4"
          >
            Explore All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServiceShowcase;