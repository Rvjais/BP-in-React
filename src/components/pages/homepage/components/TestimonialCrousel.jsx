import React, { useState, useEffect, useRef } from "react";
import Icon from "../../../Appicon";
import Image from "../../../AppImage";
import indrajeet from '../../../../assets/prathamAvatar.png'
import sangeeta from '../../../../assets/Sangeeta.png'
import raghu from '../../../../assets/raghu.png'
import { Link } from "react-router-dom";

const TestimonialCarousel = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const sectionRef = useRef(null);

  const testimonials = [
    {
      id: 1,
      name: "Dr. Indrajeet Kundu",
      role: "Founder of Pratham diagnostic ",
      company: "Pratham Diagnostic",
      avatar: indrajeet,
      rating: 5,
      testimonial: `"Branding Pioneers completely transformed our digital presence. Their strategic approach to SEO and conversion optimization resulted in a 347% increase in organic traffic and tripled our revenue. The team's expertise and dedication are unmatched."`,
      videoThumbnail:
        "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=300&fit=crop",
      results: ["347% Traffic Increase", "$2.4M Revenue Growth", "6 Month Timeline"],
      industry: "Hospital",
      src: "https://www.youtube.com/embed/hWUE9aeCPYw",
    },
    {
      id: 2,
      name: "Dr. Sangeeta Maheshwari",
      role: "Doctor",
      company: "Genesis IV Dehradun",
      avatar: sangeeta,
      rating: 5,
      testimonial: `"The social media strategy developed by Branding Pioneers helped us build a community of over 50,000 engaged followers. Our brand awareness skyrocketed, and we saw a 289% increase in social media-driven sales within just 4 months."`,
      videoThumbnail:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop",
      results: ["50K+ Followers", "289% Sales Increase", "4 Month Timeline"],
      industry: "E-commerce",
      src: "https://www.youtube.com/watch?v=Pa3M6bvTclE",
    },
    {
      id: 3,
      name: "Raghu",
      role: "Director",
      company: "Rama Devi Foods",
      avatar: raghu,
      rating: 5,
      testimonial: `"Working with Branding Pioneers was a game-changer for our clinic. Their expertise in healthcare marketing and reputation management helped us increase patient acquisition by 234% and significantly improved our online reputation."`,
      videoThumbnail:
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=300&fit=crop",
      results: ["234% Patient Growth", "5-Star Reputation", "5 Month Timeline"],
      industry: "Healthcare",
      src: "https://www.youtube.com/watch?v=uHyPESqFZek",
    },
    {
      id: 4,
      name: "James Mitchell",
      role: "Founder",
      company: "FitLife Nutrition",
      avatar: "https://randomuser.me/api/portraits/men/52.jpg",
      rating: 5,
      testimonial: `"The email marketing campaigns created by Branding Pioneers generated incredible results. Our open rates increased by 234%, and we saw a 156% boost in customer retention. Their personalization strategies are phenomenal."`,
      videoThumbnail:
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
      results: ["234% Open Rates", "156% Retention", "3 Month Timeline"],
      industry: "Health & Wellness",
      src: "https://www.youtube.com/embed/hWUE9aeCPYw",
    },
  ];

  // animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef?.current) observer?.observe(sectionRef?.current);
    return () => observer?.disconnect();
  }, []);

  // auto carousel
  useEffect(() => {
    const interval = setInterval(() => {
      if (!isPlaying) {
        setActiveTestimonial((prev) => (prev + 1) % testimonials?.length);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials?.length, isPlaying]);

  const handleTestimonialClick = (index) => setActiveTestimonial(index);
  const handleVideoPlay = () => setIsPlaying(true);
  const handleVideoClose = () => setIsPlaying(false);

  const currentTestimonial = testimonials?.[activeTestimonial];

  return (
    <section ref={sectionRef} className="py-20 bg-white opacity-0 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-primary/5 rounded-full mb-6">
            <Icon
              name="MessageSquare"
              size={16}
              color="var(--color-primary)"
              className="mr-2"
            />
            <span className="text-sm font-medium text-primary">
              Client Testimonials
            </span>
          </div>

          <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
            What Our Clients
            <span className="block bg-gradient-brand bg-clip-text text-transparent">
              Say About Us
            </span>
          </h2>

          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Don't just take our word for it. Hear directly from the businesses
            we've helped transform their digital presence and achieve remarkable
            growth.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {/* Navigation */}
          <div className="space-y-4">
            {testimonials?.map((testimonial, index) => (
              <div
                key={testimonial?.id}
                onClick={() => handleTestimonialClick(index)}
                className={`p-4 rounded-xl cursor-pointer transition-all duration-300 hover-lift ${
                  activeTestimonial === index
                    ? "bg-gradient-to-r from-primary/10 to-secondary/10 border-2 border-primary/20 shadow-brand-md"
                    : "bg-surface hover:bg-primary/5 border border-border"
                }`}
              >
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Image
                      src={testimonial?.avatar}
                      alt={testimonial?.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {activeTestimonial === index && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-success rounded-full border-2 border-white"></div>
                    )}
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-primary">
                      {testimonial?.name}
                    </h3>
                    <p className="text-sm text-text-secondary">
                      {testimonial?.role}, {testimonial?.company}
                    </p>
                    <div className="flex items-center mt-1">
                      {[...Array(testimonial?.rating)]?.map((_, i) => (
                        <Icon
                          key={i}
                          name="Star"
                          size={12}
                          color="var(--color-accent)"
                          className="fill-current"
                        />
                      ))}
                      <span className="text-xs text-text-secondary ml-2">
                        {testimonial?.industry}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Active Testimonial */}
          <div className="lg:col-span-2">
            <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-8 shadow-brand-lg">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* Video Thumbnail */}
                <div className="relative">
                  <div className="relative rounded-xl overflow-hidden shadow-brand-md hover-lift">
                    <Image
                      src={currentTestimonial?.videoThumbnail}
                      alt={`${currentTestimonial?.name} testimonial`}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                      <button
                        onClick={handleVideoPlay}
                        className="w-16 h-16 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-all duration-300 hover-scale"
                      >
                        <Icon
                          name="Play"
                          size={24}
                          color="var(--color-primary)"
                          className="ml-1"
                        />
                      </button>
                    </div>
                  </div>

                  <div className="mt-4 text-center">
                    <div className="inline-flex items-center px-3 py-1 bg-white/80 backdrop-blur-sm rounded-full">
                      <Icon
                        name="Video"
                        size={14}
                        color="var(--color-primary)"
                        className="mr-2"
                      />
                      <span className="text-sm font-medium text-primary">
                        Watch Video Testimonial
                      </span>
                    </div>
                  </div>
                </div>

                {/* Testimonial Content */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <Image
                      src={currentTestimonial?.avatar}
                      alt={currentTestimonial?.name}
                      className="w-16 h-16 rounded-full object-cover shadow-brand-sm"
                    />
                    <div>
                      <h3 className="text-xl font-bold text-primary">
                        {currentTestimonial?.name}
                      </h3>
                      <p className="text-text-secondary">
                        {currentTestimonial?.role}
                      </p>
                      <p className="text-sm font-medium text-primary">
                        {currentTestimonial?.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(currentTestimonial?.rating)]?.map((_, i) => (
                      <Icon
                        key={i}
                        name="Star"
                        size={16}
                        color="var(--color-accent)"
                        className="fill-current"
                      />
                    ))}
                  </div>

                  <blockquote className="text-text-secondary italic leading-relaxed">
                    {currentTestimonial?.testimonial}
                  </blockquote>

                  <div className="space-y-2">
                    <h4 className="font-semibold text-primary">Key Results:</h4>
                    <div className="flex flex-wrap gap-2">
                      {currentTestimonial?.results?.map((result, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-white rounded-full text-sm font-medium text-primary border border-primary/20"
                        >
                          {result}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Popup Video Overlay */}
        {isPlaying && (
          <div
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"
            onClick={handleVideoClose}
          >
            <div
              className="relative w-full max-w-4xl aspect-video bg-black rounded-lg overflow-hidden shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={handleVideoClose}
                className="absolute top-3 right-3 text-white text-3xl font-bold z-10 hover:text-gray-300"
              >
                ×
              </button>
              <iframe
                src={`${currentTestimonial?.src}?autoplay=1`}
                title={`${currentTestimonial?.name} video testimonial`}
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
          </div>
        )}

        {/* Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {testimonials?.map((_, index) => (
            <button
              key={index}
              onClick={() => handleTestimonialClick(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                activeTestimonial === index
                  ? "bg-primary"
                  : "bg-border hover:bg-primary/50"
              }`}
            />
          ))}
        </div>
        <div className="border-b-2 font-semibold">
          <Link to='/case-studies'> View All Reviews</Link>
        </div>
        {/* Trust Metrics */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">500+</div>
            <div className="text-sm text-text-secondary">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">98%</div>
            <div className="text-sm text-text-secondary">Satisfaction Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">247%</div>
            <div className="text-sm text-text-secondary">Average ROI</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <div className="text-sm text-text-secondary">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
