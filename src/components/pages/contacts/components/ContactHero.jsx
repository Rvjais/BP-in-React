import React from 'react';
import Icon from '../../../Appicon';
import Button from '../../../ui/Button';

const ContactHero = ({ onBookConsultation }) => {
  return (
    <section className="relative bg-gradient-brand text-white py-20 lg:py-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-32 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-20 right-10 w-24 h-24 border border-white/20 rounded-full"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-white/20 rounded-full"></div>
      </div>
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-accent rounded-full animate-pulse-subtle"></div>
                <span className="text-sm font-medium tracking-wide uppercase opacity-90">
                  Ready to Transform Your Business?
                </span>
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight">
                Let's Build Your
                <span className="block text-accent">Growth Strategy</span>
              </h1>
              <p className="text-xl opacity-90 leading-relaxed">
                Book a free 30-minute strategy session and discover how we can 
                transform your digital presence into a revenue-generating machine.
              </p>
            </div>

            {/* Key Benefits */}
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { icon: 'Target', text: 'Custom Strategy Blueprint' },
                { icon: 'TrendingUp', text: 'ROI-Focused Approach' },
                { icon: 'Clock', text: '30-Day Quick Wins' },
                { icon: 'Shield', text: 'Risk-Free Consultation' }
              ]?.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
                    <Icon name={benefit?.icon} size={16} color="white" />
                  </div>
                  <span className="text-sm font-medium">{benefit?.text}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                size="lg"
                onClick={onBookConsultation}
                iconName="Calendar"
                iconPosition="left"
                className="bg-accent hover:bg-accent/90 text-white border-none shadow-brand-lg hover-lift"
              >
                Book Free Strategy Session
              </Button>
              <Button
                variant="outline"
                size="lg"
                iconName="Phone"
                iconPosition="left"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Call (555) 123-4567
              </Button>
            </div>

            {/* Trust Indicators */}
            <div className="flex items-center space-x-6 pt-4">
              <div className="flex items-center space-x-2">
                <Icon name="Star" size={16} color="#F59E0B" />
                <span className="text-sm opacity-90">4.9/5 Client Rating</span>
              </div>
              <div className="flex items-center space-x-2">
                <Icon name="Users" size={16} color="white" />
                <span className="text-sm opacity-90">500+ Success Stories</span>
              </div>
            </div>
          </div>

          {/* Right Content - Stats */}
          <div className="space-y-6 animate-slide-up">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-brand-lg">
              <h3 className="text-lg font-semibold mb-6">Average Client Results</h3>
              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '247%', label: 'Revenue Growth', icon: 'TrendingUp' },
                  { value: '156%', label: 'Lead Increase', icon: 'Users' },
                  { value: '89%', label: 'Cost Reduction', icon: 'DollarSign' },
                  { value: '4.2x', label: 'ROI Multiplier', icon: 'Target' }
                ]?.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                      <Icon name={stat?.icon} size={20} color="white" />
                    </div>
                    <div className="text-2xl font-bold text-accent">{stat?.value}</div>
                    <div className="text-sm opacity-80">{stat?.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Urgency Indicator */}
            <div className="bg-accent/20 backdrop-blur-md rounded-xl p-6 border border-accent/30">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-3 h-3 bg-accent rounded-full animate-pulse-subtle"></div>
                <span className="font-semibold">Limited Availability</span>
              </div>
              <p className="text-sm opacity-90">
                Only 3 strategy sessions available this week. Book now to secure your spot.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;