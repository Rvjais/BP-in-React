// import React, { useEffect, useRef } from 'react';
// import Icon from '../../../Appicon';
// import Image from '../../../AppImage';

// const TrustSignals = () => {
//   const sectionRef = useRef(null);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add('animate-fade-in');
//           }
//         });
//       },
//       { threshold: 0.1 }
//     );

//     if (sectionRef?.current) observer?.observe(sectionRef?.current);
//     return () => observer?.disconnect();
//   }, []);

//   const certifications = [
//     {
//       name: 'Google Partner',
//       logo: 'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=120&h=60&fit=crop',
//       description: 'Certified Google Ads & Analytics Partner'
//     },
//     {
//       name: 'Facebook Marketing',
//       logo: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=120&h=60&fit=crop',
//       description: 'Meta Business Partner Certification'
//     },
//     {
//       name: 'HubSpot Certified',
//       logo: 'https://images.unsplash.com/photo-1572021335469-31706a17aaef?w=120&h=60&fit=crop',
//       description: 'Inbound Marketing Certification'
//     },
//     {
//       name: 'Salesforce Partner',
//       logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=120&h=60&fit=crop',
//       description: 'Marketing Cloud Specialist'
//     }
//   ];

//   const awards = [
//     {
//       title: 'Best Digital Agency 2024',
//       organization: 'Marketing Excellence Awards',
//       icon: 'Trophy',
//       year: '2024'
//     },
//     {
//       title: 'Top SEO Company',
//       organization: 'Search Engine Land',
//       icon: 'Award',
//       year: '2024'
//     },
//     {
//       title: 'Innovation in Marketing',
//       organization: 'Digital Marketing Institute',
//       icon: 'Star',
//       year: '2023'
//     },
//     {
//       title: 'Client Satisfaction Award',
//       organization: 'Business Review Board',
//       icon: 'Heart',
//       year: '2023'
//     }
//   ];

//   const clientLogos = [
//     { name: 'TechFlow Solutions', logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=150&h=80&fit=crop' },
//     { name: 'EcoGreen Marketplace', logo: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=150&h=80&fit=crop' },
//     { name: 'HealthFirst Clinic', logo: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=150&h=80&fit=crop' },
//     { name: 'FitLife Nutrition', logo: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=150&h=80&fit=crop' },
//     { name: 'Urban Design Co', logo: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=150&h=80&fit=crop' },
//     { name: 'Global Logistics', logo: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=150&h=80&fit=crop' }
//   ];

//   const securityFeatures = [
//     {
//       title: 'SSL Secured',
//       description: 'Enterprise-grade encryption',
//       icon: 'Shield'
//     },
//     {
//       title: 'GDPR Compliant',
//       description: 'Full data protection compliance',
//       icon: 'Lock'
//     },
//     {
//       title: 'SOC 2 Certified',
//       description: 'Audited security controls',
//       icon: 'CheckCircle'
//     },
//     {
//       title: '99.9% Uptime',
//       description: 'Reliable service guarantee',
//       icon: 'Zap'
//     }
//   ];

//   return (
//     <section ref={sectionRef} className="py-20 bg-gradient-to-br from-white to-slate-50 opacity-0">
//       <div className="max-w-7xl mx-auto px-6 lg:px-8">
//         <div className="text-center mb-16">
//           <div className="inline-flex items-center px-4 py-2 bg-primary/5 rounded-full mb-6">
//             <Icon name="Shield" size={16} color="var(--color-primary)" className="mr-2" />
//             <span className="text-sm font-medium text-primary">Trusted & Certified</span>
//           </div>
          
//           <h2 className="text-4xl lg:text-5xl font-bold text-primary mb-6">
//             Trusted by Industry
//             <span className="block bg-gradient-brand bg-clip-text text-transparent">Leaders Worldwide</span>
//           </h2>
          
//           <p className="text-xl text-text-secondary max-w-3xl mx-auto">
//             Our certifications, awards, and client partnerships demonstrate our commitment to excellence and industry-leading expertise.
//           </p>
//         </div>

