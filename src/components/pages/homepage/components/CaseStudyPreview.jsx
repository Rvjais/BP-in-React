import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../ui/Button';
import Icon from '../../../Appicon';
import Image from '../../../AppImage';

const CaseStudyPreview = () => {
  const navigate = useNavigate();
  const [activeCase, setActiveCase] = useState(0);
  const sectionRef = useRef(null);

  const caseStudies = [
    {
      id: 1,
      client: 'TechFlow Solutions',
      industry: 'SaaS Technology',
      challenge: 'Low organic visibility and poor conversion rates',
      solution: 'Comprehensive SEO strategy with conversion optimization',
      results: {
        traffic: '+347%',
        conversions: '+156%',
        revenue: '$2.4M',
        timeframe: '6 months'
      },
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
      testimonial: `"Branding Pioneers transformed our digital presence completely. The results exceeded our expectations and our revenue has tripled."`,
      clientName: 'Sarah Chen',
      clientRole: 'CEO, TechFlow Solutions',
      tags: ['SEO', 'Conversion Optimization', 'Analytics']
    },
    {
      id: 2,
      client: 'EcoGreen Marketplace',
      industry: 'E-commerce',
      challenge: 'Limited social media presence and brand awareness',
      solution: 'Multi-channel social media strategy with influencer partnerships',
      results: {
        followers: '+289%',
        engagement: '+423%',
        sales: '$1.8M',
        timeframe: '4 months'
      },
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop',
      testimonial: `"The social media strategy they developed helped us build a community of 50K+ engaged followers and significantly boosted our sales."`,
      clientName: 'Marcus Rodriguez',
      clientRole: 'Marketing Director, EcoGreen',
      tags: ['Social Media', 'Influencer Marketing', 'Brand Building']
    },
    {
      id: 3,
      client: 'HealthFirst Clinic',
      industry: 'Healthcare',
      challenge: 'Poor online reputation and low patient acquisition',
      solution: 'Reputation management with targeted digital advertising',
      results: {
        patients: '+234%',
        reviews: '+198%',
        bookings: '$950K',
        timeframe: '5 months'
      },
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
      testimonial: `"Our patient acquisition has never been better. The team's expertise in healthcare marketing is unmatched."`,
      clientName: 'Dr. Emily Watson',
      clientRole: 'Director, HealthFirst Clinic',
      tags: ['Reputation Management', 'Healthcare Marketing', 'PPC']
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
      setActiveCase((prev) => (prev + 1) % caseStudies?.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [caseStudies?.length]);

  const handleCaseClick = (index) => {
    setActiveCase(index);
  };

  const handleViewAllCases = () => {
    navigate('/case-studies');
  };

  const currentCase = caseStudies?.[activeCase];

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-to-br from-slate-50 to-blue-50 opacity-0">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full mb-6 shadow-brand-sm">
            <Icon name="Trophy" size={16} color="var(--color-accent)" className="mr-2" />
            <span className="text-sm font-medium text-primary">Success Stories</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            Real Results for
            <span className="block bg-gradient-brand bg-clip-text text-transparent">Real Businesses</span>
          </h2>
          
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Discover how we've helped businesses across industries achieve remarkable growth through strategic digital marketing.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Case Study Navigation */}
          <div className="space-y-4">
            {caseStudies?.map((caseStudy, index) => (
              <div
                key={caseStudy?.id}
                onClick={() => handleCaseClick(index)}
                className={`p-6 rounded-xl cursor-pointer transition-all duration-300 hover-lift ${
                  activeCase === index
                    ? 'bg-white shadow-brand-lg border-2 border-primary/20'
                    : 'bg-white/60 backdrop-blur-sm hover:bg-white hover:shadow-brand-md border border-border'
                }`}
              >
                <div className="flex items-center space-x-4 mb-4">
                  <div className="w-12 h-12 bg-gradient-brand rounded-lg flex items-center justify-center">
                    <Icon name="Building" size={20} color="white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary">{caseStudy?.client}</h3>
                    <p className="text-sm text-text-secondary">{caseStudy?.industry}</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-success">
                      {Object.values(caseStudy?.results)?.[0]}
                    </div>
                    <div className="text-xs text-text-secondary">
                      {Object.keys(caseStudy?.results)?.[0]}
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-accent">
                      {caseStudy?.results?.timeframe}
                    </div>
                    <div className="text-xs text-text-secondary">Timeline</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {caseStudy?.tags?.slice(0, 2)?.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-primary/10 rounded text-xs font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Active Case Study Display */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-brand-lg overflow-hidden">
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={currentCase?.image}
                  alt={currentCase?.client}
                  className="w-full h-full object-cover hover-scale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{currentCase?.client}</h3>
                  <p className="text-white/90">{currentCase?.industry}</p>
                </div>
              </div>
              
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <h4 className="font-semibold text-primary mb-3">Challenge</h4>
                    <p className="text-text-secondary mb-6">{currentCase?.challenge}</p>
                    
                    <h4 className="font-semibold text-primary mb-3">Solution</h4>
                    <p className="text-text-secondary">{currentCase?.solution}</p>
                  </div>
                  
                  <div>
                    <h4 className="font-semibold text-primary mb-4">Results Achieved</h4>
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      {Object.entries(currentCase?.results)?.slice(0, -1)?.map(([key, value], idx) => (
                        <div key={idx} className="text-center p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg">
                          <div className="text-2xl font-bold text-primary mb-1">{value}</div>
                          <div className="text-sm text-text-secondary capitalize">{key?.replace(/([A-Z])/g, ' $1')}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="border-t border-border pt-6">
                  <blockquote className="text-lg text-text-secondary italic mb-4">
                    {currentCase?.testimonial}
                  </blockquote>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-brand rounded-full flex items-center justify-center">
                      <Icon name="User" size={20} color="white" />
                    </div>
                    <div>
                      <div className="font-semibold text-primary">{currentCase?.clientName}</div>
                      <div className="text-sm text-text-secondary">{currentCase?.clientRole}</div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mt-6">
                  {currentCase?.tags?.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Case Study Indicators */}
        <div className="flex justify-center space-x-2 mb-8">
          {caseStudies?.map((_, index) => (
            <button
              key={index}
              onClick={() => handleCaseClick(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeCase === index ? 'bg-primary' : 'bg-border hover:bg-primary/50'
              }`}
            />
          ))}
        </div>

        <div className="text-center">
          <Button
            variant="default"
            size="lg"
            onClick={handleViewAllCases}
            iconName="ExternalLink"
            iconPosition="right"
            iconSize={18}
            className="bg-gradient-brand hover:shadow-brand-lg hover-lift px-8 py-4"
          >
            View All Case Studies
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CaseStudyPreview;