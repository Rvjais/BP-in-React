import React, { useState, useEffect } from 'react';
import Header from '../../ui/Header';
import ContactHero from './components/ContactHero';
import ConsultationBooking from './components/ConsultationBooking';
import ContactMethods from './components/ContactMethods';
import OfficeLocation from './components/OfficeLocation';
import ResourcesSection from './components/ResourcesSection';
import Icon from '../../Appicon';
import Button from '../../ui/Button';

const Contact = () => {
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowStickyBar(scrollPosition > 800);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToBooking = () => {
    const bookingSection = document.getElementById('consultation-booking');
    if (bookingSection) {
      bookingSection?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEmergencyContact = () => {
    window.open('tel:(555) 911-HELP', '_self');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Main Content */}
      <main className="pt-16">
        {/* Hero Section */}
        <ContactHero onBookConsultation={scrollToBooking} />

        {/* Consultation Booking Form */}
        <div id="consultation-booking">
          <ConsultationBooking />
        </div>

        {/* Contact Methods */}
        <ContactMethods />

        {/* Office Location */}
        <OfficeLocation />

        {/* Resources Section */}
        <ResourcesSection />

        {/* Final CTA Section */}
        <section className="py-20 bg-primary text-white">
          <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h2 className="text-3xl lg:text-4xl font-bold">
                  Ready to Transform Your Marketing?
                </h2>
                <p className="text-xl opacity-90 max-w-2xl mx-auto">
                  Don't let another day pass without a strategic marketing plan. 
                  Your competitors are already ahead - let's help you catch up and surpass them.
                </p>
              </div>

              {/* Urgency Indicators */}
              <div className="grid md:grid-cols-3 gap-6 max-w-3xl mx-auto">
                {[
                  { icon: 'Clock', title: 'Limited Spots', subtitle: 'Only 3 sessions left this week' },
                  { icon: 'TrendingUp', title: 'Proven Results', subtitle: '247% average revenue growth' },
                  { icon: 'Shield', title: 'Risk-Free', subtitle: '100% satisfaction guarantee' }
                ]?.map((item, index) => (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mx-auto mb-3">
                      <Icon name={item?.icon} size={24} color="white" />
                    </div>
                    <h3 className="font-bold mb-1">{item?.title}</h3>
                    <p className="text-sm opacity-80">{item?.subtitle}</p>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="default"
                  size="xl"
                  onClick={scrollToBooking}
                  iconName="Calendar"
                  iconPosition="left"
                  className="bg-accent hover:bg-accent/90 text-white border-none shadow-brand-lg hover-lift animate-pulse-subtle"
                >
                  Book Free Strategy Session Now
                </Button>
                <Button
                  variant="outline"
                  size="xl"
                  onClick={() => window.open('tel:(555) 123-4567', '_self')}
                  iconName="Phone"
                  iconPosition="left"
                  className="border-white/30 text-white hover:bg-white/10"
                >
                  Call (555) 123-4567
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="flex flex-wrap justify-center items-center gap-8 pt-8 border-t border-white/20">
                <div className="flex items-center space-x-2">
                  <Icon name="Star" size={16} color="#F59E0B" />
                  <span className="text-sm opacity-90">4.9/5 Client Rating</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Users" size={16} color="white" />
                  <span className="text-sm opacity-90">500+ Success Stories</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Award" size={16} color="white" />
                  <span className="text-sm opacity-90">Industry Certified</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Shield" size={16} color="white" />
                  <span className="text-sm opacity-90">100% Satisfaction</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      {/* Sticky CTA Bar */}
      <div className={`fixed bottom-0 left-0 right-0 z-40 transition-all duration-300 ${
        showStickyBar ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
      }`}>
        <div className="bg-gradient-brand text-white shadow-brand-lg">
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-accent rounded-full animate-pulse-subtle"></div>
                  <span className="font-semibold">Limited Time Offer</span>
                </div>
                <span className="text-sm opacity-90 hidden sm:block">
                  Free 30-minute strategy session - Only 3 spots left this week
                </span>
              </div>
              
              <div className="flex items-center space-x-3">
                <Button
                  variant="default"
                  size="sm"
                  onClick={handleEmergencyContact}
                  iconName="AlertCircle"
                  iconPosition="left"
                  className="bg-destructive hover:bg-destructive/90 text-white border-none hidden md:flex"
                >
                  Emergency
                </Button>
                <Button
                  variant="default"
                  size="sm"
                  onClick={scrollToBooking}
                  iconName="Calendar"
                  iconPosition="left"
                  className="bg-accent hover:bg-accent/90 text-white border-none shadow-brand-md"
                >
                  Book Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-brand rounded-lg flex items-center justify-center">
                  <Icon name="Zap" size={20} color="white" />
                </div>
                <div>
                  <span className="text-lg font-bold">Branding Pioneers</span>
                  <p className="text-xs text-slate-400">Data-Driven Growth</p>
                </div>
              </div>
              <p className="text-sm text-slate-400">
                Transforming businesses through strategic digital marketing and data-driven growth solutions.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <div className="space-y-2">
                {[
                  { name: 'Services', path: '/services-overview' },
                  { name: 'Case Studies', path: '/case-studies' },
                  { name: 'About Us', path: '/about-us' },
                  { name: 'Contact', path: '/contact' }
                ]?.map((link) => (
                  <a
                    key={link?.path}
                    href={link?.path}
                    className="block text-sm text-slate-400 hover:text-white transition-colors"
                  >
                    {link?.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="font-semibold mb-4">Contact</h3>
              <div className="space-y-2">
                <div className="flex items-center space-x-2">
                  <Icon name="Phone" size={14} color="currentColor" />
                  <span className="text-sm text-slate-400">(555) 123-4567</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="Mail" size={14} color="currentColor" />
                  <span className="text-sm text-slate-400">hello@brandingpioneers.com</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Icon name="MapPin" size={14} color="currentColor" />
                  <span className="text-sm text-slate-400">San Francisco, CA</span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-3">
                {[
                  { icon: 'Linkedin', href: '#' },
                  { icon: 'Twitter', href: '#' },
                  { icon: 'Facebook', href: '#' },
                  { icon: 'Instagram', href: '#' }
                ]?.map((social) => (
                  <a
                    key={social?.icon}
                    href={social?.href}
                    className="w-8 h-8 bg-slate-800 rounded-lg flex items-center justify-center hover:bg-primary transition-colors"
                  >
                    <Icon name={social?.icon} size={16} color="currentColor" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 mt-8 pt-8 text-center">
            <p className="text-sm text-slate-400">
              © {new Date()?.getFullYear()} Branding Pioneers. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;