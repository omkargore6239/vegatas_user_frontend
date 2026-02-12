import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin, Smartphone } from 'lucide-react';

const Footer = () => {
  const [openSection, setOpenSection] = useState('');

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? '' : section);
  };

  const footerSections = {
    services: {
      title: 'Our Services',
      links: [
        { name: 'Bike Rental', path: '/rental/search' },
        // { name: 'Bike Servicing', path: '/servicing' },
        // { name: 'Spare Parts', path: '/spareparts' },
        // { name: 'Buy & Sell Bikes', path: '/buysell' },
      ]
    },
    quickLinks: {
      title: 'Quick Links',
      links: [
        { name: 'About Us', path: '/about-us' },
        { name: 'Contact Us', path: '/contact-us' },
        { name: 'FAQ', path: '/faq' },
        { name: 'My Bookings', path: '/rental/search/my-bookings' },
      ]
    },
    policies: {
      title: 'Policies',
      links: [
        { name: 'Terms & Conditions', path: '/terms-and-conditions' },
        { name: 'Refund Policy', path: '/refund-policy' },
        { name: 'Return Policy', path: '/return-policy' },
        { name: 'Shipping Policy', path: '/shipping-policy' },
      ]
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        {/* Desktop Layout */}
        <div className="hidden lg:grid lg:grid-cols-12 gap-6">
          {/* Company Info */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center group">
  <h1
    className="text-2xl font-extrabold bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent 
               transition-transform duration-200 group-hover:scale-105"
  >
    VEGATAS
  </h1>
</Link>



            <p className="text-gray-400 text-sm mb-4 leading-relaxed">
              Your trusted partner for two-wheeler rentals in Pune. Quality bikes, servicing, and spare parts.
            </p>
            
            {/* Contact Info - Compact */}
            <div className="space-y-2 mb-4">
              <a href="tel:09876543211" className="flex items-center text-gray-400 hover:text-blue-400 transition-colors text-sm group">
                <Phone className="w-3.5 h-3.5 text-blue-400 mr-2" />
                <span>+91 09876543211</span>
              </a>
              <a href="mailto:VEGATASbike00@gmail.com" className="flex items-center text-gray-400 hover:text-blue-400 transition-colors text-sm group">
                <Mail className="w-3.5 h-3.5 text-blue-400 mr-2" />
                <span>VEGATAS@gmail.com</span>
              </a>
              <div className="flex items-start text-gray-400 text-sm">
                <MapPin className="w-3.5 h-3.5 text-blue-400 mr-2 mt-0.5 flex-shrink-0" />
                <span>Suhas Society, saarrthi serentiy, Paud Rd, 
                  Anant Kurpa Society, Madhav Baug, 
                  Shivthirth Nagar, 
                  Kothrud, Pune, Maharashtra 
                  411038</span>
              </div>
            </div>

            {/* Social Links - Compact */}
            <div className="flex space-x-2">
              {[
                // { Icon: Facebook, href: 'https://www.facebook.com/', label: 'Facebook' },
                // { Icon: Twitter, href: '#', label: 'Twitter' },
                // { Icon: Instagram, href: 'https://www.instagram.com/', label: 'Instagram' },
                // { Icon: Linkedin, href: '#', label: 'LinkedIn' }
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="bg-gray-800 hover:bg-blue-600 p-2 rounded-lg transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h4 className="text-base font-semibold mb-3 text-white">{footerSections.services.title}</h4>
            <ul className="space-y-2">
              {footerSections.services.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm inline-flex items-center group"
                  >
                    <span className="text-blue-400 mr-1.5 group-hover:translate-x-0.5 transition-transform">→</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h4 className="text-base font-semibold mb-3 text-white">{footerSections.quickLinks.title}</h4>
            <ul className="space-y-2">
              {footerSections.quickLinks.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm inline-flex items-center group"
                  >
                    <span className="text-blue-400 mr-1.5 group-hover:translate-x-0.5 transition-transform">→</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies & Download App - RIGHT SIDE */}
          <div className="lg:col-span-3">
            <h4 className="text-base font-semibold mb-3 text-white">{footerSections.policies.title}</h4>
            <ul className="space-y-2 mb-6">
              {footerSections.policies.links.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-blue-400 transition-colors text-sm inline-flex items-center group"
                  >
                    <span className="text-blue-400 mr-1.5 group-hover:translate-x-0.5 transition-transform">→</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Download App Section - RIGHT SIDE */}
            {/* <div>
              <h5 className="text-sm font-semibold text-white mb-2 flex items-center">
                <Smartphone className="w-4 h-4 mr-1.5" />
                Download Our App
              </h5>
              <a
                href="https://play.google.com/store/apps/details?id=com.VEGATASbike"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block hover:scale-105 transition-transform duration-300"
              >
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                  alt="Get it on Google Play"
                  className="h-10 w-auto"
                />
              </a>
            </div> */}
          </div>
        </div>

        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden">
          {/* Company Info - Always Visible */}
          <div className="mb-6 pb-6 border-b border-gray-700">
            <Link to="/" className="flex items-center group">
  <h1
    className="text-2xl font-extrabold bg-gradient-to-r from-red-500 via-red-600 to-red-700 bg-clip-text text-transparent 
               transition-transform duration-200 group-hover:scale-105"
  >
    VEGATAS
  </h1>
</Link>


            <p className="text-gray-400 text-xs mb-4 leading-relaxed">
              Two-wheeler rentals in Pune. Quality bikes & services.
            </p>

            {/* Contact Info - Mobile Compact */}
            <div className="space-y-2 mb-4">
              <a href="tel:09876543211" className="flex items-center text-gray-400 hover:text-blue-400 transition-colors text-xs">
                <Phone className="w-3 h-3 text-blue-400 mr-2" />
                <span>+91 123456789</span>
              </a>
              <a href="mailto:VEGATASbike00@gmail.com" className="flex items-center text-gray-400 hover:text-blue-400 transition-colors text-xs">
                <Mail className="w-3 h-3 text-blue-400 mr-2" />
                <span>VEGATASbike00@gmail.com</span>
              </a>
            </div>

            {/* Social Links - Mobile */}
            <div className="flex space-x-2">
              {[
                // { Icon: Facebook, href: 'https://www.facebook.com/', label: 'Facebook' },
                // { Icon: Twitter, href: '#', label: 'Twitter' },
                // { Icon: Instagram, href: 'https://www.instagram.com/', label: 'Instagram' },
                // { Icon: Linkedin, href: '#', label: 'LinkedIn' }
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="bg-gray-800 hover:bg-blue-600 p-1.5 rounded-lg transition-colors"
                >
                  <Icon className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Dropdown Sections - Compact */}
          {Object.entries(footerSections).map(([key, section]) => (
            <div key={key} className="border-b border-gray-700">
              <button
                onClick={() => toggleSection(key)}
                className="w-full flex items-center justify-between py-3 text-left group"
                aria-expanded={openSection === key}
              >
                <h4 className="text-sm font-semibold text-white group-hover:text-blue-400 transition-colors">
                  {section.title}
                </h4>
                <ChevronDown
                  className={`w-4 h-4 text-gray-400 transform transition-transform duration-300 ${
                    openSection === key ? 'rotate-180 text-blue-400' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openSection === key ? 'max-h-64 pb-3' : 'max-h-0'
                }`}
              >
                <ul className="space-y-2 pl-1">
                  {section.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-gray-400 hover:text-blue-400 transition-colors text-xs flex items-center"
                        onClick={() => setOpenSection('')}
                      >
                        <span className="text-blue-400 mr-1.5">•</span>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Bottom Bar - Compact */}
      <div className="border-t border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-2 sm:space-y-0 text-xs">
            <p className="text-gray-400 text-center sm:text-left">
              © {new Date().getFullYear()} VEGATAS Bike. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link to="/terms-and-conditions" className="text-gray-400 hover:text-blue-400 transition-colors">
                Terms
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/refund-policy" className="text-gray-400 hover:text-blue-400 transition-colors">
                Privacy
              </Link>
              <span className="text-gray-600">•</span>
              <Link to="/contact-us" className="text-gray-400 hover:text-blue-400 transition-colors">
                Support
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Keywords Section (Hidden) */}
      <div className="sr-only" aria-hidden="true">
        <p>
          Bike rental in Pune, two wheeler rental Pune, scooter rental Pune, motorbike rental Pune, 
          bike on rent Pune, bike rental service Pune, monthly bike rental Pune, daily bike rental Pune,
          bike servicing Pune, bike maintenance Pune, bike repair Pune, doorstep bike service Pune,
          bike spare parts Pune, genuine bike parts Pune, bike accessories Pune, bike parts online,
          buy used bikes Pune, sell bike Pune, second hand bikes Pune, pre owned bikes Pune,
          bike rental near me, affordable bike rental, cheap bike rental, premium bike rental,
          Royal Enfield rental Pune, KTM rental Pune, Honda Activa rental Pune, TVS Jupiter rental Pune,
          bike rental Chakan, bike rental Hinjewadi, bike rental Kharadi, bike rental Hadapsar,
          bike delivery service Pune, bike pickup and drop Pune, contactless bike rental,
          bike rental with helmet, insured bike rental, verified bike rental, safe bike rental,
          long term bike rental Pune, short term bike rental Pune, hourly bike rental Pune,
          bike rental booking online, bike rental app, best bike rental Pune, top bike rental Pune,
          bike rental for tourists, bike rental for students, bike rental for professionals,
          weekend bike rental, monthly bike subscription, bike rental offers, bike rental discounts,
          VEGATAS bike rental, VEGATAS bike service, bike rental Maharashtra, bike rental Ratnagiri,
          two wheeler on rent, scooty rental, bike rental without deposit, easy bike rental,
          VEGATAS app download, bike rental app Android, download VEGATAS app
        </p>
      </div>
    </footer>
  );
};

export default Footer;
