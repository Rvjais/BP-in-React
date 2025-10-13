import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Icon from '../Appicon';
import Button from './Button';
import logo from '../../assets/logo.png'
const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigationItems = [
    { name: 'Home', path: '/homepage', icon: 'Home' },
    { name: 'Services', path: '/services-overview', icon: 'Briefcase' },
    { name: 'Case Studies', path: '/case-studies', icon: 'BarChart3' },
    { name: 'About', path: '/about-us', icon: 'Users' },
    { name: 'Contact', path: '/contact', icon: 'MessageCircle' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigation = (path) => {
    navigate(path);
    setIsMobileMenuOpen(false);
  };

  const isActivePath = (path) => {
    return location?.pathname === path;
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-brand-md' 
          : 'bg-white/90 backdrop-blur-sm'
      }`}
    >
      <div className="w-full">
        <div className="flex items-center justify-between h-16 px-6 lg:px-8">
          {/* Logo Section */}
          <div 
            className="flex items-center cursor-pointer hover-scale"
            onClick={() => handleNavigation('/homepage')}
          >
            <div className="flex items-center space-x-3">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-brand rounded flex items-center justify-center shadow-brand-sm">
                  <img src={logo} alt="" />
                </div>
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-accent rounded-full animate-pulse-subtle"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold text-primary tracking-tight">
                  Branding Pioneers
                </span>
                <span className="text-xs text-text-secondary font-medium tracking-wide">
                  Data-Driven Growth
                </span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems?.map((item) => (
              <button
                key={item?.path}
                onClick={() => handleNavigation(item?.path)}
                className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover-lift ${
                  isActivePath(item?.path)
                    ? 'text-primary bg-primary/5 shadow-brand-sm'
                    : 'text-text-secondary hover:text-primary hover:bg-surface'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <Icon 
                    name={item?.icon} 
                    size={16} 
                    color={isActivePath(item?.path) ? 'var(--color-primary)' : 'currentColor'} 
                  />
                  <span>{item?.name}</span>
                </div>
                {isActivePath(item?.path) && (
                  <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-accent rounded-full"></div>
                )}
              </button>
            ))}
          </nav>

          {/* CTA Button - Desktop */}
          <div className="hidden lg:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleNavigation('/contact')}
              iconName="Phone"
              iconPosition="left"
              iconSize={16}
              className="hover-scale"
            >
              Call Now
            </Button>
            <Button
              variant="default"
              size="sm"
              onClick={() => handleNavigation('/contact')}
              iconName="Calendar"
              iconPosition="left"
              iconSize={16}
              className="bg-gradient-brand hover:shadow-brand-md animate-pulse-subtle"
            >
              Book Strategy Session
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMobileMenu}
            className="lg:hidden p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-surface transition-colors duration-200"
            aria-label="Toggle mobile menu"
          >
            <Icon 
              name={isMobileMenuOpen ? "X" : "Menu"} 
              size={24} 
              color="currentColor" 
            />
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div 
          className={`lg:hidden transition-all duration-300 ease-brand ${
            isMobileMenuOpen 
              ? 'max-h-96 opacity-100' :'max-h-0 opacity-0 overflow-hidden'
          }`}
        >
          <div className="px-6 py-4 bg-white/95 backdrop-blur-md border-t border-border shadow-brand-lg">
            <nav className="space-y-2">
              {navigationItems?.map((item) => (
                <button
                  key={item?.path}
                  onClick={() => handleNavigation(item?.path)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all duration-200 ${
                    isActivePath(item?.path)
                      ? 'text-primary bg-primary/5 shadow-brand-sm border-brand-accent'
                      : 'text-text-secondary hover:text-primary hover:bg-surface'
                  }`}
                >
                  <Icon 
                    name={item?.icon} 
                    size={18} 
                    color={isActivePath(item?.path) ? 'var(--color-primary)' : 'currentColor'} 
                  />
                  <span className="font-medium">{item?.name}</span>
                  {isActivePath(item?.path) && (
                    <div className="ml-auto w-2 h-2 bg-accent rounded-full"></div>
                  )}
                </button>
              ))}
            </nav>
            
            {/* Mobile CTA Buttons */}
            <div className="mt-6 space-y-3">
              <Button
                variant="outline"
                fullWidth
                onClick={() => handleNavigation('/contact')}
                iconName="Phone"
                iconPosition="left"
                iconSize={18}
              >
                Call Now
              </Button>
              <Button
                variant="default"
                fullWidth
                onClick={() => handleNavigation('/contact')}
                iconName="Calendar"
                iconPosition="left"
                iconSize={18}
                className="bg-gradient-brand animate-pulse-subtle"
              >
                Book Strategy Session
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;