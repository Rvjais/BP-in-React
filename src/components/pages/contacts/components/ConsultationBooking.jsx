import React, { useState } from 'react';
import Icon from '../../../Appicon';
import Button from '../../../ui/Button';
import Input from '../../../ui/Input';
import Select from '../../../ui/Select';

const ConsultationBooking = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    industry: '',
    budget: '',
    services: [],
    goals: '',
    timeline: '',
    preferredDate: '',
    preferredTime: ''
  });

  const [errors, setErrors] = useState({});

  const industryOptions = [
    { value: 'technology', label: 'Technology & Software' },
    { value: 'healthcare', label: 'Healthcare & Medical' },
    { value: 'finance', label: 'Finance & Banking' },
    { value: 'retail', label: 'Retail & E-commerce' },
    { value: 'manufacturing', label: 'Manufacturing' },
    { value: 'real-estate', label: 'Real Estate' },
    { value: 'education', label: 'Education' },
    { value: 'other', label: 'Other' }
  ];

  const budgetOptions = [
    { value: '5k-10k', label: '$5,000 - $10,000/month' },
    { value: '10k-25k', label: '$10,000 - $25,000/month' },
    { value: '25k-50k', label: '$25,000 - $50,000/month' },
    { value: '50k+', label: '$50,000+/month' },
    { value: 'discuss', label: 'Let\'s discuss' }
  ];

  const serviceOptions = [
    { value: 'seo', label: 'SEO & Content Marketing' },
    { value: 'ppc', label: 'PPC & Paid Advertising' },
    { value: 'social', label: 'Social Media Marketing' },
    { value: 'email', label: 'Email Marketing' },
    { value: 'analytics', label: 'Analytics & Tracking' },
    { value: 'video', label: 'Video Marketing' }
  ];

  const timelineOptions = [
    { value: 'asap', label: 'ASAP - Ready to start' },
    { value: '1-month', label: 'Within 1 month' },
    { value: '3-months', label: 'Within 3 months' },
    { value: '6-months', label: 'Within 6 months' },
    { value: 'planning', label: 'Just planning ahead' }
  ];

  const timeSlots = [
    { value: '9:00', label: '9:00 AM' },
    { value: '10:00', label: '10:00 AM' },
    { value: '11:00', label: '11:00 AM' },
    { value: '14:00', label: '2:00 PM' },
    { value: '15:00', label: '3:00 PM' },
    { value: '16:00', label: '4:00 PM' }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData?.firstName?.trim()) newErrors.firstName = 'First name is required';
      if (!formData?.lastName?.trim()) newErrors.lastName = 'Last name is required';
      if (!formData?.email?.trim()) newErrors.email = 'Email is required';
      if (!formData?.phone?.trim()) newErrors.phone = 'Phone number is required';
    }

    if (step === 2) {
      if (!formData?.company?.trim()) newErrors.company = 'Company name is required';
      if (!formData?.industry) newErrors.industry = 'Industry selection is required';
      if (!formData?.budget) newErrors.budget = 'Budget range is required';
    }

    if (step === 3) {
      if (formData?.services?.length === 0) newErrors.services = 'Select at least one service';
      if (!formData?.goals?.trim()) newErrors.goals = 'Goals description is required';
      if (!formData?.timeline) newErrors.timeline = 'Timeline is required';
    }

    if (step === 4) {
      if (!formData?.preferredDate) newErrors.preferredDate = 'Preferred date is required';
      if (!formData?.preferredTime) newErrors.preferredTime = 'Preferred time is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = () => {
    if (validateStep(currentStep)) {
      // Mock submission
      alert('Consultation booked successfully! We\'ll contact you within 24 hours to confirm your session.');
      console.log('Form submitted:', formData);
    }
  };

  const steps = [
    { number: 1, title: 'Contact Info', icon: 'User' },
    { number: 2, title: 'Business Details', icon: 'Building' },
    { number: 3, title: 'Project Scope', icon: 'Target' },
    { number: 4, title: 'Schedule Session', icon: 'Calendar' }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-4xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            Book Your Free Strategy Session
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Complete this quick form to schedule your personalized consultation. 
            We'll analyze your current situation and create a custom growth plan.
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-between max-w-2xl mx-auto">
            {steps?.map((step, index) => (
              <div key={step?.number} className="flex items-center">
                <div className={`relative flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
                  currentStep >= step?.number
                    ? 'bg-primary border-primary text-white' :'bg-white border-border text-text-secondary'
                }`}>
                  <Icon 
                    name={step?.icon} 
                    size={20} 
                    color={currentStep >= step?.number ? 'white' : 'currentColor'} 
                  />
                  {currentStep > step?.number && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon name="Check" size={16} color="white" />
                    </div>
                  )}
                </div>
                {index < steps?.length - 1 && (
                  <div className={`w-16 lg:w-24 h-0.5 mx-2 transition-colors duration-300 ${
                    currentStep > step?.number ? 'bg-primary' : 'bg-border'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between max-w-2xl mx-auto mt-4">
            {steps?.map((step) => (
              <div key={step?.number} className="text-center">
                <p className={`text-sm font-medium ${
                  currentStep >= step?.number ? 'text-primary' : 'text-text-secondary'
                }`}>
                  {step?.title}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-brand-lg p-8 lg:p-12">
          {/* Step 1: Contact Information */}
          {currentStep === 1 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-primary mb-2">Contact Information</h3>
                <p className="text-text-secondary">Let's start with your basic details</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="First Name"
                  type="text"
                  placeholder="John"
                  value={formData?.firstName}
                  onChange={(e) => handleInputChange('firstName', e?.target?.value)}
                  error={errors?.firstName}
                  required
                />
                <Input
                  label="Last Name"
                  type="text"
                  placeholder="Smith"
                  value={formData?.lastName}
                  onChange={(e) => handleInputChange('lastName', e?.target?.value)}
                  error={errors?.lastName}
                  required
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Email Address"
                  type="email"
                  placeholder="john@company.com"
                  value={formData?.email}
                  onChange={(e) => handleInputChange('email', e?.target?.value)}
                  error={errors?.email}
                  required
                />
                <Input
                  label="Phone Number"
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={formData?.phone}
                  onChange={(e) => handleInputChange('phone', e?.target?.value)}
                  error={errors?.phone}
                  required
                />
              </div>
            </div>
          )}

          {/* Step 2: Business Details */}
          {currentStep === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-primary mb-2">Business Details</h3>
                <p className="text-text-secondary">Tell us about your company</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Company Name"
                  type="text"
                  placeholder="Acme Corporation"
                  value={formData?.company}
                  onChange={(e) => handleInputChange('company', e?.target?.value)}
                  error={errors?.company}
                  required
                />
                <Input
                  label="Website URL"
                  type="url"
                  placeholder="https://www.company.com"
                  value={formData?.website}
                  onChange={(e) => handleInputChange('website', e?.target?.value)}
                  description="Optional - helps us prepare better"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Select
                  label="Industry"
                  placeholder="Select your industry"
                  options={industryOptions}
                  value={formData?.industry}
                  onChange={(value) => handleInputChange('industry', value)}
                  error={errors?.industry}
                  required
                />
                <Select
                  label="Monthly Marketing Budget"
                  placeholder="Select budget range"
                  options={budgetOptions}
                  value={formData?.budget}
                  onChange={(value) => handleInputChange('budget', value)}
                  error={errors?.budget}
                  required
                />
              </div>
            </div>
          )}

          {/* Step 3: Project Scope */}
          {currentStep === 3 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-primary mb-2">Project Scope</h3>
                <p className="text-text-secondary">What services are you interested in?</p>
              </div>

              <Select
                label="Services Needed"
                description="Select all services you're interested in"
                placeholder="Choose services"
                options={serviceOptions}
                value={formData?.services}
                onChange={(value) => handleInputChange('services', value)}
                error={errors?.services}
                multiple
                searchable
                required
              />

              <div className="space-y-4">
                <label className="block text-sm font-medium text-text-primary">
                  Business Goals & Challenges
                  <span className="text-destructive ml-1">*</span>
                </label>
                <textarea
                  className="w-full px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                  rows="4"
                  placeholder="Describe your main business goals and current marketing challenges..."
                  value={formData?.goals}
                  onChange={(e) => handleInputChange('goals', e?.target?.value)}
                />
                {errors?.goals && (
                  <p className="text-sm text-destructive">{errors?.goals}</p>
                )}
              </div>

              <Select
                label="Project Timeline"
                placeholder="When do you want to start?"
                options={timelineOptions}
                value={formData?.timeline}
                onChange={(value) => handleInputChange('timeline', value)}
                error={errors?.timeline}
                required
              />
            </div>
          )}

          {/* Step 4: Schedule Session */}
          {currentStep === 4 && (
            <div className="space-y-6 animate-fade-in">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold text-primary mb-2">Schedule Your Session</h3>
                <p className="text-text-secondary">Choose your preferred date and time</p>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  label="Preferred Date"
                  type="date"
                  value={formData?.preferredDate}
                  onChange={(e) => handleInputChange('preferredDate', e?.target?.value)}
                  error={errors?.preferredDate}
                  min={new Date()?.toISOString()?.split('T')?.[0]}
                  required
                />
                <Select
                  label="Preferred Time (EST)"
                  placeholder="Select time slot"
                  options={timeSlots}
                  value={formData?.preferredTime}
                  onChange={(value) => handleInputChange('preferredTime', value)}
                  error={errors?.preferredTime}
                  required
                />
              </div>

              {/* Session Details */}
              <div className="bg-surface rounded-xl p-6 space-y-4">
                <h4 className="font-semibold text-primary">What to Expect:</h4>
                <div className="space-y-3">
                  {[
                    'Comprehensive analysis of your current marketing efforts',
                    'Custom strategy recommendations based on your goals',
                    'ROI projections and timeline for implementation',
                    'Q&A session to address your specific concerns'
                  ]?.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Icon name="CheckCircle" size={16} color="var(--color-success)" className="mt-0.5" />
                      <span className="text-sm text-text-secondary">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between items-center pt-8 border-t border-border">
            <Button
              variant="outline"
              onClick={handlePrevious}
              disabled={currentStep === 1}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>

            <div className="text-sm text-text-secondary">
              Step {currentStep} of {steps?.length}
            </div>

            {currentStep < steps?.length ? (
              <Button
                variant="default"
                onClick={handleNext}
                iconName="ChevronRight"
                iconPosition="right"
                className="bg-primary hover:bg-primary/90"
              >
                Next Step
              </Button>
            ) : (
              <Button
                variant="default"
                onClick={handleSubmit}
                iconName="Calendar"
                iconPosition="left"
                className="bg-success hover:bg-success/90"
              >
                Book Session
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ConsultationBooking;