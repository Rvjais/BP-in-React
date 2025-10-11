import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../ui/Button';
import Icon from '../../../Appicon';

const StickyCtaBar = () => {
  const navigate = useNavigate();
  const [isVisible, setIsVisible] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Show CTA bar after scrolling past the hero section
      setIsVisible(scrollPosition > windowHeight * 0.5);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBookConsultation = () => {
    navigate('/contact');
  };

  const handleCallNow = () => {
    window.open('tel:+1-555-0123', '_self');
  };

  const toggleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  const handleClose = () => {
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ${
      isMinimized ? 'transform translate-y-12' : 'transform translate-y-0'
    }`}>
      <div className="bg-gradient-brand shadow-brand-lg border-t border-white/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {!isMinimized ? (
            <div className="py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="hidden md:flex items-center space-x-3">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                      <Icon name="Zap" size={20} color="white" />
                    </div>
                    <div>
                      <div className="text-white font-semibold">Ready to Transform Your Business?</div>
                      <div className="text-white/80 text-sm">Book a free strategy session and discover your growth potential</div>
                    </div>
                  </div>
                  
                  <div className="md:hidden">
                    <div className="text-white font-semibold text-sm">Ready to Get Started?</div>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  {/* Desktop CTAs */}
                  <div className="hidden md:flex items-center space-x-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCallNow}
                      iconName="Phone"
                      iconPosition="left"
                      iconSize={16}
                      className="bg-white/10 border-white/30 text-white hover:bg-white/20 hover:border-white/50"
                    >
                      Call (555) 0123
                    </Button>
                    
                    <Button
                      variant="default"
                      size="sm"
                      onClick={handleBookConsultation}
                      iconName="Calendar"
                      iconPosition="left"
                      iconSize={16}
                      className="bg-white text-primary hover:bg-white/90 shadow-brand-md animate-pulse-subtle"
                    >
                      Book Free Strategy Session
                    </Button>
                  </div>

                  {/* Mobile CTAs */}
                  <div className="md:hidden flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleCallNow}
                      iconName="Phone"
                      iconPosition="left"
                      iconSize={14}
                      className="bg-white/10 border-white/30 text-white hover:bg-white/20 text-xs px-3 py-2"
                    >
                      Call
                    </Button>
                    
                    <Button
                      variant="default"
                      size="sm"
                      onClick={handleBookConsultation}
                      iconName="Calendar"
                      iconPosition="left"
                      iconSize={14}
                      className="bg-white text-primary hover:bg-white/90 text-xs px-3 py-2"
                    >
                      Book Session
                    </Button>
                  </div>

                  {/* Control Buttons */}
                  <div className="flex items-center space-x-2 ml-4 border-l border-white/20 pl-4">
                    <button
                      onClick={toggleMinimize}
                      className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200"
                      aria-label="Minimize"
                    >
                      <Icon name="Minus" size={16} />
                    </button>
                    
                    <button
                      onClick={handleClose}
                      className="p-2 text-white/70 hover:text-white hover:bg-white/10 rounded-lg transition-colors duration-200"
                      aria-label="Close"
                    >
                      <Icon name="X" size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="py-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Icon name="Zap" size={16} color="white" />
                  </div>
                  <span className="text-white font-medium text-sm">Free Strategy Session Available</span>
                </div>

                <div className="flex items-center space-x-2">
                  <Button
                    variant="default"
                    size="xs"
                    onClick={handleBookConsultation}
                    iconName="Calendar"
                    iconPosition="left"
                    iconSize={12}
                    className="bg-white text-primary hover:bg-white/90 text-xs px-3 py-1"
                  >
                    Book Now
                  </Button>
                  
                  <button
                    onClick={toggleMinimize}
                    className="p-1 text-white/70 hover:text-white hover:bg-white/10 rounded transition-colors duration-200"
                    aria-label="Expand"
                  >
                    <Icon name="Plus" size={14} />
                  </button>
                  
                  <button
                    onClick={handleClose}
                    className="p-1 text-white/70 hover:text-white hover:bg-white/10 rounded transition-colors duration-200"
                    aria-label="Close"
                  >
                    <Icon name="X" size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Floating Action Button for Mobile (when minimized) */}
      {isMinimized && (
        <div className="md:hidden fixed bottom-4 right-4">
          <button
            onClick={handleBookConsultation}
            className="w-14 h-14 bg-gradient-brand rounded-full shadow-brand-lg flex items-center justify-center animate-pulse-subtle hover-scale"
          >
            <Icon name="Calendar" size={24} color="white" />
          </button>
        </div>
      )}
    </div>
  );
};

export default StickyCtaBar;