//         {/* Client Logos */}
//         <div className="mb-16">
//           <h3 className="text-center text-lg font-semibold text-primary mb-8">Trusted by 500+ Growing Businesses</h3>
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
//             {clientLogos?.map((client, index) => (
//               <div
//                 key={index}
//                 className="flex items-center justify-center p-4 bg-white rounded-lg shadow-brand-sm hover-lift grayscale hover:grayscale-0 transition-all duration-300"
//               >
//                 <Image
//                   src={client?.logo}
//                   alt={client?.name}
//                   className="max-w-full h-12 object-contain"
//                 />
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Certifications */}
//         <div className="mb-16">
//           <h3 className="text-center text-2xl font-bold text-primary mb-8">Platform Certifications</h3>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {certifications?.map((cert, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-xl p-6 shadow-brand-md hover-lift text-center"
//               >
//                 <div className="mb-4">
//                   <Image
//                     src={cert?.logo}
//                     alt={cert?.name}
//                     className="w-20 h-10 object-contain mx-auto"
//                   />
//                 </div>
//                 <h4 className="font-semibold text-primary mb-2">{cert?.name}</h4>
//                 <p className="text-sm text-text-secondary">{cert?.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Awards & Recognition */}
//         <div className="mb-16">
//           <h3 className="text-center text-2xl font-bold text-primary mb-8">Awards & Recognition</h3>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {awards?.map((award, index) => (
//               <div
//                 key={index}
//                 className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 shadow-brand-sm hover-lift text-center"
//               >
//                 <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-brand rounded-lg mb-4">
//                   <Icon name={award?.icon} size={24} color="white" />
//                 </div>
//                 <h4 className="font-semibold text-primary mb-2">{award?.title}</h4>
//                 <p className="text-sm text-text-secondary mb-2">{award?.organization}</p>
//                 <div className="inline-flex items-center px-2 py-1 bg-accent/10 rounded-full">
//                   <span className="text-xs font-medium text-accent">{award?.year}</span>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Security & Compliance */}
//         <div className="mb-16">
//           <h3 className="text-center text-2xl font-bold text-primary mb-8">Security & Compliance</h3>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
//             {securityFeatures?.map((feature, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-xl p-6 shadow-brand-sm hover-lift text-center border border-success/20"
//               >
//                 <div className="inline-flex items-center justify-center w-12 h-12 bg-success/10 rounded-lg mb-4">
//                   <Icon name={feature?.icon} size={24} color="var(--color-success)" />
//                 </div>
//                 <h4 className="font-semibold text-primary mb-2">{feature?.title}</h4>
//                 <p className="text-sm text-text-secondary">{feature?.description}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Trust Metrics */}
//         <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white text-center">
//           <h3 className="text-2xl font-bold mb-8">Why Businesses Choose Us</h3>
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             <div>
//               <div className="text-4xl font-bold mb-2">500+</div>
//               <div className="text-white/80">Successful Projects</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold mb-2">98%</div>
//               <div className="text-white/80">Client Retention</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold mb-2">247%</div>
//               <div className="text-white/80">Average ROI</div>
//             </div>
//             <div>
//               <div className="text-4xl font-bold mb-2">24/7</div>
//               <div className="text-white/80">Expert Support</div>
//             </div>
//           </div>
//         </div>

//         {/* Privacy & Terms */}
//         <div className="mt-12 text-center">
//           <div className="flex flex-wrap justify-center items-center space-x-6 text-sm text-text-secondary">
//             <div className="flex items-center space-x-2">
//               <Icon name="Shield" size={16} color="var(--color-success)" />
//               <span>Privacy Protected</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <Icon name="Lock" size={16} color="var(--color-success)" />
//               <span>Data Encrypted</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <Icon name="CheckCircle" size={16} color="var(--color-success)" />
//               <span>GDPR Compliant</span>
//             </div>
//             <div className="flex items-center space-x-2">
//               <Icon name="Clock" size={16} color="var(--color-success)" />
//               <span>24/7 Monitoring</span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TrustSignals;