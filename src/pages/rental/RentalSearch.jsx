import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import BikeSlidingSection from './homesections/BikeSlidingSection';
import CarSlidingSection from './homesections/CarSlidingSection';

// ✅ ENHANCED RED & MAROON COLOR SCHEME
const colors = {
  primary: '#E87722',      // Logo orange (bike wheels & V, E, S letters)
  secondary: '#F59E3F',    // Lighter orange highlight
  accent: '#FBBF7A',       // Soft warm orange tint
  danger: '#FCA5A5',       // Soft danger red (kept for alerts)
  warning: '#F59E0B',      // Amber-orange (close to logo orange)
  success: '#6EE7B7',      // Light green (kept)
  dark: '#2E6CA4',         // Logo blue (bike body & GAT letters)
  light: '#F0F7FF',        // Very light blue tint background
  white: '#FFFFFF',
  border: '#BFDBFE',       // Soft blue border (matching logo blue)
  text: '#1E3A5F',         // Deep navy (dark version of logo blue)
  textLight: '#2E6CA4',    // Medium logo blue
  gradient1: '#E87722',    // Orange (logo primary)
  gradient2: '#2E6CA4',    // Blue (logo secondary)
  cardBg: '#E87722'        // Logo orange
};



// API configuration
const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8081';

// Default fallback images
const DEFAULT_IMAGES = {
  city: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjQjkxQzFDIi8+CjxyZWN0IHg9IjUwIiB5PSIxMDAiIHdpZHRoPSIzMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRUY0NDQ0IiBvcGFjaXR5PSIwLjMiLz4KPHA+dGV4dCB4PSIyMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIwIiBmaWxsPSIjRkZGRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Q2l0eTwvdGV4dD4KPC9zdmc+',
  bike1: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjN0YxRDFEIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CjxwYXRoIGQ9Ik0xMzAgMTYwTDI3MCA4MEwyODUgMTAwTTI3MCA4MEwyNDAgNjAiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHA+dGV4dCB4PSIyMDAiIHk9IjIxMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSIjRkZGRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TcG9ydCBCaWtlPC90ZXh0Pgo8L3N2Zz4='
};

// BIKE PACKAGES DATA
const BIKE_PACKAGES = [
  {
    id: 1,
    name: 'Yamaha R15',
    image: '/bike1.jpg',
    packages: {
      '7days': { price: 4080, discount: 3213, perDay: 583 },
      '15days': { price: 8400, discount: 7014, perDay: 560 },
      '30days': { price: 16200, discount: 13500, perDay: 540 }
    }
  },
  {
    id: 2,
    name: 'Electric Scooter',
    image: '/ether.jpeg',
    packages: {
      '7days': { price: 4560, discount: 3192, perDay: 651 },
      '15days': { price: 9240, discount: 6936, perDay: 616 },
      '30days': { price: 18000, discount: 13440, perDay: 600 }
    }
  },
  {
    id: 3,
    name: 'Splendor',
    image: '/splendor.jpeg',
    packages: {
      '7days': { price: 5040, discount: 3629, perDay: 720 },
      '15days': { price: 10080, discount: 7875, perDay: 672 },
      '30days': { price: 19200, discount: 15120, perDay: 640 }
    }
  },
  {
    id: 4,
    name: 'ACTIVA 6G',
    image: '/activa.jpg',
    packages: {
      '7days': { price: 5780, discount: 4057, perDay: 826 },
      '15days': { price: 11550, discount: 8820, perDay: 770 },
      '30days': { price: 21900, discount: 16980, perDay: 730 }
    }
  }
];

