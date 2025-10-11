import React, { useState, useEffect } from 'react';
import Icon from '../../../Appicon';
import Image from '../../../AppImage';
import Button from '../../../ui/Button';

const TestimonialCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Marketing Director",
      company: "TechFlow Solutions",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      content: `Branding Pioneers transformed our digital presence completely. Their SEO strategy increased our organic traffic by 340% in just 6 months. The team's expertise in data-driven marketing is unmatched.`,
      service: "SEO Optimization",
      results: "340% Traffic Increase",
      rating: 5,
      videoThumbnail: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=225&fit=crop",
      hasVideo: true
    },
    {
      id: 2,
      name: "Michael Chen",
      title: "CEO",
      company: "GrowthLab Inc",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      content: `The social media campaigns delivered exceptional results. Our engagement rates skyrocketed by 280% and we saw a direct correlation to sales growth. Their creative approach combined with analytical precision is remarkable.`,
      service: "Social Media Marketing",
      results: "280% Engagement Growth",
      rating: 5,
      videoThumbnail: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=225&fit=crop",
      hasVideo: true
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      title: "VP of Marketing",
      company: "InnovateCorp",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
      content: `Their email marketing automation increased our conversion rates by 195%. The personalization strategies and segmentation techniques they implemented were game-changing for our customer retention.`,
      service: "Email Marketing",
      results: "195% Conversion Increase",
      rating: 5,
      videoThumbnail: "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=400&h=225&fit=crop",
      hasVideo: false
    },
    {
      id: 4,
      name: "David Park",
      title: "Founder",
      company: "StartupVision",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      content: `The performance tracking and analytics setup gave us insights we never had before. ROI improved by 220% across all channels. Their transparent reporting and optimization recommendations are invaluable.`,
      service: "Performance Analytics",
      results: "220% ROI Improvement",
      rating: 5,
      videoThumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop",
      hasVideo: true
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => 
        prevIndex === testimonials?.length - 1 ? 0 : prevIndex + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials?.length]);

  const goToSlide = (index) => {
    setCurrentIndex(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials?.length - 1 ? 0 : prevIndex + 1
    );
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials?.length - 1 : prevIndex - 1
    );
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 10000);
  };

  const currentTestimonial = testimonials?.[currentIndex];

  return (
    <div className="bg-card rounded-2xl p-8 shadow-brand-lg border border-border overflow-hidden">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-text-primary mb-3">Client Success Stories</h3>
        <p className="text-text-secondary">Hear from businesses that transformed their growth with our services</p>
      </div>
      <div className="relative">
        {/* Main Testimonial */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Video/Image Section */}
          <div className="relative">
            <div className="relative rounded-xl overflow-hidden shadow-brand-md">
              <Image
                src={currentTestimonial?.videoThumbnail}
                alt={`${currentTestimonial?.name} testimonial`}
                className="w-full h-64 object-cover"
              />
              {currentTestimonial?.hasVideo && (
                <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                  <button className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-300 shadow-brand-lg">
                    <Icon name="Play" size={24} color="var(--color-primary)" className="ml-1" />
                  </button>
                </div>
              )}
            </div>
            
            {/* Service Badge */}
            <div className="absolute -bottom-4 left-4 bg-primary text-white px-4 py-2 rounded-lg text-sm font-medium shadow-brand-md">
              {currentTestimonial?.service}
            </div>
          </div>

          {/* Content Section */}
          <div className="space-y-6">
            {/* Quote */}
            <div className="relative">
              <Icon name="Quote" size={32} color="var(--color-primary)" className="opacity-20 mb-4" />
              <blockquote className="text-lg text-text-primary leading-relaxed italic">
                "{currentTestimonial?.content}"
              </blockquote>
            </div>

            {/* Rating */}
            <div className="flex items-center space-x-1">
              {[...Array(5)]?.map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={20}
                  color={i < currentTestimonial?.rating ? "var(--color-accent)" : "var(--color-border)"}
                  className={i < currentTestimonial?.rating ? "fill-current" : ""}
                />
              ))}
            </div>

            {/* Client Info */}
            <div className="flex items-center space-x-4">
              <Image
                src={currentTestimonial?.avatar}
                alt={currentTestimonial?.name}
                className="w-16 h-16 rounded-full object-cover shadow-brand-sm"
              />
              <div>
                <h4 className="font-semibold text-text-primary">{currentTestimonial?.name}</h4>
                <p className="text-text-secondary text-sm">{currentTestimonial?.title}</p>
                <p className="text-primary text-sm font-medium">{currentTestimonial?.company}</p>
              </div>
            </div>

            {/* Results Badge */}
            <div className="bg-success/10 rounded-lg p-4 border-l-4 border-success">
              <div className="flex items-center space-x-2">
                <Icon name="TrendingUp" size={20} color="var(--color-success)" />
                <span className="font-semibold text-success">{currentTestimonial?.results}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between mt-8">
          <Button
            variant="outline"
            size="sm"
            onClick={prevSlide}
            iconName="ChevronLeft"
            iconPosition="left"
            iconSize={16}
            className="hover-scale"
          >
            Previous
          </Button>

          {/* Dots Indicator */}
          <div className="flex space-x-2">
            {testimonials?.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                    ? 'bg-primary scale-125' : 'bg-border hover:bg-text-secondary'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={nextSlide}
            iconName="ChevronRight"
            iconPosition="right"
            iconSize={16}
            className="hover-scale"
          >
            Next
          </Button>
        </div>

        {/* Auto-play Indicator */}
        <div className="mt-4 text-center">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-xs text-text-secondary hover:text-text-primary transition-colors duration-200 flex items-center space-x-1 mx-auto"
          >
            <Icon 
              name={isAutoPlaying ? "Pause" : "Play"} 
              size={12} 
              color="currentColor" 
            />
            <span>{isAutoPlaying ? "Auto-playing" : "Paused"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCarousel;
