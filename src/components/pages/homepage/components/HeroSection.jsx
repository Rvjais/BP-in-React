import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../ui/Button';
import Icon from '../../../Appicon';

const HeroSection = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);
  const statsRef = useRef(null);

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

    if (heroRef?.current) observer?.observe(heroRef?.current);
    if (statsRef?.current) observer?.observe(statsRef?.current);

    return () => observer?.disconnect();
  }, []);

  const handleBookConsultation = () => {
    navigate('/contact');
  };

  const handleExploreServices = () => {
    navigate('/services-overview');
  };

  const stats = [
    { value: "247%", label: "Average ROI Increase", icon: "TrendingUp" },
    { value: "500+", label: "Successful Campaigns", icon: "Target" },
    { value: "98%", label: "Client Retention Rate", icon: "Users" },
    { value: "24/7", label: "Performance Monitoring", icon: "Activity" }
  ];

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl animate-pulse-subtle"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-orange-200/20 rounded-full blur-3xl animate-pulse-subtle" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-200/25 rounded-full blur-3xl animate-pulse-subtle" style={{ animationDelay: '2s' }}></div>
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Hero Content */}
          <div ref={heroRef} className="space-y-8 opacity-0">
            <div className="space-y-6">
              <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-brand-sm border border-blue-100">
                <Icon name="Sparkles" size={16} color="var(--color-accent)" className="mr-2" />
                <span className="text-sm font-medium text-primary">Trusted by 500+ Growing Businesses</span>
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-bold text-primary leading-tight">
                Transform Your
                <span className="block bg-gradient-brand bg-clip-text text-transparent">
                  Digital Presence
                </span>
                Into a Growth Engine
              </h1>
              
              <p className="text-xl text-text-secondary leading-relaxed max-w-2xl">
                Where creativity meets conversion. We don't just create campaigns—we engineer digital experiences that turn your audience into loyal customers and drive measurable business growth.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                size="lg"
                onClick={handleBookConsultation}
                iconName="Calendar"
                iconPosition="left"
                iconSize={20}
                className="bg-gradient-brand hover:shadow-brand-lg hover-lift animate-pulse-subtle px-8 py-4"
              >
                Book Free Strategy Session
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                onClick={handleExploreServices}
                iconName="ArrowRight"
                iconPosition="right"
                iconSize={18}
                className="hover-scale px-8 py-4"
              >
                Explore Our Services
              </Button>
            </div>

            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <div className="flex -space-x-2">
                  <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Client" className="w-8 h-8 rounded-full border-2 border-white" />
                  <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Client" className="w-8 h-8 rounded-full border-2 border-white" />
                  <img src="https://randomuser.me/api/portraits/men/65.jpg" alt="Client" className="w-8 h-8 rounded-full border-2 border-white" />
                  <div className="w-8 h-8 bg-primary rounded-full border-2 border-white flex items-center justify-center">
                    <span className="text-xs font-bold text-white">+</span>
                  </div>
                </div>
                <span className="text-sm text-text-secondary">Join 500+ satisfied clients</span>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative">
            <div className="relative bg-white/90 backdrop-blur-sm rounded-2xl shadow-brand-lg p-8 hover-lift">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-primary">Live Campaign Performance</h3>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-success rounded-full animate-pulse"></div>
                    <span className="text-sm text-success font-medium">Live</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="Users" size={16} color="var(--color-primary)" />
                      <span className="text-sm font-medium text-primary">Traffic Growth</span>
                    </div>
                    <div className="text-2xl font-bold text-primary">+347%</div>
                    <div className="text-xs text-success">↗ +23% this week</div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-orange-50 to-red-50 p-4 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Icon name="DollarSign" size={16} color="var(--color-accent)" />
                      <span className="text-sm font-medium text-primary">Revenue</span>
                    </div>
                    <div className="text-2xl font-bold text-primary">$2.4M</div>
                    <div className="text-xs text-success">↗ +156% ROI</div>
                  </div>
                </div>
                
                <div className="h-32 bg-gradient-to-r from-blue-100 to-indigo-100 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <Icon name="BarChart3" size={48} color="var(--color-primary)" className="mx-auto mb-2" />
                    <span className="text-sm text-primary font-medium">Real-time Analytics Dashboard</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div ref={statsRef} className="mt-20 opacity-0">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats?.map((stat, index) => (
              <div 
                key={index} 
                className="bg-white/80 backdrop-blur-sm rounded-xl p-6 text-center shadow-brand-sm hover-lift"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-brand rounded-lg mb-4">
                  <Icon name={stat?.icon} size={24} color="white" />
                </div>
                <div className="text-3xl font-bold text-primary mb-2">{stat?.value}</div>
                <div className="text-sm text-text-secondary">{stat?.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;