export default function RentalSearch() {
  const navigate = useNavigate();
  
  const [selectedCity, setSelectedCity] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');
  const [dropoffTime, setDropoffTime] = useState('');

  const [cities, setCities] = useState([]);
  const [vehicleTypes, setVehicleTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  
  const [showCityModal, setShowCityModal] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPackageDuration, setSelectedPackageDuration] = useState('7days');

  const API_ENDPOINTS = useMemo(() => ({
    getActiveCities: `${BASE_URL}/api/cities/active`,
    getVehicleTypes: `${BASE_URL}/api/vehicle-types/active`,
    getAvailableBikes: `${BASE_URL}/api/bikes/available`
  }), []);

  const makeApiCall = useCallback(async (url, options = {}) => {
    const defaultHeaders = { 'Accept': 'application/json' };
    const defaultOptions = {
      method: 'GET',
      headers: { ...defaultHeaders, ...options.headers },
      ...options
    };

    try {
      console.log('🔄 Making API call to:', url);
      const response = await fetch(url, defaultOptions);
      console.log('📥 Response status:', response.status);
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const responseData = await response.json();
      console.log('✅ API Response data:', responseData);
      
      if (responseData.success === false) {
        throw new Error(responseData.message || 'API returned error');
      }
      
      return responseData;
    } catch (error) {
      console.error('💥 API Call Error:', error);
      throw error;
    }
  }, []);

  const getImageUrl = useCallback((imagePath) => {
    if (!imagePath || imagePath.trim() === '') return null;
    const path = imagePath.trim();
    if (path.startsWith('http://') || path.startsWith('https://')) return path;
    if (path.startsWith('/uploads/') || path.startsWith('uploads/')) {
      return `${BASE_URL}${path.startsWith('/') ? path : '/' + path}`;
    }
    return `${BASE_URL}/uploads/${path}`;
  }, []);

  const ImageWithFallback = React.memo(({ src, alt, className, fallback = DEFAULT_IMAGES.city }) => {
    const [hasError, setHasError] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const imageUrl = useMemo(() => {
      return src ? getImageUrl(src) : null;
    }, [src]);

    const handleImageError = useCallback(() => {
      console.log(`⚠️ Failed to load image:`, imageUrl);
      setHasError(true);
      setIsLoading(false);
    }, [imageUrl]);

    const handleImageLoad = useCallback(() => {
      setHasError(false);
      setIsLoading(false);
    }, []);

    useEffect(() => {
      if (imageUrl) {
        setHasError(false);
        setIsLoading(true);
      }
    }, [imageUrl]);

    if (!imageUrl || hasError) {
      return <img src={fallback} alt={alt} className={className} />;
    }

    return (
      <div className="relative">
        <img 
          src={imageUrl}
          alt={alt}
          className={className}
          onLoad={handleImageLoad}
          onError={handleImageError}
          loading="lazy"
        />
      </div>
    );
  });

  ImageWithFallback.displayName = 'ImageWithFallback';

  const fetchActiveCities = useCallback(async () => {
    setLoading(true);
    setError('');
    
    try {
      console.log('🔄 Fetching active cities from:', API_ENDPOINTS.getActiveCities);
      const responseData = await makeApiCall(API_ENDPOINTS.getActiveCities);
      
      const citiesData = responseData?.data || responseData || [];
      const validCitiesData = Array.isArray(citiesData) ? citiesData : [];
      
      setCities(validCitiesData);
      console.log('✅ Cities data updated:', validCitiesData.length, 'cities');
    } catch (err) {
      setError('Failed to fetch cities: ' + err.message);
      console.error('❌ Error fetching cities:', err);
    } finally {
      setLoading(false);
    }
  }, [API_ENDPOINTS.getActiveCities, makeApiCall]);

  const fetchVehicleTypes = useCallback(async () => {
    try {
      console.log('🔄 Fetching vehicle types from:', API_ENDPOINTS.getVehicleTypes);
      const responseData = await makeApiCall(API_ENDPOINTS.getVehicleTypes);
      
      console.log('📦 Raw vehicle types response:', responseData);
      const typesData = Array.isArray(responseData) ? responseData : [];
      
      setVehicleTypes(typesData);
      console.log('✅ Vehicle types data updated:', typesData.length, 'types');
    } catch (err) {
      console.error('❌ Error fetching vehicle types:', err);
    }
  }, [API_ENDPOINTS.getVehicleTypes, makeApiCall]);

  useEffect(() => {
    console.log('🚀 Component mounted, API Base URL:', BASE_URL);
    fetchActiveCities();
    fetchVehicleTypes();
    window.scrollTo(0, 0);
  }, [fetchActiveCities, fetchVehicleTypes]);

  const getCurrentDateTime = () => {
    const now = new Date();
    const bufferTime = new Date(now.getTime() + (15 * 60000));
    
    const minutes = bufferTime.getMinutes();
    const roundedMinutes = Math.ceil(minutes / 5) * 5;
    const nextAvailableTime = new Date(bufferTime);
    
    if (roundedMinutes >= 60) {
      nextAvailableTime.setHours(nextAvailableTime.getHours() + 1);
      nextAvailableTime.setMinutes(0);
    } else {
      nextAvailableTime.setMinutes(roundedMinutes);
    }
    nextAvailableTime.setSeconds(0);
    nextAvailableTime.setMilliseconds(0);
    
    const currentDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    const minTime = `${String(nextAvailableTime.getHours()).padStart(2, '0')}:${String(nextAvailableTime.getMinutes()).padStart(2, '0')}`;
    
    return { currentDate, minTime, currentDateTime: now, nextAvailableTime };
  };

  const { currentDate, minTime, currentDateTime, nextAvailableTime } = getCurrentDateTime();

  const monthNames = ["January", "February", "March", "April", "May", "June", 
                     "July", "August", "September", "October", "November", "December"];

  const generateCalendarDays = (month = selectedMonth, year = selectedYear) => {
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDate = firstDay.getDay();
    const days = [];

    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const prevMonthLastDay = new Date(prevYear, prevMonth + 1, 0).getDate();
    
    for (let i = startDate - 1; i >= 0; i--) {
      const day = prevMonthLastDay - i;
      const prevDateStr = `${prevYear}-${String(prevMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      days.push({
        date: day,
        isCurrentMonth: false,
        fullDate: prevDateStr,
        isPast: prevDateStr < currentDate,
        isToday: false
      });
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dayDateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      days.push({
        date: day,
        isCurrentMonth: true,
        fullDate: dayDateStr,
        isToday: dayDateStr === currentDate,
        isPast: dayDateStr < currentDate
      });
    }

    const totalCells = Math.ceil(days.length / 7) * 7;
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    
    for (let day = 1; days.length < totalCells; day++) {
      const nextDateStr = `${nextYear}-${String(nextMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      days.push({
        date: day,
        isCurrentMonth: false,
        fullDate: nextDateStr,
        isPast: nextDateStr < currentDate,
        isToday: false
      });
    }

    return days;
  };

  const navigateMonth = (direction) => {
    if (direction === 'prev') {
      if (selectedMonth === 0) {
        setSelectedMonth(11);
        setSelectedYear(selectedYear - 1);
      } else {
        setSelectedMonth(selectedMonth - 1);
      }
    } else {
      if (selectedMonth === 11) {
        setSelectedMonth(0);
        setSelectedYear(selectedYear + 1);
      } else {
        setSelectedMonth(selectedMonth + 1);
      }
    }
  };

  const generateTimeSlots = (selectedDateStr = null) => {
    const slots = [];
    
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += 5) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        const displayTime = new Date(2000, 0, 1, hour, minute).toLocaleTimeString('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          hour12: true
        });
        
        let isAvailable = true;
        
        if (selectedDateStr && selectedDateStr === currentDate) {
          isAvailable = time >= minTime;
        }
        
        if (isAvailable) {
          slots.push({ value: time, display: displayTime });
        }
      }
    }
    
    return slots;
  };

  const calculateDropoffDateTime = (pickupDateStr, pickupTimeStr) => {
    if (!pickupDateStr || !pickupTimeStr) return { date: '', time: '' };
    
    const pickupDateTime = new Date(`${pickupDateStr}T${pickupTimeStr}:00`);
    const dropoffDateTime = new Date(pickupDateTime.getTime() + (24 * 60 * 60 * 1000));
    
    const dropoffDateStr = `${dropoffDateTime.getFullYear()}-${String(dropoffDateTime.getMonth() + 1).padStart(2, '0')}-${String(dropoffDateTime.getDate()).padStart(2, '0')}`;
    const dropoffTimeStr = `${String(dropoffDateTime.getHours()).padStart(2, '0')}:${String(dropoffDateTime.getMinutes()).padStart(2, '0')}`;
    
    return { date: dropoffDateStr, time: dropoffTimeStr };
  };

  const closeAllDropdowns = () => {
    setActiveDropdown('');
  };

  const handleCitySelect = (cityId) => {
    console.log('🏙️ City selected:', cityId);
    setSelectedCity(cityId);
    setShowCityModal(false);
    
    setTimeout(() => {
      document.querySelector('select[name="vehicleType"]')?.focus();
    }, 100);
  };

  const handleDateSelect = (date, type) => {
    if (date < currentDate) return;
    
    if (type === 'pickup') {
      setPickupDate(date);
      if (date === currentDate && pickupTime && pickupTime < minTime) {
        setPickupTime('');
      }
      
      if (pickupTime) {
        const { date: autoDropoffDate, time: autoDropoffTime } = calculateDropoffDateTime(date, pickupTime);
        setDropoffDate(autoDropoffDate);
        setDropoffTime(autoDropoffTime);
      }
      
      setActiveDropdown('');
      setTimeout(() => setActiveDropdown('pickupTime'), 200);
    } else {
      if (pickupDate && date < pickupDate) return;
      
      setDropoffDate(date);
      if (date === currentDate && dropoffTime && dropoffTime < minTime) {
        setDropoffTime('');
      }
      
      setActiveDropdown('');
      setTimeout(() => setActiveDropdown('dropoffTime'), 200);
    }
  };

  const handleTimeSelect = (time, type) => {
    if (type === 'pickup') {
      if (pickupDate === currentDate && time < minTime) return;
      
      setPickupTime(time);
      
      if (pickupDate) {
        const { date: autoDropoffDate, time: autoDropoffTime } = calculateDropoffDateTime(pickupDate, time);
        setDropoffDate(autoDropoffDate);
        setDropoffTime(autoDropoffTime);
      }
      
      setActiveDropdown('');
      setTimeout(() => setActiveDropdown('dropoffDate'), 200);
    } else {
      if (dropoffDate === currentDate && time < minTime) return;
      if (dropoffDate === pickupDate && pickupTime && time <= pickupTime) return;
      
      setDropoffTime(time);
      setActiveDropdown('');
    }
  };

  const handleSelectToday = (type) => {
    setSelectedMonth(currentDateTime.getMonth());
    setSelectedYear(currentDateTime.getFullYear());
    handleDateSelect(currentDate, type);
  };

  const formatDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { 
      day: '2-digit', 
      month: 'short', 
      year: 'numeric' 
    });
  };

  const formatTime = (timeStr) => {
    if (!timeStr) return '';
    const [hours, minutes] = timeStr.split(':');
    const date = new Date(2000, 0, 1, parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', { 
      hour: 'numeric', 
      minute: '2-digit', 
      hour12: true 
    });
  };

  const getBikeImage = (index) => {
    const bikeImages = [
      '/cars.jpeg',
      '/bike2.png',
      '/bike3.png',
      '/cars2.jpeg'
    ];
    return bikeImages[index % bikeImages.length];
  };

  const selectedCityData = cities.find(city => city.id === selectedCity);

  const onSubmit = async (e) => {
    e.preventDefault();
    
    console.log('═══════════════════════════════════════');
    console.log('🚀 FORM SUBMISSION');
    console.log('═══════════════════════════════════════');
    console.log('City ID:', selectedCity);
    console.log('Vehicle Type ID:', vehicleType);
    console.log('Start:', pickupDate, pickupTime);
    console.log('End:', dropoffDate, dropoffTime);
    console.log('═══════════════════════════════════════');

    if (!selectedCity) {
      setError('Please select a city');
      return;
    }

    if (!pickupDate || !pickupTime || !dropoffDate || !dropoffTime) {
      setError('Please select valid dates and times');
      return;
    }

    setIsSubmitting(true);
    setError('');

    try {
      const params = new URLSearchParams();
      
      params.set('startDate', pickupDate);
      params.set('endDate', dropoffDate);
      params.set('cityId', selectedCity.toString());
      
      if (vehicleType) {
        params.set('vehicleTypeId', vehicleType.toString());
      }
      
      params.set('page', '0');
      params.set('size', '12');
      params.set('pickupTime', pickupTime);
      params.set('dropoffTime', dropoffTime);
      
      const finalUrl = `/rental/bikes?${params.toString()}`;
      
      console.log('🔗 Navigation URL:', finalUrl);
      console.log('📋 Query Params:', Object.fromEntries(params));
      
      navigate(finalUrl);
      
    } catch (error) {
      console.error('❌ Submission failed:', error);
      setError('Unable to search bikes. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = selectedCity && pickupDate && pickupTime && dropoffDate && dropoffTime;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        closeAllDropdowns();
      }
    };

    const handleEscapeKey = (event) => {
      if (event.key === 'Escape') {
        closeAllDropdowns();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscapeKey);
    
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscapeKey);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: colors.light }}>
      {/* ✅ HERO SECTION WITH RIGHT-SIDE FORM */}
      <div className="flex-1 flex relative overflow-hidden" style={{ 
        background: `linear-gradient(90deg, ${colors.dark} 10%, ${colors.secondary} 100%, ${colors.danger} 10%)`
      }}>
        {/* Animated Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, ${colors.white} 1px, transparent 1px), radial-gradient(circle at 80% 80%, ${colors.white} 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }}></div>
        </div>

        <div className="w-full max-w-[1600px] mx-auto px-4 py-8 flex items-center relative z-10">
          <div className="grid lg:grid-cols-[1fr_480px] gap-8 items-center w-full">
            
            {/* ✅ LEFT SIDE - HERO CONTENT */}
            <div className="text-center lg:text-left">
              <div className="mb-8">
                {/* <div className="inline-flex items-center gap-3 px-5 py-3 rounded-full mb-8 backdrop-blur-md shadow-2xl" 
                     style={{ backgroundColor: 'rgba(255,255,255,0.15)', border: `2px solid ${colors.warning}` }}>
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" 
                          style={{ backgroundColor: colors.warning }}></span>
                    <span className="relative inline-flex rounded-full h-3 w-3" 
                          style={{ backgroundColor: colors.warning }}></span>
                  </span>
                  <span className="text-sm font-extrabold text-white tracking-wide">VEGATAS BIKE Premium Rentals</span>
                </div> */}
                
                <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 drop-shadow-2xl leading-tight">
                  <span className="inline-block animate-pulse" style={{ color: colors.warning }}>A DECADE</span>
                  <br />
                  <span className="inline-block">ON THE ROAD</span>
                </h1>
                
                <p className="text-xl text-white opacity-95 mb-10 font-semibold drop-shadow-lg max-w-xl mx-auto lg:mx-0">
                  Premium bike rentals across Maharashtra with instant booking and 24/7 support 🏍️
                </p>

                {/* Stats Section */}
                <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto lg:mx-0">
                  <div className="backdrop-blur-md rounded-2xl p-4 text-center shadow-xl" 
                       style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: `2px solid ${colors.warning}` }}>
                    <div className="text-3xl font-black text-white mb-1">10+</div>
                    <div className="text-sm font-bold text-white opacity-90">Years Experience</div>
                  </div>
                  <div className="backdrop-blur-md rounded-2xl p-4 text-center shadow-xl" 
                       style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: `2px solid ${colors.warning}` }}>
                    <div className="text-3xl font-black text-white mb-1">500+</div>
                    <div className="text-sm font-bold text-white opacity-90">Bikes Available</div>
                  </div>
                  <div className="backdrop-blur-md rounded-2xl p-4 text-center shadow-xl" 
                       style={{ backgroundColor: 'rgba(255,255,255,0.1)', border: `2px solid ${colors.warning}` }}>
                    <div className="text-3xl font-black text-white mb-1">24/7</div>
                    <div className="text-sm font-bold text-white opacity-90">Support</div>
                  </div>
                </div>
              </div>

            
            </div>

            {/* ✅ RIGHT SIDE - BOOKING FORM (FIXED POSITION) */}
            <div className="lg:sticky lg:top-8 h-fit">
              <div className="rounded-3xl p-8 shadow-2xl border-4 backdrop-blur-xl" 
                   style={{ 
                     backgroundColor: 'rgba(255, 255, 255, 0.98)',
                     borderColor: colors.warning,
                     boxShadow: `0 20px 60px ${colors.dark}60`
                   }}>
                
                {/* Form Header */}
                <div className="text-center mb-6">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-3" 
                       style={{ backgroundColor: `${colors.danger}15` }}>
                    <span className="text-2xl">🏍️</span>
                    <span className="text-sm font-bold" style={{ color: colors.primary }}>BOOK YOUR RIDE</span>
                  </div>
                  <h3 className="text-2xl font-black" style={{ color: colors.dark }}>
                    Start Your Journey
                  </h3>
                  <p className="text-sm font-semibold mt-2" style={{ color: colors.textLight }}>
                    Fill in the details below to find your perfect bike
                  </p>
                </div>
                
                {error && (
                  <div className="mb-6 p-4 border-2 rounded-xl animate-shake" 
                       style={{ backgroundColor: `${colors.danger}10`, borderColor: colors.danger }}>
                    <p className="text-sm font-bold" style={{ color: colors.danger }}>{error}</p>
                    <button 
                      onClick={() => {
                        setError('');
                        fetchActiveCities();
                      }}
                      className="text-sm underline mt-2 hover:opacity-80 font-bold"
                      style={{ color: colors.danger }}
                    >
                      Try again
                    </button>
                  </div>
                )}
                
                <form onSubmit={onSubmit} className="space-y-5">
                  {/* City Selection */}
                  <div>
                    <label className="block text-sm font-black mb-3 flex items-center gap-2" style={{ color: colors.text }}>
                      <span className="text-xl">📍</span>
                      <span>Select City</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setShowCityModal(true)}
                      disabled={loading}
                      className="w-full text-left p-4 border-3 rounded-xl transition-all text-sm font-bold shadow-md hover:shadow-xl transform hover:scale-102"
                      style={{
                        borderWidth: '3px',
                        borderColor: selectedCity ? colors.primary : colors.border,
                        backgroundColor: selectedCity ? `${colors.primary}08` : colors.white,
                        color: selectedCity ? colors.primary : colors.textLight,
                        opacity: loading ? 0.5 : 1,
                        cursor: loading ? 'not-allowed' : 'pointer'
                      }}
                    >
                      {loading ? '⏳ Loading cities...' : (selectedCityData?.cityName || '🏙️ Choose Your City')}
                    </button>
                  </div>

                  {/* Vehicle Type Selection */}
                  {/* Vehicle Type Selection */}
{selectedCity && (
  <div>
    <label className="block text-sm font-black mb-3 flex items-center gap-2" style={{ color: colors.text }}>
      <span className="text-xl">🏍️</span>
      <span>Vehicle Type</span>
      <span className="text-xs font-normal ml-auto" style={{ color: colors.textLight }}>(Optional)</span>
    </label>

    {vehicleTypes.length === 0 ? (
      <div
        className="w-full p-4 border-3 rounded-xl text-sm font-bold text-center animate-pulse"
        style={{
          borderWidth: '3px',
          borderColor: colors.border,
          backgroundColor: colors.light,
          color: colors.textLight
        }}
      >
        ⏳ Loading vehicle types...
      </div>
    ) : (
      <div className="flex flex-wrap gap-2">
        {/* "All" option */}
        
        {/* Dynamic vehicle type options */}
        {vehicleTypes.map((type) => (
          <label
            key={type.id}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border-3 cursor-pointer transition-all font-bold text-sm"
            style={{
              borderWidth: '3px',
              borderColor: vehicleType === String(type.id) ? colors.primary : colors.border,
              backgroundColor: vehicleType === String(type.id) ? `${colors.primary}12` : colors.white,
              color: vehicleType === String(type.id) ? colors.primary : colors.textLight,
            }}
          >
            <input
              type="radio"
              name="vehicleType"
              value={type.id}
              checked={vehicleType === String(type.id)}
              onChange={(e) => {
                console.log('🏍️ Vehicle Type Selected:', e.target.value);
                setVehicleType(e.target.value);
                setError('');
              }}
              className="hidden"
            />
            {type.name}
          </label>
        ))}
      </div>
    )}
  </div>
)}


                  {/* Start Date & Time */}
                  <div>
                    <label className="block text-sm font-black mb-3 flex items-center gap-2" style={{ color: colors.text }}>
                      <span className="w-4 h-4 rounded-full animate-pulse" style={{ backgroundColor: colors.success }}></span>
                      <span>Pickup Date & Time</span>
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {/* Start Date Picker */}
                      <div className="dropdown-container relative">
                        <button
                          type="button"
                          onClick={() => setActiveDropdown(activeDropdown === 'pickupDate' ? '' : 'pickupDate')}
                          className="w-full p-4 border-3 rounded-xl transition-all text-sm font-bold shadow-md hover:shadow-xl transform hover:scale-102"
                          style={{
                            borderWidth: '3px',
                            borderColor: pickupDate ? colors.primary : colors.border,
                            backgroundColor: pickupDate ? `${colors.primary}08` : colors.white,
                            color: pickupDate ? colors.primary : colors.textLight,
                            boxShadow: activeDropdown === 'pickupDate' ? `0 0 0 4px ${colors.primary}20` : 'none'
                          }}
                        >
                          {pickupDate ? formatDate(pickupDate) : '📆 Date'}
                        </button>

                        {activeDropdown === 'pickupDate' && (
                          <div 
                            className="absolute left-0 z-50 bottom-full mb-2 border-3 rounded-xl shadow-2xl w-[340px]" 
                            style={{ 
                              borderWidth: '3px',
                              backgroundColor: colors.white, 
                              borderColor: colors.primary
                            }}
                          >
                            <div className="p-4">
                              <div className="flex items-center justify-between mb-4">
                                <button
                                  type="button"
                                  onClick={() => navigateMonth('prev')}
                                  className="p-2 rounded-full transition-colors"
                                  style={{ backgroundColor: `${colors.primary}10` }}
                                >
                                  <svg className="w-5 h-5" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                                  </svg>
                                </button>
                                
                                <div className="flex items-center gap-2">
                                  <select
                                    value={selectedMonth}
                                    onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                                    className="text-sm font-black bg-transparent border-none focus:outline-none cursor-pointer px-2"
                                    style={{ color: colors.primary }}
                                  >
                                    {monthNames.map((month, index) => (
                                      <option key={index} value={index}>{month}</option>
                                    ))}
                                  </select>
                                  <select
                                    value={selectedYear}
                                    onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                                    className="text-sm font-black bg-transparent border-none focus:outline-none cursor-pointer px-2"
                                    style={{ color: colors.primary }}
                                  >
                                    {Array.from({length: 3}, (_, i) => currentDateTime.getFullYear() + i).map(year => (
                                      <option key={year} value={year}>{year}</option>
                                    ))}
                                  </select>
                                </div>
                                
                                <button
                                  type="button"
                                  onClick={() => navigateMonth('next')}
                                  className="p-2 rounded-full transition-colors"
                                  style={{ backgroundColor: `${colors.primary}10` }}
                                >
                                  <svg className="w-5 h-5" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                  </svg>
                                </button>
                                
                                <button
                                  type="button"
                                  onClick={() => setActiveDropdown('')}
                                  className="text-2xl rounded-full p-2 leading-none font-black"
                                  style={{ backgroundColor: `${colors.danger}10`, color: colors.danger }}
                                >
                                  ×
                                </button>
                              </div>

                              <div className="grid grid-cols-7 gap-1 mb-4">
                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                                  <div 
                                    key={day} 
                                    className="text-center text-xs font-black py-2" 
                                    style={{ color: colors.textLight }}
                                  >
                                    {day}
                                  </div>
                                ))}
                                {generateCalendarDays(selectedMonth, selectedYear).map((day, index) => {
                                  const isClickable = day.isCurrentMonth && !day.isPast;
                                  const isSelected = pickupDate === day.fullDate;
                                  const isToday = day.isToday && day.isCurrentMonth;
                                  
                                  return (
                                    <button
                                      key={index}
                                      type="button"
                                      onClick={isClickable ? () => handleDateSelect(day.fullDate, 'pickup') : undefined}
                                      disabled={!isClickable}
                                      className="text-sm rounded-xl transition-all flex items-center justify-center font-bold"
                                      style={{
                                        backgroundColor: isSelected ? colors.primary : isToday ? colors.warning : 'transparent',
                                        color: isSelected || isToday ? colors.white : isClickable ? colors.dark : colors.textLight,
                                        cursor: isClickable ? 'pointer' : 'not-allowed',
                                        minHeight: '40px',
                                        minWidth: '40px',
                                        border: isToday && !isSelected ? `3px solid ${colors.warning}` : 'none'
                                      }}
                                    >
                                      {day.date}
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="flex justify-center pt-3 border-t-2" style={{ borderColor: colors.border }}>
                                <button
                                  type="button"
                                  onClick={() => handleSelectToday('pickup')}
                                  className="font-black text-sm px-6 py-3 rounded-xl transition-all"
                                  style={{ 
                                    color: colors.white,
                                    backgroundColor: colors.primary,
                                  }}
                                >
                                  📅 Today
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Start Time Picker */}
                      <div className="dropdown-container relative">
                        <button
                          type="button"
                          onClick={() => setActiveDropdown(activeDropdown === 'pickupTime' ? '' : 'pickupTime')}
                          className="w-full p-4 border-3 rounded-xl transition-all text-sm font-bold shadow-md hover:shadow-xl transform hover:scale-102"
                          style={{
                            borderWidth: '3px',
                            borderColor: pickupTime ? colors.primary : colors.border,
                            backgroundColor: pickupTime ? `${colors.primary}08` : colors.white,
                            color: pickupTime ? colors.primary : colors.textLight,
                            boxShadow: activeDropdown === 'pickupTime' ? `0 0 0 4px ${colors.primary}20` : 'none'
                          }}
                        >
                          {pickupTime ? formatTime(pickupTime) : '🕐 Time'}
                        </button>

                        {activeDropdown === 'pickupTime' && (
                          <div 
                            className="absolute left-0 right-0 z-50 bottom-full mb-2 border-3 rounded-xl shadow-2xl max-h-56 overflow-y-auto"
                            style={{ 
                              borderWidth: '3px',
                              backgroundColor: colors.white, 
                              borderColor: colors.primary,
                              maxWidth: '280px'
                            }}
                          >
                            <div className="p-2">
                              {generateTimeSlots(pickupDate).map(slot => {
                                const isDisabled = pickupDate === currentDate && slot.value < minTime;
                                const isSelected = pickupTime === slot.value;
                                return (
                                  <button
                                    key={slot.value}
                                    type="button"
                                    onClick={!isDisabled ? () => handleTimeSelect(slot.value, 'pickup') : undefined}
                                    disabled={isDisabled}
                                    className="w-full text-left px-4 py-2.5 text-sm transition-all rounded-xl font-bold"
                                    style={{
                                      backgroundColor: isSelected ? colors.primary : 'transparent',
                                      color: isDisabled ? colors.textLight : isSelected ? colors.white : colors.dark,
                                      cursor: isDisabled ? 'not-allowed' : 'pointer',
                                    }}
                                  >
                                    {slot.display}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* End Date & Time */}
                  <div>
                    <label className="block text-sm font-black mb-3 flex items-center gap-2" style={{ color: colors.text }}>
                      <span className="w-4 h-4 rounded-full animate-pulse" style={{ backgroundColor: colors.danger }}></span>
                      <span>Dropoff Date & Time</span>
                      {dropoffDate && dropoffTime && (
                        <span className="text-xs font-normal ml-auto" style={{ color: colors.textLight }}>(Auto-calculated)</span>
                      )}
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {/* End Date Picker */}
                      <div className="dropdown-container relative">
                        <button
                          type="button"
                          onClick={() => setActiveDropdown(activeDropdown === 'dropoffDate' ? '' : 'dropoffDate')}
                          className="w-full p-4 border-3 rounded-xl transition-all text-sm font-bold shadow-md hover:shadow-xl transform hover:scale-102"
                          style={{
                            borderWidth: '3px',
                            borderColor: dropoffDate ? colors.primary : colors.border,
                            backgroundColor: dropoffDate ? `${colors.primary}08` : colors.white,
                            color: dropoffDate ? colors.primary : colors.textLight,
                            boxShadow: activeDropdown === 'dropoffDate' ? `0 0 0 4px ${colors.primary}20` : 'none'
                          }}
                        >
                          {dropoffDate ? formatDate(dropoffDate) : '📆 Date'}
                        </button>

                        {activeDropdown === 'dropoffDate' && (
                          <div 
                            className="absolute left-0 z-50 bottom-full mb-2 border-3 rounded-xl shadow-2xl w-[340px]"
                            style={{ 
                              borderWidth: '3px',
                              backgroundColor: colors.white, 
                              borderColor: colors.primary
                            }}
                          >
                            <div className="p-4">
                              <div className="flex items-center justify-between mb-4">
                                <button
                                  type="button"
                                  onClick={() => navigateMonth('prev')}
                                  className="p-2 rounded-full transition-colors"
                                  style={{ backgroundColor: `${colors.primary}10` }}
                                >
                                  <svg className="w-5 h-5" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M15 19l-7-7 7-7" />
                                  </svg>
                                </button>
                                
                                <div className="flex items-center gap-2">
                                  <select
                                    value={selectedMonth}
                                    onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                                    className="text-sm font-black bg-transparent border-none focus:outline-none cursor-pointer px-2"
                                    style={{ color: colors.primary }}
                                  >
                                    {monthNames.map((month, index) => (
                                      <option key={index} value={index}>{month}</option>
                                    ))}
                                  </select>
                                  <select
                                    value={selectedYear}
                                    onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                                    className="text-sm font-black bg-transparent border-none focus:outline-none cursor-pointer px-2"
                                    style={{ color: colors.primary }}
                                  >
                                    {Array.from({length: 3}, (_, i) => currentDateTime.getFullYear() + i).map(year => (
                                      <option key={year} value={year}>{year}</option>
                                    ))}
                                  </select>
                                </div>
                                
                                <button
                                  type="button"
                                  onClick={() => navigateMonth('next')}
                                  className="p-2 rounded-full transition-colors"
                                  style={{ backgroundColor: `${colors.primary}10` }}
                                >
                                  <svg className="w-5 h-5" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                  </svg>
                                </button>
                                
                                <button
                                  type="button"
                                  onClick={() => setActiveDropdown('')}
                                  className="text-2xl rounded-full p-2 leading-none font-black"
                                  style={{ backgroundColor: `${colors.danger}10`, color: colors.danger }}
                                >
                                  ×
                                </button>
                              </div>

                              <div className="grid grid-cols-7 gap-1 mb-4">
                                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                                  <div 
                                    key={day} 
                                    className="text-center text-xs font-black py-2" 
                                    style={{ color: colors.textLight }}
                                  >
                                    {day}
                                  </div>
                                ))}
                                {generateCalendarDays(selectedMonth, selectedYear).map((day, index) => {
                                  const isClickable = day.isCurrentMonth && !day.isPast && (!pickupDate || day.fullDate >= pickupDate);
                                  const isSelected = dropoffDate === day.fullDate;
                                  const isToday = day.isToday && day.isCurrentMonth && isClickable;
                                  
                                  return (
                                    <button
                                      key={index}
                                      type="button"
                                      onClick={isClickable ? () => handleDateSelect(day.fullDate, 'dropoff') : undefined}
                                      disabled={!isClickable}
                                      className="text-sm rounded-xl transition-all flex items-center justify-center font-bold"
                                      style={{
                                        backgroundColor: isSelected ? colors.primary : isToday ? colors.warning : 'transparent',
                                        color: isSelected || isToday ? colors.white : isClickable ? colors.dark : colors.textLight,
                                        cursor: isClickable ? 'pointer' : 'not-allowed',
                                        minHeight: '40px',
                                        minWidth: '40px',
                                        border: isToday && !isSelected ? `3px solid ${colors.warning}` : 'none'
                                      }}
                                    >
                                      {day.date}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* End Time Picker */}
                      <div className="dropdown-container relative">
                        <button
                          type="button"
                          onClick={() => setActiveDropdown(activeDropdown === 'dropoffTime' ? '' : 'dropoffTime')}
                          className="w-full p-4 border-3 rounded-xl transition-all text-sm font-bold shadow-md hover:shadow-xl transform hover:scale-102"
                          style={{
                            borderWidth: '3px',
                            borderColor: dropoffTime ? colors.primary : colors.border,
                            backgroundColor: dropoffTime ? `${colors.primary}08` : colors.white,
                            color: dropoffTime ? colors.primary : colors.textLight,
                            boxShadow: activeDropdown === 'dropoffTime' ? `0 0 0 4px ${colors.primary}20` : 'none'
                          }}
                        >
                          {dropoffTime ? formatTime(dropoffTime) : '🕐 Time'}
                        </button>

                        {activeDropdown === 'dropoffTime' && (
                          <div 
                            className="absolute left-0 right-0 z-50 bottom-full mb-2 border-3 rounded-xl shadow-2xl max-h-56 overflow-y-auto"
                            style={{ 
                              borderWidth: '3px',
                              backgroundColor: colors.white, 
                              borderColor: colors.primary,
                              maxWidth: '280px'
                            }}
                          >
                            <div className="p-2">
                              {generateTimeSlots(dropoffDate).map(slot => {
                                const isDisabled = (dropoffDate === currentDate && slot.value < minTime) ||
                                                 (dropoffDate === pickupDate && pickupTime && slot.value <= pickupTime);
                                const isSelected = dropoffTime === slot.value;
                                return (
                                  <button
                                    key={slot.value}
                                    type="button"
                                    onClick={!isDisabled ? () => handleTimeSelect(slot.value, 'dropoff') : undefined}
                                    disabled={isDisabled}
                                    className="w-full text-left px-4 py-2.5 text-sm transition-all rounded-xl font-bold"
                                    style={{
                                      backgroundColor: isSelected ? colors.primary : 'transparent',
                                      color: isDisabled ? colors.textLight : isSelected ? colors.white : colors.dark,
                                      cursor: isDisabled ? 'not-allowed' : 'pointer',
                                    }}
                                  >
                                    {slot.display}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={!isFormValid || isSubmitting}
                    className="w-full font-black py-5 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-2xl text-base transform hover:scale-105 active:scale-95"
                    style={{
  backgroundColor: colors.primary,
  color: colors.white,
  boxShadow: `0 8px 25px ${colors.primary}50`
}}

                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>🔍 Searching Bikes...</span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <span>🔍 SEARCH AVAILABLE BIKES</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      </div>
                    )}
                  </button>
                </form>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* ✅ SAVE BIG SECTION */}
      <div className="w-full py-20 px-4" style={{ backgroundColor: colors.white }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-4" 
                 style={{ backgroundColor: `${colors.danger}15` }}>
              <span className="text-3xl">💰</span>
              <span className="text-sm font-bold" style={{ color: colors.primary }}>EXCLUSIVE DEALS</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-black mb-3" 
                style={{ 
                  background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.danger} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
              SAVE BIG!!
            </h2>
            <p className="text-xl font-bold" style={{ color: colors.text }}>
              Rent for 7+, 15+ and 30+ days
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {BIKE_PACKAGES.map((bike) => {
              const packageInfo = bike.packages[selectedPackageDuration];
              const durationDays = selectedPackageDuration === '7days' ? '7+ Days' : 
                                  selectedPackageDuration === '15days' ? '15+ Days' : '30+ Days';
              
              return (
                <div
                  key={bike.id}
                  className="border-4 rounded-2xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105"
                  style={{ 
                    borderColor: colors.primary,
                    backgroundColor: colors.white
                  }}
                >
                  <div className="relative h-48">
                    <img
                      src={bike.image}
                      alt={bike.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div className="absolute top-3 right-3 px-3 py-1.5 rounded-full font-black text-xs" 
                         style={{ backgroundColor: colors.warning, color: colors.white }}>
                      {selectedPackageDuration === '7days' ? '10%' : 
                       selectedPackageDuration === '15days' ? '20%' : '30%'} OFF
                    </div>
                  </div>

                  <div className="p-5 text-center">
                    <h3 className="font-black text-lg mb-4" style={{ color: colors.primary }}>
                      🏍️ {bike.name}
                    </h3>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-sm line-through font-bold" style={{ color: colors.textLight }}>
                          ₹{bike.packages['7days'].price + 500}
                        </span>
                      </div>
                      <div className="text-3xl font-black" style={{ color: colors.primary }}>
                        ₹{packageInfo.price}
                      </div>
                      <div className="text-sm font-bold" style={{ color: colors.textLight }}>
                        {durationDays}
                      </div>
                    </div>

                    <div className="text-sm mb-5 space-y-2 p-3 rounded-xl" style={{ backgroundColor: colors.light }}>
                      <div className="flex justify-between">
                        <span className="font-bold">Discount:</span>
                        <span className="font-black" style={{ color: colors.success }}>
                          ₹{packageInfo.discount}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-bold">Per Day:</span>
                        <span className="font-black" style={{ color: colors.primary }}>
                          ₹{packageInfo.perDay}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-center">
            <div className="inline-flex rounded-2xl border-4 overflow-hidden shadow-xl" 
                 style={{ borderColor: colors.primary }}>
              {[
                { key: '7days', label: '7+ Days' },
                { key: '15days', label: '15+ Days' },
                { key: '30days', label: '30+ Days' }
              ].map((duration) => (
                <button
                  key={duration.key}
                  onClick={() => setSelectedPackageDuration(duration.key)}
                  className="px-8 py-4 font-black text-base transition-all"
                  style={{
                    background: selectedPackageDuration === duration.key 
                      ? `linear-gradient(135deg, ${colors.primary} 0%, ${colors.danger} 100%)`
                      : colors.white,
                    color: selectedPackageDuration === duration.key 
                      ? colors.white 
                      : colors.primary,
                    borderRight: duration.key !== '30days' ? `4px solid ${colors.border}` : 'none'
                  }}
                >
                  {duration.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <BikeSlidingSection />
              <CarSlidingSection/>
      {/* ✅ CITY MODAL */}
      {showCityModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl border-4" 
               style={{ backgroundColor: colors.white, borderColor: colors.primary }}>
            <div className="sticky top-0 border-b-4 px-8 py-6 rounded-t-3xl" 
                 style={{ backgroundColor: colors.white, borderColor: colors.primary }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-3xl font-black" style={{ color: colors.primary }}>
                    🏙️ Select Your City
                  </h3>
                  <p className="text-base mt-2 font-bold" style={{ color: colors.text }}>
                    Choose from our premium locations
                  </p>
                </div>
                <button
                  onClick={() => setShowCityModal(false)}
                  className="ml-4 w-12 h-12 rounded-full flex items-center justify-center transition-all font-black text-2xl"
                  style={{ backgroundColor: colors.light, color: colors.primary }}
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-8">
              {loading ? (
                <div className="flex items-center justify-center py-16">
                  <div className="w-10 h-10 border-4 border-t-transparent rounded-full animate-spin" 
                       style={{ borderColor: colors.primary }}></div>
                  <span className="ml-4 font-bold text-lg" style={{ color: colors.text }}>Loading cities...</span>
                </div>
              ) : error ? (
                <div className="text-center py-16">
                  <p className="mb-6 font-bold text-lg" style={{ color: colors.danger }}>{error}</p>
                  <button 
                    onClick={() => {
                      setError('');
                      fetchActiveCities();
                    }}
                    className="px-6 py-3 rounded-xl hover:opacity-90 transition-all font-black"
                    style={{ backgroundColor: colors.primary, color: colors.white }}
                  >
                    Try Again
                  </button>
                </div>
              ) : cities.length === 0 ? (
                <div className="text-center py-16">
                  <p className="font-bold text-lg" style={{ color: colors.textLight }}>No active cities available at the moment.</p>
                  <button 
                    onClick={fetchActiveCities}
                    className="px-6 py-3 mt-6 rounded-xl hover:opacity-90 transition-all font-black"
                    style={{ backgroundColor: colors.primary, color: colors.white }}
                  >
                    Refresh
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {cities.map((city) => {
                    return (
                      <button
                        key={city.id}
                        onClick={() => handleCitySelect(city.id)}
                        className={`group relative overflow-hidden rounded-2xl transition-all hover:scale-105 hover:shadow-2xl border-4 ${
                          selectedCity === city.id ? 'ring-4' : ''
                        }`}
                        style={{ 
                          ringColor: selectedCity === city.id ? colors.primary : 'transparent',
                          borderColor: selectedCity === city.id ? colors.primary : colors.border
                        }}
                      >
                        <div className="aspect-[4/3] relative">
                          <ImageWithFallback 
                            src={city.cityImage}
                            alt={city.cityName}
                            className="w-full h-full object-cover"
                            fallback={DEFAULT_IMAGES.city}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                        </div>
                        <div className="absolute bottom-4 left-4 text-white">
                          <div className="text-xl font-black drop-shadow-2xl">{city.cityName}</div>
                        </div>
                        {selectedCity === city.id && (
                          <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center" 
                               style={{ backgroundColor: colors.success }}>
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
