import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaBell, FaLock, FaArrowRight } from 'react-icons/fa';

const Home = () => {
  const { user } = useAuth();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Color palette
  const colors = {
    primary: '#1E40AF',
    secondary: '#7C3AED',
    accent: '#F59E0B',
    success: '#10B981',
    danger: '#EF4444',
    warning: '#F59E0B',
    info: '#3B82F6',
    dark: '#1F2937',
    light: '#F9FAFB',
  };

  const services = [
    {
      name: 'Bike Rental',
      icon: '🏍️',
      link: '/search',
      gradient: `from-blue-500 to-blue-700`,
      bgColor: 'bg-blue-500',
      image: '/bikehome.jpeg',
      color: colors.primary,
      status: 'active',
    },
    {
      name: 'Professional Servicing',
      icon: '🔧',
      link: '/servicing',
      gradient: `from-emerald-500 to-emerald-700`,
      bgColor: 'bg-emerald-500',
      image: 'https://images.unsplash.com/photo-1486754735734-325b5831c3ad?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      color: colors.success,
      status: 'coming-soon',
    },
    {
      name: 'Genuine Spare Parts',
      icon: '⚙️',
      link: '/spareparts',
      gradient: `from-amber-500 to-orange-600`,
      bgColor: 'bg-amber-500',
      image: 'https://images.unsplash.com/photo-1558347796-b22dcdf61b7d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      color: colors.accent,
      status: 'coming-soon',
    },
    {
      name: 'Buy & Sell',
      icon: '🏪',
      link: '/buysell',
      gradient: `from-purple-500 to-purple-700`,
      bgColor: 'bg-purple-500',
      image: 'https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80',
      color: colors.secondary,
      status: 'coming-soon',
    },
  ];

  const handleNotifyClick = (e, serviceName) => {
    e.preventDefault();
    alert(`We'll notify you when ${serviceName} launches!`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section - Original Background Colors */}
      <section className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 min-h-screen overflow-hidden">
        {/* Background Pattern - Original */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMiI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iNCIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-8 sm:py-12 md:py-16">
          {/* Header - Compact */}
          <div className="text-center mb-8 sm:mb-10 md:mb-14">
            <div className="inline-block mb-3 sm:mb-4">
              <span className="px-3 sm:px-4 py-1.5 sm:py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-white/90 text-xs sm:text-sm font-medium">
                ✨ Your Ultimate Vehicle Solution Platform
              </span>
            </div>
            
            {/* Heading */}
            <h1 className="text-4xl sm:text-6xl md:text-4xl lg:text-6xl font-bold mb-3 sm:mb-4">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                VEGATAS
              </span>
            </h1>
            
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 font-light max-w-3xl mx-auto px-4">
              Your one-stop solution for all vehicle needs
            </p>
          </div>

          {/* Service Cards - Equal Height with Flexbox */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6 lg:gap-8 mb-12 sm:mb-16">
            {services.map((service, index) => {
              const isComingSoon = service.status === 'coming-soon';
              
              return (
                <Link
                  key={service.name}
                  to={isComingSoon ? '#' : service.link}
                  onClick={(e) => isComingSoon && handleNotifyClick(e, service.name)}
                  className={`group relative backdrop-blur-xl bg-white/95 rounded-2xl sm:rounded-3xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden flex flex-col ${
                    !isComingSoon ? 'hover:-translate-y-3 sm:hover:-translate-y-4 hover:scale-105 cursor-pointer' : 'opacity-75 cursor-not-allowed'
                  }`}
                  style={{
                    animationDelay: `${index * 100}ms`,
                  }}
                >
                  {/* Glassmorphism Border */}
                  <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-white/50 via-transparent to-transparent opacity-50"></div>
                  
                  {/* Image Section */}
                  <div className="relative h-40 sm:h-48 md:h-52 lg:h-56 overflow-hidden rounded-t-2xl sm:rounded-t-3xl flex-shrink-0">
                    <img
                      src={service.image}
                      alt={service.name}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        !isComingSoon && 'group-hover:scale-125 group-hover:rotate-2'
                      }`}
                    />
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-90 group-hover:opacity-95 transition-opacity duration-300`}></div>
                    
                    {/* Icon */}
                    <div className="absolute top-3 sm:top-4 md:top-6 right-3 sm:right-4 md:right-6">
                      <div className={`w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 bg-white/30 backdrop-blur-md rounded-xl sm:rounded-2xl flex items-center justify-center ${
                        !isComingSoon && 'group-hover:rotate-12 group-hover:scale-110'
                      } transition-all duration-500 shadow-lg`}>
                        <span className="text-2xl sm:text-3xl md:text-4xl filter drop-shadow-lg">{service.icon}</span>
                      </div>
                    </div>

                    {/* Coming Soon Overlay */}
                    {isComingSoon && (
                      <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center gap-1 sm:gap-2">
                        <FaLock className="text-white text-xl sm:text-2xl md:text-3xl" />
                        <span className="text-white font-bold text-sm sm:text-base md:text-lg">COMING SOON</span>
                      </div>
                    )}
                  </div>

                  {/* Content Section - Flex Column with Space Between */}
                  <div className="relative p-4 sm:p-5 md:p-6 lg:p-8 flex flex-col flex-grow">
                    {/* Title - Takes available space */}
                    <h3 className={`text-lg sm:text-xl md:text-2xl font-bold ${
                      isComingSoon ? 'text-gray-600' : 'text-gray-900 group-hover:text-blue-600'
                    } mb-4 transition-colors duration-300 flex-grow`}>
                      {service.name}
                    </h3>

                    {/* Action Button - Always at bottom */}
                    <div className="mt-auto">
                      {isComingSoon ? (
                        <div className="flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 bg-gray-100 rounded-xl font-bold text-gray-500 text-sm sm:text-base">
                          <FaBell className="text-sm sm:text-base" />
                          <span>Notify Me</span>
                        </div>
                      ) : (
                        <div 
                          className="flex items-center justify-between px-4 py-2.5 sm:py-3 rounded-xl font-bold text-sm sm:text-base transition-all duration-300 group-hover:shadow-lg"
                          style={{ 
                            backgroundColor: `${service.color}15`,
                            color: service.color 
                          }}
                        >
                          <span>Explore Now</span>
                          <FaArrowRight className="group-hover:translate-x-2 transition-transform duration-300 text-base sm:text-lg" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Glow Effect */}
                  {!isComingSoon && (
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-t from-purple-600/10 via-transparent to-blue-600/10 transition-opacity duration-500 pointer-events-none rounded-2xl sm:rounded-3xl"></div>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Stats Section */}
          <div className="mt-10 sm:mt-12 md:mt-16">
            <p className="text-center text-white/80 text-sm sm:text-base md:text-lg mb-4 sm:mb-6 px-4">
              Trusted by 50,000+ customers across 25+ cities
            </p>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto px-4">
              {[
                { number: "50K+", label: "Customers" },
                { number: "25+", label: "Cities" },
                { number: "1000+", label: "Vehicles" },
                { number: "24/7", label: "Support" }
              ].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-0.5 sm:mb-1">
                    {stat.number}
                  </div>
                  <div className="text-white/70 text-xs sm:text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 sm:mb-4 md:mb-6 px-4">
              Why Choose <span style={{ color: colors.primary }}>VegoBike</span>?
            </h2>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
              We're committed to providing exceptional service and value
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 sm:gap-10 md:gap-12 px-4">
            {[
              {
                icon: "⚡",
                title: "Lightning Fast",
                color: colors.accent
              },
              {
                icon: "🛡️",
                title: "100% Secure",
                color: colors.success
              },
              {
                icon: "💎",
                title: "Premium Quality",
                color: colors.secondary
              }
            ].map((feature, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div 
                  className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-4 sm:mb-5 md:mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-xl"
                  style={{ backgroundColor: feature.color }}
                >
                  <span className="text-2xl sm:text-3xl md:text-4xl">{feature.icon}</span>
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-2 sm:mb-3 md:mb-4 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
