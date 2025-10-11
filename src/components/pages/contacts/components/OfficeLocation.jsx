import React from 'react';
import Icon from '../../../Appicon';

const OfficeLocation = () => {
  const officeDetails = {
    address: "123 Innovation Drive, Suite 500",
    city: "San Francisco, CA 94105",
    phone: "(555) 123-4567",
    email: "hello@brandingpioneers.com",
    hours: {
      weekdays: "Monday - Friday: 9:00 AM - 6:00 PM",
      weekend: "Saturday: 10:00 AM - 2:00 PM",
      closed: "Sunday: Closed"
    },
    coordinates: {
      lat: 37.7749,
      lng: -122.4194
    }
  };

  const nearbyLandmarks = [
    { name: "Financial District", distance: "0.3 miles", icon: "Building" },
    { name: "Union Square", distance: "0.8 miles", icon: "MapPin" },
    { name: "BART Station", distance: "0.2 miles", icon: "Train" },
    { name: "Parking Garage", distance: "0.1 miles", icon: "Car" }
  ];

  const officeFeatures = [
    { icon: "Wifi", title: "High-Speed Internet", description: "Fiber optic connection" },
    { icon: "Coffee", title: "Refreshments", description: "Coffee, tea, and snacks" },
    { icon: "Car", title: "Parking Available", description: "Validated parking nearby" },
    { icon: "Shield", title: "Secure Building", description: "24/7 security and access control" }
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-primary mb-4">
            Visit Our Office
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Located in the heart of San Francisco's business district. 
            Schedule an in-person meeting or stop by during our office hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Map Section */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-brand-lg overflow-hidden">
              <div className="h-80 relative">
                <iframe
                  width="100%"
                  height="100%"
                  loading="lazy"
                  title="Branding Pioneers Office Location"
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://www.google.com/maps?q=${officeDetails?.coordinates?.lat},${officeDetails?.coordinates?.lng}&z=15&output=embed`}
                  className="border-0"
                ></iframe>
                
                {/* Map Overlay */}
                <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-brand-md">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary rounded-full animate-pulse-subtle"></div>
                    <span className="text-sm font-medium text-primary">Our Office</span>
                  </div>
                </div>
              </div>

              {/* Address Details */}
              <div className="p-6 space-y-4">
                <div className="flex items-start space-x-3">
                  <Icon name="MapPin" size={20} color="var(--color-primary)" className="mt-1" />
                  <div>
                    <p className="font-semibold text-primary">{officeDetails?.address}</p>
                    <p className="text-text-secondary">{officeDetails?.city}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Icon name="Phone" size={20} color="var(--color-primary)" />
                  <a 
                    href={`tel:${officeDetails?.phone}`}
                    className="font-medium text-primary hover:text-secondary transition-colors"
                  >
                    {officeDetails?.phone}
                  </a>
                </div>

                <div className="flex items-center space-x-3">
                  <Icon name="Mail" size={20} color="var(--color-primary)" />
                  <a 
                    href={`mailto:${officeDetails?.email}`}
                    className="font-medium text-primary hover:text-secondary transition-colors"
                  >
                    {officeDetails?.email}
                  </a>
                </div>
              </div>
            </div>

            {/* Nearby Landmarks */}
            <div className="bg-white rounded-2xl shadow-brand-lg p-6">
              <h3 className="font-bold text-primary mb-4 flex items-center space-x-2">
                <Icon name="Navigation" size={20} color="var(--color-primary)" />
                <span>Nearby Landmarks</span>
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {nearbyLandmarks?.map((landmark, index) => (
                  <div key={index} className="flex items-center space-x-3 p-3 bg-surface rounded-lg">
                    <Icon name={landmark?.icon} size={16} color="var(--color-text-secondary)" />
                    <div>
                      <p className="text-sm font-medium text-primary">{landmark?.name}</p>
                      <p className="text-xs text-text-secondary">{landmark?.distance}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Office Information */}
          <div className="space-y-6">
            {/* Office Hours */}
            <div className="bg-white rounded-2xl shadow-brand-lg p-8">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center space-x-3">
                <Icon name="Clock" size={24} color="var(--color-primary)" />
                <span>Office Hours</span>
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="font-medium text-primary">Weekdays</span>
                  <span className="text-text-secondary">{officeDetails?.hours?.weekdays}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-border">
                  <span className="font-medium text-primary">Saturday</span>
                  <span className="text-text-secondary">{officeDetails?.hours?.weekend}</span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="font-medium text-primary">Sunday</span>
                  <span className="text-text-secondary">{officeDetails?.hours?.closed}</span>
                </div>
              </div>

              {/* Current Status */}
              <div className="mt-6 p-4 bg-success/10 border border-success/20 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-success rounded-full animate-pulse-subtle"></div>
                  <span className="font-medium text-success">Currently Open</span>
                  <span className="text-sm text-text-secondary">Closes at 6:00 PM</span>
                </div>
              </div>
            </div>

            {/* Office Features */}
            <div className="bg-white rounded-2xl shadow-brand-lg p-8">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center space-x-3">
                <Icon name="Star" size={24} color="var(--color-primary)" />
                <span>Office Amenities</span>
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                {officeFeatures?.map((feature, index) => (
                  <div key={index} className="p-4 bg-surface rounded-xl">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Icon name={feature?.icon} size={18} color="var(--color-primary)" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-primary text-sm">{feature?.title}</h4>
                        <p className="text-xs text-text-secondary">{feature?.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Directions */}
            <div className="bg-white rounded-2xl shadow-brand-lg p-8">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center space-x-3">
                <Icon name="Route" size={24} color="var(--color-primary)" />
                <span>Getting Here</span>
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Icon name="Car" size={20} color="var(--color-text-secondary)" className="mt-1" />
                  <div>
                    <h4 className="font-semibold text-primary">By Car</h4>
                    <p className="text-sm text-text-secondary">
                      Take Highway 101 to the Financial District exit. 
                      Validated parking available at 456 Parking Plaza.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Icon name="Train" size={20} color="var(--color-text-secondary)" className="mt-1" />
                  <div>
                    <h4 className="font-semibold text-primary">By Public Transit</h4>
                    <p className="text-sm text-text-secondary">
                      Montgomery Street BART station is 2 blocks away. 
                      Multiple bus lines stop within 1 block of our office.
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Icon name="Plane" size={20} color="var(--color-text-secondary)" className="mt-1" />
                  <div>
                    <h4 className="font-semibold text-primary">From Airport</h4>
                    <p className="text-sm text-text-secondary">
                      SFO is 30 minutes by BART or taxi. 
                      We can arrange airport pickup for important meetings.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Visit CTA */}
        <div className="mt-16 text-center bg-gradient-brand rounded-2xl p-12 text-white">
          <h3 className="text-2xl font-bold mb-4">Ready to Visit?</h3>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Schedule an in-person meeting to discuss your marketing strategy. 
            We'll provide a comprehensive analysis and custom recommendations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-accent hover:bg-accent/90 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2">
              <Icon name="Calendar" size={20} color="white" />
              <span>Schedule Visit</span>
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2">
              <Icon name="Navigation" size={20} color="white" />
              <span>Get Directions</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OfficeLocation;