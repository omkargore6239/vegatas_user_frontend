// pages/RentalHome.jsx - Complete UI Redesign with Enhanced Aesthetics
import React, { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useRental } from '../../context/RentalContext';
import RentalCard from '../../components/rental/RentalCard';

const RentalHome = () => {
  // Safe destructuring with fallbacks
  const rentalContext = useRental();
  const { 
    getFilteredBikes = () => [],
    filters = {}
  } = rentalContext || {};

  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPackages, setSelectedPackages] = useState({});
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [bikes, setBikes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isInitialized, setIsInitialized] = useState(false);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  // Local filter states as fallback
  const [localFilters, setLocalFilters] = useState({
    brand: [],
    type: [],
    priceRange: { min: '', max: '' },
    location: []
  });

  const initializationRef = useRef(false);

  // Background images for sliding effect
  const backgroundImages = [
    'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=1920&q=80', // Motorcycle sunset
    'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=1920&q=80', // Bike on road
    'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=1920&q=80', // Scooter lifestyle
    'https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=1920&q=80', // Bike adventure
  ];

  // Auto-slide background images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBgIndex((prevIndex) => 
        (prevIndex + 1) % backgroundImages.length
      );
    }, 5000); // Change every 5 seconds

    return () => clearInterval(interval);
  }, []);

  // Parse search parameters
  const searchData = {
    city: searchParams.get('city') || '',
    pickupMode: searchParams.get('pickupMode') || '',
    store: searchParams.get('store') || '',
    deliveryAddress: searchParams.get('deliveryAddress') || '',
    pickupDate: searchParams.get('pickupDate') || '',
    pickupTime: searchParams.get('pickupTime') || '',
    dropoffDate: searchParams.get('dropoffDate') || '',
    dropoffTime: searchParams.get('dropoffTime') || ''
  };

  // Mock data as fallback
  const mockBikes = [
    {
      id: 1,
      name: 'Activa 6G',
      brand: 'Honda',
      company: 'Honda',
      type: 'Scooter',
      pricePerHour: 45,
      securityDeposit: 2000,
      location: 'Bangalore',
      image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=400&q=80',
      available: true
    },
    {
      id: 2,
      name: 'Jupiter',
      brand: 'TVS',
      company: 'TVS',
      type: 'Scooter',
      pricePerHour: 40,
      securityDeposit: 1800,
      location: 'Mumbai',
      image: 'https://images.unsplash.com/photo-1558981285-6f0c94958bb6?w=400&q=80',
      available: true
    },
    {
      id: 3,
      name: 'Pulsar 150',
      brand: 'Bajaj',
      company: 'Bajaj',
      type: 'Motorcycle',
      pricePerHour: 60,
      securityDeposit: 3000,
      location: 'Delhi',
      image: 'https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=400&q=80',
      available: true
    }
  ];

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Load bikes with error handling
  useEffect(() => {
    if (initializationRef.current || isInitialized) return;

    const loadBikes = async () => {
      try {
        console.log('RENTAL_HOME - Initializing bike data (one time only)');
        setLoading(true);
        setError('');
        initializationRef.current = true;
        
        if (typeof getFilteredBikes === 'function') {
          try {
            const contextBikes = getFilteredBikes();
            if (Array.isArray(contextBikes) && contextBikes.length > 0) {
              console.log('✅ RENTAL_HOME - Using context bikes:', contextBikes.length);
              setBikes(contextBikes);
              setLoading(false);
              setIsInitialized(true);
              return;
            }
          } catch (contextError) {
            console.warn('⚠️ RENTAL_HOME - Context bikes failed:', contextError.message);
          }
        }

        console.log('RENTAL_HOME - Using mock bike data (context unavailable)');
        setTimeout(() => {
          setBikes(mockBikes);
          setLoading(false);
          setIsInitialized(true);
        }, 500);

      } catch (err) {
        console.error('❌ RENTAL_HOME - Error loading bikes:', err);
        setError('Failed to load bikes. Showing sample bikes.');
        setBikes(mockBikes);
        setLoading(false);
        setIsInitialized(true);
      }
    };

    loadBikes();
  }, []);

  // Safe filtering
  const getFilteredBikesSafe = () => {
    try {
      return bikes;
    } catch (err) {
      console.error('❌ RENTAL_HOME - Error filtering bikes:', err);
      return bikes;
    }
  };

  const filteredBikes = getFilteredBikesSafe().filter(bike => {
    if (!bike) return false;
    
    const name = bike.name || '';
    const brand = bike.brand || bike.company || '';
    
    const matchesSearch = name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         brand.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesBrand = localFilters.brand.length === 0 || localFilters.brand.includes(brand);
    const matchesType = localFilters.type.length === 0 || localFilters.type.includes(bike.type);
    
    const price = bike.pricePerHour || 0;
    const minPrice = localFilters.priceRange.min ? parseInt(localFilters.priceRange.min) : 0;
    const maxPrice = localFilters.priceRange.max ? parseInt(localFilters.priceRange.max) : Infinity;
    const matchesPrice = price >= minPrice && price <= maxPrice;

    return matchesSearch && matchesBrand && matchesType && matchesPrice;
  });

  // Package options
  const packageOptions = [
    { label: "1 Day", key: "1_day", duration: 1, price: 299, popular: false },
    { label: "7 Days", key: "7_days", duration: 7, price: 1899, popular: true },
    { label: "15 Days", key: "15_days", duration: 15, price: 3599, popular: false },
    { label: "30 Days", key: "30_days", duration: 30, price: 6999, popular: false }
  ];

  // Handle package selection
  const handlePackageSelect = (bikeId, packageOption) => {
    setSelectedPackages(prev => {
      if (prev[bikeId]?.key === packageOption.key) {
        const newSelection = {...prev};
        delete newSelection[bikeId];
        return newSelection;
      } else {
        return { ...prev, [bikeId]: packageOption };
      }
    });
  };

  // Enhanced Right Sidebar Search & Filters Component
  const RightSidebarFilters = () => {
    return (
      <div className="space-y-6">
        {/* City, Date, Time Selection Card */}
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-rose-100 overflow-hidden">
          <div className="bg-gradient-to-r from-rose-500 via-red-400 to-orange-400 px-6 py-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Booking Details
            </h3>
          </div>
          
          <div className="p-6 space-y-5">
            {/* City Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                City
              </label>
              <input
                type="text"
                placeholder="Enter city..."
                defaultValue={searchData.city}
                className="w-full px-4 py-3 rounded-xl border-2 border-rose-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all"
              />
            </div>

            {/* Pickup Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Pickup Date
              </label>
              <input
                type="date"
                defaultValue={searchData.pickupDate}
                className="w-full px-4 py-3 rounded-xl border-2 border-orange-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
              />
            </div>

            {/* Pickup Time */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Pickup Time
              </label>
              <input
                type="time"
                defaultValue={searchData.pickupTime}
                className="w-full px-4 py-3 rounded-xl border-2 border-amber-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
              />
            </div>

            {/* Dropoff Date */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                Dropoff Date
              </label>
              <input
                type="date"
                defaultValue={searchData.dropoffDate}
                className="w-full px-4 py-3 rounded-xl border-2 border-red-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-all"
              />
            </div>

            {/* Dropoff Time */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center gap-2">
                <svg className="w-4 h-4 text-pink-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Dropoff Time
              </label>
              <input
                type="time"
                defaultValue={searchData.dropoffTime}
                className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 text-gray-900 focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
              />
            </div>

            {/* Search Button */}
            <button className="w-full py-3 bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 text-white font-bold rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              Update Search
            </button>
          </div>
        </div>

        {/* Filters Card */}
        <div className="bg-white/95 backdrop-blur-lg rounded-2xl shadow-2xl border border-rose-100 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 px-6 py-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters
            </h3>
          </div>
          
          <div className="p-6 space-y-5">
            {/* Search Bar */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Quick Search</label>
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search bikes..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-11 rounded-xl border-2 border-purple-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                />
                <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <svg className="h-5 w-5 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Brand Filter */}
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-1 h-5 bg-gradient-to-b from-rose-500 to-pink-500 rounded-full"></div>
                Brand
              </h4>
              <div className="space-y-2.5">
                {['Honda', 'TVS', 'Bajaj', 'Yamaha'].map((brand) => (
                  <label key={brand} className="flex items-center group cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded-lg border-2 border-rose-300 text-rose-500 focus:ring-2 focus:ring-rose-400 transition-all cursor-pointer"
                      checked={localFilters.brand.includes(brand)}
                      onChange={(e) => {
                        setLocalFilters(prev => ({
                          ...prev,
                          brand: e.target.checked
                            ? [...prev.brand, brand]
                            : prev.brand.filter(b => b !== brand)
                        }));
                      }}
                    />
                    <span className="ml-3 text-sm text-gray-700 group-hover:text-rose-600 transition-colors font-medium">{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-1 h-5 bg-gradient-to-b from-orange-500 to-amber-500 rounded-full"></div>
                Vehicle Type
              </h4>
              <div className="space-y-2.5">
                {['Scooter', 'Motorcycle', 'Electric'].map((type) => (
                  <label key={type} className="flex items-center group cursor-pointer">
                    <input
                      type="checkbox"
                      className="w-5 h-5 rounded-lg border-2 border-orange-300 text-orange-500 focus:ring-2 focus:ring-orange-400 transition-all cursor-pointer"
                      checked={localFilters.type.includes(type)}
                      onChange={(e) => {
                        setLocalFilters(prev => ({
                          ...prev,
                          type: e.target.checked
                            ? [...prev.type, type]
                            : prev.type.filter(t => t !== type)
                        }));
                      }}
                    />
                    <span className="ml-3 text-sm text-gray-700 group-hover:text-orange-600 transition-colors font-medium">{type}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Price Range Filter */}
            <div>
              <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                <div className="w-1 h-5 bg-gradient-to-b from-pink-500 to-rose-500 rounded-full"></div>
                Price Range (per hour)
              </h4>
              <div className="flex gap-3">
                <input
                  type="number"
                  placeholder="Min"
                  className="flex-1 px-3 py-2.5 text-sm border-2 border-pink-200 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 transition-all"
                  value={localFilters.priceRange.min}
                  onChange={(e) => {
                    setLocalFilters(prev => ({
                      ...prev,
                      priceRange: { ...prev.priceRange, min: e.target.value }
                    }));
                  }}
                />
                <span className="text-gray-400 flex items-center font-bold">→</span>
                <input
                  type="number"
                  placeholder="Max"
                  className="flex-1 px-3 py-2.5 text-sm border-2 border-rose-200 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-rose-500 transition-all"
                  value={localFilters.priceRange.max}
                  onChange={(e) => {
                    setLocalFilters(prev => ({
                      ...prev,
                      priceRange: { ...prev.priceRange, max: e.target.value }
                    }));
                  }}
                />
              </div>
            </div>

            {/* Clear Filters */}
            <button
              onClick={() => {
                setLocalFilters({
                  brand: [],
                  type: [],
                  priceRange: { min: '', max: '' },
                  location: []
                });
                setSearchTerm('');
              }}
              className="w-full px-4 py-3 text-sm font-bold text-rose-600 bg-rose-50 rounded-xl hover:bg-rose-100 transition-all border-2 border-rose-200 hover:border-rose-300"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </div>
    );
  };

  // Enhanced Rental Card Component with new design
  const EnhancedRentalCard = ({ bike }) => {
    const selectedPackage = selectedPackages[bike.id];
    const finalPrice = selectedPackage ? selectedPackage.price : (bike.pricePerHour || 50) * 24;

    return (
      <article className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 border-2 border-transparent hover:border-rose-200">
        {/* Bike Image with Gradient Overlay */}
        <div className="relative overflow-hidden">
          <img 
            src={bike.image || '/api/placeholder/400/250'} 
            alt={`${bike.brand || bike.company || 'Bike'} ${bike.name || 'Model'}`} 
            className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
            onError={(e) => {
              const brand = bike.brand || bike.company || 'Bike';
              const name = bike.name || 'Model';
              e.target.src = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'%3E%3Cdefs%3E%3ClinearGradient id='grad' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23ff6b6b;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23ffa726;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='400' height='250' fill='url(%23grad)'/%3E%3Ctext x='200' y='125' text-anchor='middle' dy='0.3em' font-family='Arial' font-size='18' font-weight='bold' fill='white'%3E${brand} ${name}%3C/text%3E%3C/svg%3E`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          
          {/* Available Badge */}
          {bike.available && (
            <div className="absolute top-3 right-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg flex items-center gap-1">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              Available
            </div>
          )}
        </div>

        {/* Bike Details */}
        <div className="p-5">
          {/* Brand & Name */}
          <div className="mb-4">
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-rose-600 transition-colors">
              {bike.brand || bike.company || 'Brand'} {bike.name || 'Model'}
            </h3>
            <div className="mt-2 space-y-1.5 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <span className="font-medium">Type:</span> {bike.type || 'Bike'}
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-medium">₹{bike.pricePerHour || 50}</span>/hour
              </div>
              {bike.location && (
                <div className="flex items-center gap-2 text-gray-600">
                  <svg className="w-4 h-4 text-rose-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                  {bike.location}
                </div>
              )}
            </div>
          </div>

          {/* Package Selection */}
          <div className="mb-4">
            <h4 className="mb-3 text-sm font-bold text-gray-900 flex items-center gap-2">
              <div className="w-1 h-4 bg-gradient-to-b from-rose-500 to-orange-500 rounded-full"></div>
              {selectedPackage ? 'Package Selected ✓' : 'Choose Package'}
            </h4>
            <div className="grid grid-cols-2 gap-2.5">
              {packageOptions.map((pkg) => (
                <button
                  key={pkg.key}
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePackageSelect(bike.id, pkg);
                  }}
                  className={`relative overflow-hidden rounded-xl border-2 p-3 text-center transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                    selectedPackage?.key === pkg.key
                      ? 'border-rose-500 bg-gradient-to-br from-rose-500 via-red-500 to-orange-500 text-white shadow-lg scale-105'
                      : 'border-gray-200 bg-gradient-to-br from-gray-50 to-white hover:border-rose-300 hover:shadow-md hover:scale-102'
                  }`}
                >
                  {pkg.popular && (
                    <div className="absolute -right-2 -top-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 px-2 py-1 text-xs font-bold text-white shadow-lg rotate-12">
                      ⭐
                    </div>
                  )}
                  <div className={`text-xs font-bold mb-1 ${
                    selectedPackage?.key === pkg.key ? 'text-white' : 'text-gray-600'
                  }`}>
                    {pkg.label}
                  </div>
                  <div className={`text-sm font-bold ${
                    selectedPackage?.key === pkg.key ? 'text-white' : 'text-rose-600'
                  }`}>
                    ₹{pkg.price.toLocaleString()}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Security Deposit */}
          <div className="mb-4 p-3 bg-gradient-to-r from-red-50 to-orange-50 rounded-xl border border-red-200">
            <p className="text-xs text-red-700 font-bold text-center flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Security: ₹{bike.securityDeposit || 2000} (refundable)
            </p>
          </div>

          {/* Price & Book Button */}
          <div className="space-y-3">
            <div className="text-center p-3 bg-gradient-to-r from-rose-50 to-orange-50 rounded-xl">
              <span className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                ₹{finalPrice.toLocaleString()}
              </span>
              {selectedPackage && (
                <div className="text-xs text-gray-600 mt-1 font-medium">
                  {selectedPackage.label} Package
                </div>
              )}
            </div>
            
            <Link
              to={`/rental/bike/${bike.id}`}
              state={{ 
                bike, 
                selectedPackage, 
                finalPrice,
                packageDetails: selectedPackage,
                searchData
              }}
              className="block w-full rounded-xl px-4 py-3.5 text-sm font-bold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 text-white shadow-lg hover:shadow-xl hover:scale-105 focus:ring-rose-500 active:scale-95 text-center group"
            >
              <span className="flex items-center justify-center gap-2">
                Book Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </article>
    );
  };

  // Active filter count
  const getActiveFilterCount = () => {
    let count = 0;
    if (searchTerm) count++;
    if (localFilters.brand && localFilters.brand.length > 0) count++;
    if (localFilters.type && localFilters.type.length > 0) count++;
    if (localFilters.priceRange && (localFilters.priceRange.min || localFilters.priceRange.max)) count++;
    return count;
  };

  const activeFilterCount = getActiveFilterCount();

  // Loading state with stylish animation
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-20 w-20 border-4 border-rose-200 mx-auto"></div>
            <div className="absolute inset-0 animate-spin rounded-full h-20 w-20 border-4 border-t-rose-600 mx-auto" style={{ animationDuration: '1s' }}></div>
          </div>
          <p className="mt-6 text-lg font-bold bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
            Loading amazing bikes...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Animated Background Slider */}
      <div className="fixed inset-0 z-0">
        {backgroundImages.map((bg, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentBgIndex ? 'opacity-100' : 'opacity-0'
            }`}
            style={{
              backgroundImage: `url(${bg})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        ))}
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/95 via-rose-50/90 to-orange-50/95 backdrop-blur-sm"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10">
        {/* Error Alert */}
        {error && (
          <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border-2 border-orange-300 rounded-2xl p-4 mx-4 mt-4 shadow-lg">
            <div className="flex items-start gap-3">
              <svg className="w-6 h-6 text-orange-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p className="text-sm font-bold text-orange-900">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Header with Back Button */}
        {searchData.city && (
          <div className="bg-white/80 backdrop-blur-lg shadow-lg border-b-2 border-rose-100">
            <div className="max-w-7xl mx-auto px-4 py-5">
              <div className="flex items-center justify-between">
                <Link 
                  to="/rental/search"
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-rose-600 hover:text-rose-700 hover:bg-rose-50 transition-all font-medium border-2 border-rose-200 hover:border-rose-300"
                >
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                  <span>Back to Search</span>
                </Link>
                <div className="text-right">
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                    🏍️ Available in {searchData.city}
                  </h1>
                  {searchData.pickupDate && (
                    <p className="text-sm text-gray-600 mt-1 font-medium">
                      📅 {new Date(searchData.pickupDate).toLocaleDateString()} 
                      {searchData.pickupTime && ` • ${searchData.pickupTime}`}
                      {searchData.dropoffDate && 
                        ` → ${new Date(searchData.dropoffDate).toLocaleDateString()}`}
                      {searchData.dropoffTime && ` • ${searchData.dropoffTime}`}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-6">
            {/* Main Bikes Grid - Left Side (Larger) */}
            <div className="flex-1 min-w-0">
              {/* Header with Results Count */}
              <div className="flex justify-between items-center mb-6 bg-white/80 backdrop-blur-lg rounded-2xl p-5 shadow-lg border-2 border-rose-100">
                <div>
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">
                    Available Bikes
                  </h2>
                  <p className="text-gray-600 mt-1">
                    <span className="font-bold text-rose-600">{filteredBikes.length}</span> bikes ready to ride
                  </p>
                </div>
                
                {/* Background Slide Indicators */}
                <div className="hidden sm:flex gap-2">
                  {backgroundImages.map((_, index) => (
                    <div
                      key={index}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        index === currentBgIndex 
                          ? 'w-8 bg-gradient-to-r from-rose-500 to-orange-500' 
                          : 'w-2 bg-gray-300'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Bikes Grid or Empty State */}
              {filteredBikes.length === 0 ? (
                <div className="text-center py-16 bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg border-2 border-rose-100">
                  <div className="mx-auto mb-6 h-24 w-24 rounded-full bg-gradient-to-br from-rose-100 to-orange-100 flex items-center justify-center">
                    <svg className="h-12 w-12 text-rose-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h.01M15 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">No bikes found</h3>
                  <p className="text-gray-600">
                    Try adjusting your filters or search terms
                  </p>
                </div>
              ) : (
                <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 pb-6">
                  {filteredBikes.map((bike) => (
                    <EnhancedRentalCard key={bike.id} bike={bike} />
                  ))}
                </div>
              )}
            </div>

            {/* Right Sidebar - Filters (Desktop) */}
            <div className="hidden lg:block w-80 xl:w-96 flex-shrink-0">
              <div className="sticky top-4">
                <RightSidebarFilters />
              </div>
            </div>
          </div>
        </div>

        {/* Floating Mobile Filter Button */}
        <div className="lg:hidden fixed bottom-6 right-6 z-50">
          <button
            onClick={() => setShowMobileFilters(true)}
            className="bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 active:scale-95 group"
          >
            <div className="relative">
              <svg className="h-7 w-7 group-hover:rotate-12 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              {activeFilterCount > 0 && (
                <div className="absolute -top-2 -right-2 bg-white text-rose-600 text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-lg animate-pulse">
                  {activeFilterCount}
                </div>
              )}
            </div>
          </button>
        </div>

        {/* Mobile Filter Modal */}
        {showMobileFilters && (
          <div className="lg:hidden fixed inset-0 z-50 overflow-y-auto">
            <div className="fixed inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowMobileFilters(false)}></div>
            <div className="relative min-h-screen flex items-end sm:items-center justify-center p-4">
              <div className="relative bg-white w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl">
                <div className="sticky top-0 bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 px-6 py-4 flex items-center justify-between z-10">
                  <h3 className="text-xl font-bold text-white">Filters & Search</h3>
                  <button
                    onClick={() => setShowMobileFilters(false)}
                    className="p-2 text-white/80 hover:text-white hover:bg-white/20 rounded-full transition-all"
                  >
                    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <div className="p-6">
                  <RightSidebarFilters />
                  <div className="mt-6">
                    <button
                      onClick={() => setShowMobileFilters(false)}
                      className="w-full px-6 py-4 bg-gradient-to-r from-rose-500 via-red-500 to-orange-500 text-white rounded-xl font-bold hover:shadow-lg transition-all"
                    >
                      Show {filteredBikes.length} Bikes
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RentalHome;
