import React, { useState } from 'react';
import Icon from '../../../Appicon';
import Button from '../../../ui/Button';

const ContactMethods = () => {
  const [activeMethod, setActiveMethod] = useState('phone');

  const contactMethods = [
    {
      id: 'phone',
      icon: 'Phone',
      title: 'Phone Consultation',
      description: 'Speak directly with our strategy experts',
      details: 'Available Monday-Friday, 9 AM - 6 PM EST',
      action: 'Call Now',
      value: '(555) 123-4567',
      color: 'bg-blue-500',
      benefits: [
        'Immediate response to your questions',
        'Real-time strategy discussion',
        'Personalized recommendations'
      ]
    },
    {
      id: 'email',
      icon: 'Mail',
      title: 'Email Inquiry',
      description: 'Send us detailed information about your project',
      details: 'Response within 2-4 hours during business days',
      action: 'Send Email',
      value: 'hello@brandingpioneers.com',
      color: 'bg-green-500',
      benefits: [
        'Detailed project analysis',
        'Comprehensive proposal',
        'Resource recommendations'
      ]
    },
    {
      id: 'chat',
      icon: 'MessageCircle',
      title: 'Live Chat',
      description: 'Get instant answers to your questions',
      details: 'Available 24/7 with AI and human support',
      action: 'Start Chat',
      value: 'Chat with us now',
      color: 'bg-purple-500',
      benefits: [
        'Instant response',
        'Quick qualification',
        'Immediate next steps'
      ]
    },
    {
      id: 'video',
      icon: 'Video',
      title: 'Video Call',
      description: 'Face-to-face strategy session',
      details: 'Schedule a 30-minute video consultation',
      action: 'Schedule Call',
      value: 'Book via calendar',
      color: 'bg-orange-500',
      benefits: [
        'Screen sharing capabilities',
        'Visual strategy presentation',
        'Interactive discussion'
      ]
    }
  ];

  const handleMethodClick = (methodId) => {
    setActiveMethod(methodId);
  };

  const handleActionClick = (method) => {
    switch (method?.id) {
      case 'phone':
        window.open(`tel:${method?.value}`, '_self');
        break;
      case 'email':
        window.open(`mailto:${method?.value}?subject=Strategy Consultation Inquiry`, '_self');
        break;
      case 'chat':
        // Mock chat functionality
        alert('Live chat feature would open here. For demo purposes, please use phone or email.');
        break;
      case 'video':
        // Mock video call booking
        alert('Video call booking calendar would open here. For demo purposes, please use the consultation booking form above.');
        break;
      default:
        break;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            Multiple Ways to Connect
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Choose the communication method that works best for you. 
            We're here to help you succeed, however you prefer to connect.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Methods Grid */}
          <div className="grid sm:grid-cols-2 gap-6">
            {contactMethods?.map((method) => (
              <div
                key={method?.id}
                className={`relative p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 hover-lift ${
                  activeMethod === method?.id
                    ? 'border-primary bg-primary/5 shadow-brand-md'
                    : 'border-border bg-white hover:border-primary/30 hover:shadow-brand-sm'
                }`}
                onClick={() => handleMethodClick(method?.id)}
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div className={`w-12 h-12 ${method?.color} rounded-xl flex items-center justify-center shadow-brand-sm`}>
                      <Icon name={method?.icon} size={20} color="white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary">{method?.title}</h3>
                      <p className="text-sm text-text-secondary">{method?.description}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm text-text-secondary">{method?.details}</p>
                    <p className="font-medium text-primary">{method?.value}</p>
                  </div>

                  <Button
                    variant={activeMethod === method?.id ? "default" : "outline"}
                    size="sm"
                    fullWidth
                    onClick={(e) => {
                      e?.stopPropagation();
                      handleActionClick(method);
                    }}
                    iconName={method?.icon}
                    iconPosition="left"
                    className={activeMethod === method?.id ? "bg-primary hover:bg-primary/90" : ""}
                  >
                    {method?.action}
                  </Button>
                </div>

                {activeMethod === method?.id && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <Icon name="Check" size={12} color="white" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Active Method Details */}
          <div className="lg:sticky lg:top-8">
            {contactMethods?.filter(method => method?.id === activeMethod)?.map(method => (
                <div key={method?.id} className="bg-surface rounded-2xl p-8 animate-fade-in">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-16 h-16 ${method?.color} rounded-2xl flex items-center justify-center shadow-brand-md`}>
                      <Icon name={method?.icon} size={24} color="white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-primary">{method?.title}</h3>
                      <p className="text-text-secondary">{method?.description}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold text-primary mb-3">Why Choose This Method:</h4>
                      <div className="space-y-2">
                        {method?.benefits?.map((benefit, index) => (
                          <div key={index} className="flex items-start space-x-3">
                            <Icon name="CheckCircle" size={16} color="var(--color-success)" className="mt-0.5" />
                            <span className="text-sm text-text-secondary">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 border border-border">
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-medium text-primary">Contact Information:</span>
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-success rounded-full animate-pulse-subtle"></div>
                          <span className="text-sm text-success font-medium">Available Now</span>
                        </div>
                      </div>
                      <p className="text-lg font-semibold text-primary mb-4">{method?.value}</p>
                      <Button
                        variant="default"
                        fullWidth
                        onClick={() => handleActionClick(method)}
                        iconName={method?.icon}
                        iconPosition="left"
                        className="bg-gradient-brand hover:shadow-brand-md"
                      >
                        {method?.action}
                      </Button>
                    </div>

                    {/* Response Time Indicator */}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Expected Response:</span>
                      <span className="font-medium text-primary">
                        {method?.id === 'phone' ? 'Immediate' : 
                         method?.id === 'chat' ? 'Within minutes' :
                         method?.id === 'email' ? '2-4 hours' : '24 hours'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-16 bg-destructive/5 border border-destructive/20 rounded-2xl p-8 text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Icon name="AlertCircle" size={24} color="var(--color-destructive)" />
            <h3 className="text-xl font-bold text-destructive">Urgent Marketing Emergency?</h3>
          </div>
          <p className="text-text-secondary mb-6 max-w-2xl mx-auto">
            If you're facing a critical marketing crisis (website down, campaign issues, reputation management), 
            call our emergency hotline for immediate assistance.
          </p>
          <Button
            variant="destructive"
            size="lg"
            iconName="Phone"
            iconPosition="left"
            onClick={() => window.open('tel:(555) 911-HELP', '_self')}
          >
            Emergency Hotline: (555) 911-HELP
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ContactMethods;