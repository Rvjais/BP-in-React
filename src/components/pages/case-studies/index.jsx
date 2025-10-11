import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../../ui/Header';
import Icon from '../../Appicon';
import Button from '../../ui/Button';
import CaseStudyCard from './components/CaseStudyCard';
import FilterPanel from './components/FilterPanel';
import CaseStudyModal from './components/CaseStudyModal';
import ROICalculator from './components/ROIcalculator';
import RelatedCaseStudies from './components/RelatedCaseStudies';

const CaseStudies = () => {
  const navigate = useNavigate();
  const [filters, setFilters] = useState({
    industry: '',
    serviceType: '',
    resultsType: ''
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [sortBy, setSortBy] = useState('recent');
  const [viewMode, setViewMode] = useState('grid');

  // Mock case studies data
  const caseStudies = [
    {
      id: 1,
      client: "TechFlow Solutions",
      title: "Transforming B2B Lead Generation Through Strategic SEO & Content Marketing",
      industry: "Technology",
      serviceType: "SEO Optimization",
      location: "San Francisco, CA",
      timeline: "Jan 2024",
      duration: "6 months",
      teamSize: "5 specialists",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
      challenge: `TechFlow Solutions was struggling with low organic visibility and poor lead quality. Their website ranked on page 3-4 for target keywords, resulting in minimal qualified traffic and high customer acquisition costs exceeding $500 per lead.`,
      solution: `We implemented a comprehensive SEO strategy focusing on technical optimization, content marketing, and local search. Our approach included keyword research, on-page optimization, link building, and conversion rate optimization to maximize lead quality.`,
      beforeMetric: "150 leads/month at $500 CAC",
      afterMetric: "850 leads/month at $125 CAC",
      results: [
        { value: "+467%", metric: "Organic Traffic", timeframe: "6 months" },
        { value: "+340%", metric: "Lead Generation", timeframe: "6 months" },
        { value: "-75%", metric: "Cost Per Lead", timeframe: "6 months" },
        { value: "+280%", metric: "Revenue Growth", timeframe: "6 months" },
        { value: "Page 1", metric: "Keyword Rankings", timeframe: "85% of targets" },
        { value: "+156%", metric: "Conversion Rate", timeframe: "6 months" }
      ],
      strategy: [
        {
          title: "Technical SEO Audit & Optimization",
          description: "Comprehensive site audit identifying 47 technical issues affecting search performance. Implemented structured data, improved site speed by 65%, and enhanced mobile responsiveness."
        },
        {
          title: "Content Strategy & Creation",
          description: "Developed 50+ high-quality blog posts and landing pages targeting buyer intent keywords. Created downloadable resources and case studies to capture leads at different funnel stages."
        },
        {
          title: "Link Building & Authority Development",
          description: "Secured 120+ high-quality backlinks from industry publications and partner sites. Improved domain authority from 28 to 52 through strategic outreach and content partnerships."
        },
        {
          title: "Conversion Rate Optimization",
          description: "A/B tested landing pages, forms, and CTAs. Implemented lead scoring and nurturing sequences that improved lead-to-customer conversion by 89%."
        }
      ],
      testimonial: {
        quote: "Branding Pioneers transformed our entire digital presence. We went from struggling to generate quality leads to having a consistent pipeline of high-value prospects. Their strategic approach and attention to detail is unmatched.",
        name: "Sarah Chen",
        position: "VP of Marketing",
        avatar: "https://randomuser.me/api/portraits/women/32.jpg"
      }
    },
    {
      id: 2,
      client: "HealthFirst Clinic",
      title: "Scaling Healthcare Practice Through Integrated Digital Marketing",
      industry: "Healthcare",
      serviceType: "Social Media Marketing",
      location: "Austin, TX",
      timeline: "Mar 2024",
      duration: "8 months",
      teamSize: "4 specialists",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=600&fit=crop",
      challenge: `HealthFirst Clinic needed to increase patient acquisition while maintaining compliance with healthcare regulations. They had limited online presence and struggled to communicate their expertise to potential patients in a crowded market.`,
      solution: `We developed a HIPAA-compliant social media strategy focusing on educational content, patient testimonials, and community engagement. Combined with targeted PPC campaigns and reputation management to build trust and authority.`,
      beforeMetric: "45 new patients/month",
      afterMetric: "180 new patients/month",
      results: [
        { value: "+300%", metric: "New Patients", timeframe: "8 months" },
        { value: "+520%", metric: "Social Engagement", timeframe: "8 months" },
        { value: "+245%", metric: "Website Traffic", timeframe: "8 months" },
        { value: "+180%", metric: "Online Reviews", timeframe: "8 months" },
        { value: "4.9/5", metric: "Review Rating", timeframe: "Current" },
        { value: "+67%", metric: "Appointment Bookings", timeframe: "8 months" }
      ],
      strategy: [
        {
          title: "HIPAA-Compliant Content Strategy",
          description: "Created educational content about health conditions, treatments, and preventive care while maintaining strict patient privacy compliance. Developed content calendar with seasonal health topics."
        },
        {
          title: "Community Engagement & Trust Building",
          description: "Established clinic as local health authority through community partnerships, health screenings, and educational workshops. Built relationships with local influencers and health advocates."
        },
        {
          title: "Reputation Management System",
          description: "Implemented systematic approach to collecting and managing patient reviews. Created response protocols and feedback loops to continuously improve patient experience."
        },
        {
          title: "Targeted PPC & Local SEO",
          description: "Developed location-based advertising campaigns targeting specific health conditions and services. Optimized Google My Business and local directory listings for maximum visibility."
        }
      ],
      testimonial: {
        quote: "The team at Branding Pioneers understood the unique challenges of healthcare marketing. They helped us build trust in our community while staying compliant with all regulations. Our patient base has grown tremendously.",
        name: "Dr. Michael Rodriguez",
        position: "Chief Medical Officer",
        avatar: "https://randomuser.me/api/portraits/men/45.jpg"
      }
    },
    {
      id: 3,
      client: "EcoStyle Fashion",
      title: "Sustainable Fashion Brand\'s Journey to Market Leadership",
      industry: "E-commerce",
      serviceType: "Video Marketing",
      location: "Portland, OR",
      timeline: "May 2024",
      duration: "5 months",
      teamSize: "6 specialists",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
      challenge: `EcoStyle Fashion needed to differentiate their sustainable clothing brand in a competitive market. Despite having quality products, they struggled with brand awareness and communicating their sustainability message effectively to eco-conscious consumers.`,
      solution: `We created a comprehensive video marketing strategy showcasing their sustainable practices, behind-the-scenes content, and customer stories. Combined with influencer partnerships and social commerce integration to drive sales and brand loyalty.`,
      beforeMetric: "$85K monthly revenue",
      afterMetric: "$340K monthly revenue",
      results: [
        { value: "+400%", metric: "Monthly Revenue", timeframe: "5 months" },
        { value: "+650%", metric: "Video Views", timeframe: "5 months" },
        { value: "+380%", metric: "Social Followers", timeframe: "5 months" },
        { value: "+290%", metric: "Email Subscribers", timeframe: "5 months" },
        { value: "+156%", metric: "Average Order Value", timeframe: "5 months" },
        { value: "+89%", metric: "Customer Retention", timeframe: "5 months" }
      ],
      strategy: [
        {
          title: "Authentic Storytelling Through Video",
          description: "Created compelling video content showcasing sustainable manufacturing processes, farmer partnerships, and environmental impact. Developed series of mini-documentaries highlighting brand values."
        },
        {
          title: "Influencer Partnership Program",
          description: "Partnered with eco-conscious influencers and sustainability advocates to authentically promote products. Created collaborative content that resonated with target audience values."
        },
        {
          title: "Social Commerce Integration",
          description: "Implemented shoppable video content across Instagram, TikTok, and YouTube. Created seamless purchasing experience directly from video content to reduce friction and increase conversions."
        },
        {
          title: "Community Building & Engagement",
          description: "Built engaged community around sustainability values through user-generated content campaigns, challenges, and educational content about environmental impact."
        }
      ],
      testimonial: {
        quote: "Branding Pioneers helped us find our voice in the sustainability space. Their video content strategy not only increased our sales but also built a community of customers who truly believe in our mission.",
        name: "Emma Thompson",
        position: "Founder & CEO",
        avatar: "https://randomuser.me/api/portraits/women/28.jpg"
      }
    },
    {
      id: 4,
      client: "FinanceForward",
      title: "Fintech Startup\'s Path to Market Penetration",
      industry: "Finance",
      serviceType: "PPC Advertising",
      location: "New York, NY",
      timeline: "Feb 2024",
      duration: "7 months",
      teamSize: "5 specialists",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop",
      challenge: `FinanceForward needed to quickly establish market presence in the competitive fintech space. With limited brand recognition and high customer acquisition costs, they needed efficient strategies to reach qualified prospects and build trust.`,
      solution: `We implemented a data-driven PPC strategy across Google, LinkedIn, and Facebook, focusing on financial keywords and lookalike audiences. Combined with landing page optimization and conversion tracking to maximize ROI and reduce acquisition costs.`,
      beforeMetric: "120 signups/month at $180 CAC",
      afterMetric: "890 signups/month at $65 CAC",
      results: [
        { value: "+642%", metric: "Monthly Signups", timeframe: "7 months" },
        { value: "-64%", metric: "Customer Acquisition Cost", timeframe: "7 months" },
        { value: "+456%", metric: "Qualified Leads", timeframe: "7 months" },
        { value: "+234%", metric: "Conversion Rate", timeframe: "7 months" },
        { value: "+189%", metric: "Revenue Growth", timeframe: "7 months" },
        { value: "425%", metric: "ROAS", timeframe: "Average" }
      ],
      strategy: [
        {
          title: "Multi-Platform PPC Strategy",
          description: "Developed comprehensive paid advertising campaigns across Google Ads, LinkedIn, and Facebook. Utilized platform-specific targeting options to reach decision-makers and financial professionals."
        },
        {
          title: "Advanced Audience Targeting",
          description: "Created detailed buyer personas and implemented lookalike audiences based on existing customers. Used behavioral targeting and retargeting to nurture prospects through the consideration funnel."
        },
        {
          title: "Landing Page Optimization",
          description: "A/B tested multiple landing page variations focusing on trust signals, social proof, and clear value propositions. Implemented dynamic content based on traffic source and user behavior."
        },
        {
          title: "Conversion Tracking & Attribution",
          description: "Set up comprehensive tracking system to measure campaign performance across the entire customer journey. Implemented multi-touch attribution to optimize budget allocation across channels."
        }
      ],
      testimonial: {
        quote: "The PPC expertise from Branding Pioneers was game-changing for our startup. They helped us scale efficiently while maintaining profitability. Our investor meetings now showcase consistent growth metrics.",
        name: "David Park",
        position: "Co-Founder & CMO",
        avatar: "https://randomuser.me/api/portraits/men/35.jpg"
      }
    },
    {
      id: 5,
      client: "EduTech Academy",
      title: "Online Education Platform\'s Student Acquisition Success",
      industry: "Education",
      serviceType: "Email Marketing",
      location: "Boston, MA",
      timeline: "Apr 2024",
      duration: "6 months",
      teamSize: "4 specialists",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=600&fit=crop",
      challenge: `EduTech Academy had low student enrollment and poor email engagement rates. Their course completion rates were declining, and they struggled to nurture leads through their lengthy consideration process for online education.`,
      solution: `We redesigned their email marketing strategy with personalized learning paths, automated nurture sequences, and behavioral triggers. Implemented segmentation based on learning preferences and course interests to improve relevance and engagement.`,
      beforeMetric: "8% email open rate, 450 enrollments/month",
      afterMetric: "34% email open rate, 1,680 enrollments/month",
      results: [
        { value: "+273%", metric: "Student Enrollments", timeframe: "6 months" },
        { value: "+325%", metric: "Email Open Rate", timeframe: "6 months" },
        { value: "+456%", metric: "Click-Through Rate", timeframe: "6 months" },
        { value: "+189%", metric: "Course Completion", timeframe: "6 months" },
        { value: "+234%", metric: "Student Retention", timeframe: "6 months" },
        { value: "+167%", metric: "Revenue Per Student", timeframe: "6 months" }
      ],
      strategy: [
        {
          title: "Personalized Learning Journey Mapping",
          description: "Created detailed student personas and mapped personalized email journeys based on learning goals, skill levels, and course interests. Implemented dynamic content that adapts to individual preferences."
        },
        {
          title: "Behavioral Trigger Automation",
          description: "Set up automated email sequences triggered by student actions like course views, incomplete lessons, or achievement milestones. Created re-engagement campaigns for inactive students."
        },
        {
          title: "Advanced Segmentation Strategy",
          description: "Segmented email lists based on demographics, learning progress, course categories, and engagement levels. Developed targeted campaigns for different student lifecycle stages."
        },
        {
          title: "Performance Analytics & Optimization",
          description: "Implemented comprehensive tracking of email performance, student engagement, and conversion metrics. Used A/B testing to continuously optimize subject lines, content, and send times."
        }
      ],
      testimonial: {
        quote: "Branding Pioneers transformed our email marketing from a basic newsletter to a sophisticated student engagement system. Our enrollment numbers speak for themselves, but more importantly, our students are more engaged than ever.",
        name: "Dr. Lisa Wang",
        position: "Director of Student Success",
        avatar: "https://randomuser.me/api/portraits/women/42.jpg"
      }
    },
    {
      id: 6,
      client: "PropertyPro Realty",
      title: "Real Estate Agency\'s Digital Transformation Success",
      industry: "Real Estate",
      serviceType: "Analytics & Tracking",
      location: "Miami, FL",
      timeline: "Jun 2024",
      duration: "4 months",
      teamSize: "3 specialists",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
      challenge: `PropertyPro Realty lacked visibility into their marketing performance and customer journey. They were spending significant budget on various channels without understanding which efforts drove actual property sales and quality leads.`,
      solution: `We implemented comprehensive analytics tracking across all marketing channels, created custom dashboards for real-time performance monitoring, and established attribution models to connect marketing efforts to actual property sales.`,
      beforeMetric: "No attribution tracking, 23% lead conversion",
      afterMetric: "Full attribution visibility, 67% lead conversion",
      results: [
        { value: "+191%", metric: "Lead Conversion Rate", timeframe: "4 months" },
        { value: "+145%", metric: "Marketing ROI Visibility", timeframe: "4 months" },
        { value: "+234%", metric: "Qualified Leads", timeframe: "4 months" },
        { value: "+89%", metric: "Sales Cycle Speed", timeframe: "4 months" },
        { value: "+156%", metric: "Agent Productivity", timeframe: "4 months" },
        { value: "-45%", metric: "Wasted Ad Spend", timeframe: "4 months" }
      ],
      strategy: [
        {
          title: "Comprehensive Tracking Implementation",
          description: "Set up advanced Google Analytics 4, Facebook Pixel, and CRM integration to track complete customer journey from first touch to property sale. Implemented cross-device tracking for accurate attribution."
        },
        {
          title: "Custom Dashboard Development",
          description: "Created real-time dashboards showing lead sources, conversion rates, agent performance, and ROI by marketing channel. Provided actionable insights for daily decision-making."
        },
        {
          title: "Attribution Model Optimization",
          description: "Developed custom attribution models that account for the long real estate sales cycle. Connected online interactions to offline property viewings and final sales."
        },
        {
          title: "Performance Optimization Framework",
          description: "Established systematic approach to analyzing performance data and optimizing campaigns. Created automated alerts for performance anomalies and opportunities."
        }
      ],
      testimonial: {
        quote: "Finally, we can see exactly which marketing efforts are driving real results. Branding Pioneers gave us the visibility we needed to make smart decisions and significantly improve our ROI.",
        name: "Carlos Martinez",
        position: "Broker & Owner",
        avatar: "https://randomuser.me/api/portraits/men/38.jpg"
      }
    }
  ];

  // Filter case studies based on current filters
  const filteredCaseStudies = caseStudies?.filter(study => {
    return ((!filters?.industry || study?.industry === filters?.industry) &&
    (!filters?.serviceType || study?.serviceType === filters?.serviceType) && (!filters?.resultsType || study?.results?.some(result => 
      result?.metric?.toLowerCase()?.includes(filters?.resultsType?.toLowerCase()?.replace(' ', ''))
    )));
  });

  // Sort case studies
  const sortedCaseStudies = [...filteredCaseStudies]?.sort((a, b) => {
    switch (sortBy) {
      case 'recent':
        return new Date(b.timeline) - new Date(a.timeline);
      case 'results':
        return parseFloat(b?.results?.[0]?.value?.replace(/[^0-9.-]/g, '')) - 
               parseFloat(a?.results?.[0]?.value?.replace(/[^0-9.-]/g, ''));
      case 'industry':
        return a?.industry?.localeCompare(b?.industry);
      default:
        return 0;
    }
  });

  const handleFilterChange = (category, value) => {
    setFilters(prev => ({
      ...prev,
      [category]: value
    }));
  };

  const handleClearFilters = () => {
    setFilters({
      industry: '',
      serviceType: '',
      resultsType: ''
    });
  };

  const handleViewCaseStudy = (caseStudy) => {
    setSelectedCaseStudy(caseStudy);
    setIsModalOpen(true);
  };

  const handleBookConsultation = (caseStudy) => {
    navigate('/contact', { 
      state: { 
        referralSource: 'case-study',
        caseStudyTitle: caseStudy?.title,
        interestedService: caseStudy?.serviceType
      }
    });
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-24 pb-16 bg-gradient-to-br from-primary/5 via-background to-secondary/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Icon name="Award" size={16} />
              <span>Proven Success Stories</span>
            </div>
            
            <h1 className="text-4xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
              Results That Speak
              <span className="block text-transparent bg-clip-text bg-gradient-brand">
                Louder Than Words
              </span>
            </h1>
            
            <p className="text-xl text-text-secondary max-w-3xl mx-auto mb-8 leading-relaxed">
              Discover how we've transformed businesses across industries with data-driven strategies, 
              innovative campaigns, and measurable results that exceed expectations.
            </p>

            {/* Stats Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mb-8">
              <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-brand-sm">
                <div className="text-2xl font-bold text-primary mb-1">24+</div>
                <div className="text-sm text-text-secondary">Success Stories</div>
              </div>
              <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-brand-sm">
                <div className="text-2xl font-bold text-success mb-1">340%</div>
                <div className="text-sm text-text-secondary">Average ROI</div>
              </div>
              <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-brand-sm">
                <div className="text-2xl font-bold text-accent mb-1">98%</div>
                <div className="text-sm text-text-secondary">Success Rate</div>
              </div>
              <div className="text-center p-4 bg-white/50 backdrop-blur-sm rounded-lg shadow-brand-sm">
                <div className="text-2xl font-bold text-primary mb-1">6mo</div>
                <div className="text-sm text-text-secondary">Avg Timeline</div>
              </div>
            </div>

            <Button
              variant="default"
              size="lg"
              onClick={() => navigate('/contact')}
              iconName="Calendar"
              iconPosition="left"
              className="bg-gradient-brand animate-pulse-subtle hover:shadow-brand-lg"
            >
              Book Your Success Story
            </Button>
          </div>
        </div>
      </section>
      {/* Main Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <div className="lg:w-80 flex-shrink-0">
              <div className="sticky top-24 space-y-6">
                <FilterPanel
                  filters={filters}
                  onFilterChange={handleFilterChange}
                  onClearFilters={handleClearFilters}
                  isOpen={isFilterOpen}
                  onToggle={() => setIsFilterOpen(!isFilterOpen)}
                />
                
                <ROICalculator />
                
                {selectedCaseStudy && (
                  <RelatedCaseStudies
                    currentCaseStudy={selectedCaseStudy}
                    allCaseStudies={caseStudies}
                    onViewCaseStudy={handleViewCaseStudy}
                  />
                )}
              </div>
            </div>

            {/* Main Content Area */}
            <div className="flex-1">
              {/* Controls Bar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 space-y-4 sm:space-y-0">
                <div className="flex items-center space-x-4">
                  <h2 className="text-2xl font-bold text-text-primary">
                    Case Studies
                    <span className="ml-2 text-lg font-normal text-text-secondary">
                      ({sortedCaseStudies?.length} results)
                    </span>
                  </h2>
                </div>

                <div className="flex items-center space-x-4">
                  {/* Sort Dropdown */}
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e?.target?.value)}
                    className="px-4 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="results">Best Results</option>
                    <option value="industry">Industry</option>
                  </select>

                  {/* View Mode Toggle */}
                  <div className="flex items-center bg-surface rounded-lg p-1">
                    <button
                      onClick={() => setViewMode('grid')}
                      className={`p-2 rounded transition-colors duration-200 ${
                        viewMode === 'grid' ?'bg-white text-primary shadow-brand-sm' :'text-text-secondary hover:text-primary'
                      }`}
                    >
                      <Icon name="Grid3X3" size={16} />
                    </button>
                    <button
                      onClick={() => setViewMode('list')}
                      className={`p-2 rounded transition-colors duration-200 ${
                        viewMode === 'list' ?'bg-white text-primary shadow-brand-sm' :'text-text-secondary hover:text-primary'
                      }`}
                    >
                      <Icon name="List" size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Case Studies Grid */}
              {sortedCaseStudies?.length > 0 ? (
                <div className={`grid gap-6 ${
                  viewMode === 'grid' ?'grid-cols-1 md:grid-cols-2' :'grid-cols-1'
                }`}>
                  {sortedCaseStudies?.map((caseStudy, index) => (
                    <div 
                      key={caseStudy?.id}
                      className="animate-fade-in"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <CaseStudyCard
                        caseStudy={caseStudy}
                        onViewDetails={handleViewCaseStudy}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <div className="w-24 h-24 bg-surface rounded-full mx-auto mb-6 flex items-center justify-center">
                    <Icon name="Search" size={32} color="var(--color-text-secondary)" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    No case studies found
                  </h3>
                  <p className="text-text-secondary mb-6">
                    Try adjusting your filters to see more results
                  </p>
                  <Button
                    variant="outline"
                    onClick={handleClearFilters}
                    iconName="RotateCcw"
                    iconPosition="left"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}

              {/* Load More Button */}
              {sortedCaseStudies?.length > 0 && (
                <div className="text-center mt-12">
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="Plus"
                    iconPosition="left"
                    className="hover-scale"
                  >
                    Load More Case Studies
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-16 bg-gradient-brand">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <div className="animate-fade-in">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Create Your Success Story?
            </h2>
            <p className="text-xl text-white/90 mb-8 leading-relaxed">
              Join the growing list of businesses that have transformed their digital presence 
              and achieved remarkable results with our proven strategies.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="lg"
                onClick={() => navigate('/contact')}
                iconName="Calendar"
                iconPosition="left"
                className="bg-white text-primary hover:bg-white/90 shadow-brand-lg"
              >
                Book Strategy Session
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/services-overview')}
                iconName="ArrowRight"
                iconPosition="right"
                className="border-white text-white hover:bg-white hover:text-primary"
              >
                Explore Our Services
              </Button>
            </div>
          </div>
        </div>
      </section>
      {/* Case Study Modal */}
      <CaseStudyModal
        caseStudy={selectedCaseStudy}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedCaseStudy(null);
        }}
        onBookConsultation={handleBookConsultation}
      />
    </div>
  );
};

export default CaseStudies;