import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import BikeSlidingSection from './homesections/BikeSlidingSection';

// ✅ NEW RED & MAROON COLOR SCHEME
const colors = {
  primary: '#B91C1C',
  secondary: '#991B1B',
  accent: '#7F1D1D',
  danger: '#DC2626',
  warning: '#EF4444',
  success: '#F87171',
  dark: '#450A0A',
  light: '#FEF2F2',
  white: '#FFFFFF',
  border: '#FCA5A5',
  text: '#450A0A',
  textLight: '#991B1B',
  gradient1: '#7F1D1D',
  gradient2: '#B91C1C',
  cardBg: '#FFF5F5'
};

// API configuration
const BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8081';

// Default fallback images
const DEFAULT_IMAGES = {
  city: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjMwMCIgdmlld0JveD0iMCAwIDQwMCAzMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMzAwIiBmaWxsPSIjQjkxQzFDIi8+CjxyZWN0IHg9IjUwIiB5PSIxMDAiIHdpZHRoPSIzMDAiIGhlaWdodD0iMTAwIiBmaWxsPSIjRUY0NDQ0IiBvcGFjaXR5PSIwLjMiLz4KPHA+dGV4dCB4PSIyMDAiIHk9IjE1MCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjIwIiBmaWxsPSIjRkZGRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBkeT0iLjNlbSI+Q2l0eTwvdGV4dD4KPC9zdmc+',
  bike1: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjN0YxRDFEIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGRiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGRiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CjxwYXRoIGQ9Ik0xMzAgMTYwTDI3MCA4MEwyODUgMTAwTTI3MCA4MEwyNDAgNjAiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHA+dGV4dCB4PSIyMDAiIHk9IjIxMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSIjRkZGRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5TcG9ydCBCaWtlPC90ZXh0Pgo8L3N2Zz4=',
  bike2: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjRUY0NDQ0Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0Ci8+CjxwYXRoIGQ9Ik0xMzAgMTYwTDI3MCA4MEwyODUgMTAwTTI3MCA4MEwyNDAgNjAiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHA+dGV4dCB4PSIyMDAiIHk9IjIxMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSIjRkZGRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Dcml1aXNlcjwvdGV4dD4KPC9zdmc+',
  bike3: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjOTkxQjFCIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0Ci8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0Ci8+CjxwYXRoIGQ9Ik0xMzAgMTYwTDI3MCA4MEwyODUgMTAwTTI3MCA4MEwyNDAgNjAiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHA+dGV4dCB4PSIyMDAiIHk9IjIxMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSIjRkZGRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5Ub3VyaW5nPC90ZXh0Pgo8L3N2Zz4=',
  bike4: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAwIiBoZWlnaHQ9IjI0MCIgdmlld0JveD0iMCAwIDQwMCAyNDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSI0MDAiIGhlaWdodD0iMjQwIiBmaWxsPSIjREMyNjI2Ii8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0Ii8+CjxjaXJjbGUgY3g9IjMwMCIgY3k9IjE2MCIgcj0iMzAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0Ci8+CjxwYXRoIGQ9Ik0xMzAgMTYwTDI3MCA4MEwyODUgMTAwTTI3MCA4MEwyNDAgNjAiIHN0cm9rZT0iI0ZGRkZGZiIgc3Ryb2tlLXdpZHRoPSI0IiBzdHJva2UtbGluZWNhcD0icm91bmQiLz4KPHA+dGV4dCB4PSIyMDAiIHk9IjIxMCIgZm9udC1mYW1pbHk9IkFyaWFsLCBzYW5zLXNlcmlmIiBmb250LXNpemU9IjE2IiBmaWxsPSIjRkZGRkZGIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5BZHZlbnR1cmU8L3RleHQ+Cjwvc3ZnPg=='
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
  
  // ✅ REMOVED: selectedStore, stores, fetchStoresByCity
  // ✅ REMOVED: pickupMode, deliveryAddress (since backend doesn't use these)
  const [selectedCity, setSelectedCity] = useState('');
  const [vehicleType, setVehicleType] = useState(''); // ✅ NEW: for vehicleTypeId filter
  const [pickupDate, setPickupDate] = useState('');
  const [pickupTime, setPickupTime] = useState('');
  const [dropoffDate, setDropoffDate] = useState('');
  const [dropoffTime, setDropoffTime] = useState('');

  const [cities, setCities] = useState([]);
  const [vehicleTypes, setVehicleTypes] = useState([]); // ✅ NEW: vehicle types list
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth());
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  
  const [showCityModal, setShowCityModal] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPackageDuration, setSelectedPackageDuration] = useState('7days');

  // ✅ API Configuration
  const API_ENDPOINTS = useMemo(() => ({
    getActiveCities: `${BASE_URL}/api/cities/active`,
    getVehicleTypes: `${BASE_URL}/api/vehicle-types/active`, // ✅ NEW endpoint
    getAvailableBikes: `${BASE_URL}/api/bikes/available`
  }), []);

  const makeApiCall = useCallback(async (url, options = {}) => {
    const defaultHeaders = {
      'Accept': 'application/json'
    };

    const defaultOptions = {
      method: 'GET',
      headers: {
        ...defaultHeaders,
        ...options.headers
      },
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
    
    if (path.startsWith('http://') || path.startsWith('https://')) {
      return path;
    }
    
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
    }, [src, getImageUrl]);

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

  // ✅ Fetch active cities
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

  // ✅ Fetch vehicle types
const fetchVehicleTypes = useCallback(async () => {
  try {
    console.log('🔄 Fetching vehicle types from:', API_ENDPOINTS.getVehicleTypes);
    const responseData = await makeApiCall(API_ENDPOINTS.getVehicleTypes);
    
    console.log('📦 Raw vehicle types response:', responseData);
    
    // Backend returns List<VehicleTypeDto> directly in response body
    const typesData = Array.isArray(responseData) ? responseData : [];
    
    setVehicleTypes(typesData);
    console.log('✅ Vehicle types data updated:', typesData.length, 'types');
    console.log('✅ First vehicle type:', typesData[0]);
    
  } catch (err) {
    console.error('❌ Error fetching vehicle types:', err);
    // Don't show error to user, just log it
  }
}, [API_ENDPOINTS.getVehicleTypes, makeApiCall]);


  // ✅ Mount effect
  useEffect(() => {
    console.log('🚀 Component mounted, API Base URL:', BASE_URL);
    
    fetchActiveCities();
    fetchVehicleTypes(); // ✅ NEW
    window.scrollTo(0, 0);
  }, [fetchActiveCities, fetchVehicleTypes]);

  // ALL YOUR EXISTING HELPER FUNCTIONS (UNCHANGED)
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

  // ✅ UPDATED onSubmit - Now passes cityId properly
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
    
    // ✅ Backend required params
    params.set('startDate', pickupDate);
    params.set('endDate', dropoffDate);
    params.set('cityId', selectedCity.toString()); // ✅ ALWAYS send cityId
    
    // ✅ Optional params
    if (vehicleType) {
      params.set('vehicleTypeId', vehicleType.toString());
    }
    
    params.set('page', '0');
    params.set('size', '12');
    
    // ✅ Store times and city for display purposes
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
      {/* ✅ HERO SECTION */}
      <div className="flex-1 flex" style={{ 
        background: `linear-gradient(135deg, ${colors.gradient1} 0%, ${colors.gradient2} 50%, ${colors.danger} 100%)`
      }}>
        <div className="w-full max-w-7xl mx-auto px-4 py-8 flex items-center">
          <div className="grid lg:grid-cols-2 gap-8 items-center w-full">
            {/* Left Side - Booking Form */}
            <div className="order-2 lg:order-1 h-full flex items-center">
              <div className="rounded-2xl p-6 shadow-2xl w-full border-2" 
                   style={{ 
                     backgroundColor: colors.white,
                     borderColor: colors.danger,
                     boxShadow: `0 10px 40px ${colors.accent}40`
                   }}>
                <h3 className="text-xl font-bold mb-6 text-center" style={{ color: colors.primary }}>
                  🏍️ Search Your Ride
                </h3>
                
                {error && (
                  <div className="mb-4 p-3 border-2 rounded-lg" 
                       style={{ backgroundColor: `${colors.danger}15`, borderColor: colors.danger }}>
                    <p className="text-sm font-medium" style={{ color: colors.danger }}>{error}</p>
                    <button 
                      onClick={() => {
                        setError('');
                        fetchActiveCities();
                      }}
                      className="text-sm underline mt-1 hover:opacity-80 font-semibold"
                      style={{ color: colors.danger }}
                    >
                      Try again
                    </button>
                  </div>
                )}
                
                <form onSubmit={onSubmit} className="space-y-4">
  {/* City Selection */}
  <div>
    <label className="block text-sm font-bold mb-2" style={{ color: colors.text }}>
      📍 City
    </label>
    <button
      type="button"
      onClick={() => setShowCityModal(true)}
      disabled={loading}
      className="w-full text-left p-3 border-2 rounded-xl transition-all text-sm font-semibold shadow-sm hover:shadow-md"
      style={{
        borderColor: selectedCity ? colors.primary : colors.border,
        backgroundColor: selectedCity ? `${colors.primary}10` : colors.white,
        color: selectedCity ? colors.primary : colors.textLight,
        opacity: loading ? 0.5 : 1,
        cursor: loading ? 'not-allowed' : 'pointer'
      }}
    >
      {loading ? '⏳ Loading cities...' : (selectedCityData?.cityName || '🏙️ Select City')}
    </button>
  </div>

  {/* ✅ Vehicle Type Selection - Shows After City Selection */}
  {selectedCity && (
    <div>
      <label className="block text-sm font-bold mb-2" style={{ color: colors.text }}>
        🏍️ Vehicle Type <span className="text-xs font-normal" style={{ color: colors.textLight }}>(Optional)</span>
      </label>
      
      {vehicleTypes.length === 0 ? (
        <div className="w-full p-3 border-2 rounded-xl text-sm font-semibold text-center" 
             style={{ 
               borderColor: colors.border, 
               backgroundColor: colors.light,
               color: colors.textLight 
             }}>
          ⏳ Loading vehicle types...
        </div>
      ) : (
        <select
          name="vehicleType"
          value={vehicleType}
          onChange={(e) => {
            console.log('🏍️ Vehicle Type Selected:', e.target.value);
            setVehicleType(e.target.value);
            setError('');
          }}
          className="w-full p-3 border-2 rounded-xl transition-all text-sm font-semibold shadow-sm hover:shadow-md focus:outline-none"
          style={{
            borderColor: vehicleType ? colors.primary : colors.border,
            backgroundColor: vehicleType ? `${colors.primary}10` : colors.white,
            color: vehicleType ? colors.primary : colors.textLight,
          }}
        >
          <option value="">🏍️ All Vehicle Types</option>
          {vehicleTypes.map((type) => (
            <option key={type.id} value={type.id}>
              {type.name}
            </option>
          ))}
        </select>
      )}
    </div>
  )}

  {/* Start Date & Time */}
  <div>
    <label className="block text-sm font-bold mb-2" style={{ color: colors.text }}>
      <span className="flex items-center gap-2">
        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.success }}></span>
        📅 Start Date & Time
      </span>
    </label>
    <div className="grid grid-cols-2 gap-3">
      {/* Start Date Picker */}
      <div className="dropdown-container relative">
        <button
          type="button"
          onClick={() => setActiveDropdown(activeDropdown === 'pickupDate' ? '' : 'pickupDate')}
          className="w-full p-3 border-2 rounded-xl transition-all text-sm font-semibold shadow-sm hover:shadow-md"
          style={{
            borderColor: pickupDate ? colors.primary : colors.border,
            backgroundColor: pickupDate ? `${colors.primary}10` : colors.white,
            color: pickupDate ? colors.primary : colors.textLight,
            boxShadow: activeDropdown === 'pickupDate' ? `0 0 0 3px ${colors.primary}30` : 'none'
          }}
        >
          {pickupDate ? formatDate(pickupDate) : '📆 Select Date'}
        </button>

        {activeDropdown === 'pickupDate' && (
          <div 
            className="absolute left-0 z-50 bottom-full mb-2 border-2 rounded-xl shadow-2xl w-[300px] sm:w-[320px]" 
            style={{ 
              backgroundColor: colors.white, 
              borderColor: colors.primary
            }}
          >
            <div className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-3">
                <button
                  type="button"
                  onClick={() => navigateMonth('prev')}
                  className="p-1.5 rounded-full transition-colors hover:bg-red-50"
                >
                  <svg className="w-5 h-5" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <div className="flex items-center gap-2">
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                    className="text-sm font-bold bg-transparent border-none focus:outline-none cursor-pointer px-1"
                    style={{ color: colors.primary }}
                  >
                    {monthNames.map((month, index) => (
                      <option key={index} value={index}>{month}</option>
                    ))}
                  </select>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                    className="text-sm font-bold bg-transparent border-none focus:outline-none cursor-pointer px-1"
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
                  className="p-1.5 rounded-full transition-colors hover:bg-red-50"
                >
                  <svg className="w-5 h-5" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                
                <button
                  type="button"
                  onClick={() => setActiveDropdown('')}
                  className="text-2xl hover:bg-red-50 rounded p-1 leading-none font-bold"
                  style={{ color: colors.primary }}
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-3">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                  <div 
                    key={day} 
                    className="text-center text-[10px] sm:text-xs font-bold py-1" 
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
                      className="text-xs sm:text-sm rounded-lg transition-all flex items-center justify-center font-semibold"
                      style={{
                        backgroundColor: isSelected ? colors.primary : isToday ? colors.warning : 'transparent',
                        color: isSelected || isToday ? colors.white : isClickable ? colors.dark : colors.textLight,
                        cursor: isClickable ? 'pointer' : 'not-allowed',
                        fontWeight: isSelected || isToday ? 'bold' : 'normal',
                        minHeight: '36px',
                        minWidth: '36px',
                        border: isToday && !isSelected ? `2px solid ${colors.warning}` : 'none'
                      }}
                    >
                      {day.date}
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-center pt-2 border-t" style={{ borderColor: colors.border }}>
                <button
                  type="button"
                  onClick={() => handleSelectToday('pickup')}
                  className="font-bold text-sm px-4 py-2 rounded-lg transition-colors"
                  style={{ 
                    color: colors.primary,
                    backgroundColor: `${colors.primary}10`,
                  }}
                >
                  📅 Select Today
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
          className="w-full p-3 border-2 rounded-xl transition-all text-sm font-semibold shadow-sm hover:shadow-md"
          style={{
            borderColor: pickupTime ? colors.primary : colors.border,
            backgroundColor: pickupTime ? `${colors.primary}10` : colors.white,
            color: pickupTime ? colors.primary : colors.textLight,
            boxShadow: activeDropdown === 'pickupTime' ? `0 0 0 3px ${colors.primary}30` : 'none'
          }}
        >
          {pickupTime ? formatTime(pickupTime) : '🕐 Select Time'}
        </button>

        {activeDropdown === 'pickupTime' && (
          <div 
            className="absolute left-0 right-0 z-50 bottom-full mb-2 border-2 rounded-xl shadow-2xl max-h-48 overflow-y-auto"
            style={{ 
              backgroundColor: colors.white, 
              borderColor: colors.primary,
              maxWidth: '240px'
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
                    className="w-full text-left px-3 py-2 text-xs transition-all rounded-lg font-semibold"
                    style={{
                      backgroundColor: isSelected ? colors.primary : 'transparent',
                      color: isDisabled ? colors.textLight : isSelected ? colors.white : colors.dark,
                      cursor: isDisabled ? 'not-allowed' : 'pointer',
                      fontWeight: isSelected ? 'bold' : 'normal'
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
    <label className="block text-sm font-bold mb-2" style={{ color: colors.text }}>
      <span className="flex items-center gap-2">
        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: colors.danger }}></span>
        📅 End Date & Time
        {dropoffDate && dropoffTime && (
          <span className="text-xs ml-2 font-normal" style={{ color: colors.textLight }}>(Auto-calculated)</span>
        )}
      </span>
    </label>
    <div className="grid grid-cols-2 gap-3">
      {/* End Date Picker */}
      <div className="dropdown-container relative">
        <button
          type="button"
          onClick={() => setActiveDropdown(activeDropdown === 'dropoffDate' ? '' : 'dropoffDate')}
          className="w-full p-3 border-2 rounded-xl transition-all text-sm font-semibold shadow-sm hover:shadow-md"
          style={{
            borderColor: dropoffDate ? colors.primary : colors.border,
            backgroundColor: dropoffDate ? `${colors.primary}10` : colors.white,
            color: dropoffDate ? colors.primary : colors.textLight,
            boxShadow: activeDropdown === 'dropoffDate' ? `0 0 0 3px ${colors.primary}30` : 'none'
          }}
        >
          {dropoffDate ? formatDate(dropoffDate) : '📆 Select Date'}
        </button>

        {activeDropdown === 'dropoffDate' && (
          <div 
            className="absolute left-0 z-50 bottom-full mb-2 border-2 rounded-xl shadow-2xl w-[300px] sm:w-[320px]"
            style={{ 
              backgroundColor: colors.white, 
              borderColor: colors.primary
            }}
          >
            <div className="p-3 sm:p-4">
              <div className="flex items-center justify-between mb-3">
                <button
                  type="button"
                  onClick={() => navigateMonth('prev')}
                  className="p-1.5 rounded-full transition-colors hover:bg-red-50"
                >
                  <svg className="w-5 h-5" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <div className="flex items-center gap-2">
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                    className="text-sm font-bold bg-transparent border-none focus:outline-none cursor-pointer px-1"
                    style={{ color: colors.primary }}
                  >
                    {monthNames.map((month, index) => (
                      <option key={index} value={index}>{month}</option>
                    ))}
                  </select>
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                    className="text-sm font-bold bg-transparent border-none focus:outline-none cursor-pointer px-1"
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
                  className="p-1.5 rounded-full transition-colors hover:bg-red-50"
                >
                  <svg className="w-5 h-5" style={{ color: colors.primary }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                
                <button
                  type="button"
                  onClick={() => setActiveDropdown('')}
                  className="text-2xl hover:bg-red-50 rounded p-1 leading-none font-bold"
                  style={{ color: colors.primary }}
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-3">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                  <div 
                    key={day} 
                    className="text-center text-[10px] sm:text-xs font-bold py-1" 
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
                      className="text-xs sm:text-sm rounded-lg transition-all flex items-center justify-center font-semibold"
                      style={{
                        backgroundColor: isSelected ? colors.primary : isToday ? colors.warning : 'transparent',
                        color: isSelected || isToday ? colors.white : isClickable ? colors.dark : colors.textLight,
                        cursor: isClickable ? 'pointer' : 'not-allowed',
                        fontWeight: isSelected || isToday ? 'bold' : 'normal',
                        minHeight: '36px',
                        minWidth: '36px',
                        border: isToday && !isSelected ? `2px solid ${colors.warning}` : 'none'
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
          className="w-full p-3 border-2 rounded-xl transition-all text-sm font-semibold shadow-sm hover:shadow-md"
          style={{
            borderColor: dropoffTime ? colors.primary : colors.border,
            backgroundColor: dropoffTime ? `${colors.primary}10` : colors.white,
            color: dropoffTime ? colors.primary : colors.textLight,
            boxShadow: activeDropdown === 'dropoffTime' ? `0 0 0 3px ${colors.primary}30` : 'none'
          }}
        >
          {dropoffTime ? formatTime(dropoffTime) : '🕐 Select Time'}
        </button>

        {activeDropdown === 'dropoffTime' && (
          <div 
            className="absolute left-0 right-0 z-50 bottom-full mb-2 border-2 rounded-xl shadow-2xl max-h-48 overflow-y-auto"
            style={{ 
              backgroundColor: colors.white, 
              borderColor: colors.primary,
              maxWidth: '240px'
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
                    className="w-full text-left px-3 py-2 text-xs transition-all rounded-lg font-semibold"
                    style={{
                      backgroundColor: isSelected ? colors.primary : 'transparent',
                      color: isDisabled ? colors.textLight : isSelected ? colors.white : colors.dark,
                      cursor: isDisabled ? 'not-allowed' : 'pointer',
                      fontWeight: isSelected ? 'bold' : 'normal'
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
    className="w-full font-bold py-4 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg text-sm transform hover:scale-105"
    style={{
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.danger} 100%)`,
      color: colors.white,
      boxShadow: `0 4px 15px ${colors.primary}40`
    }}
  >
    {isSubmitting ? (
      <div className="flex items-center justify-center gap-3">
        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        <span>🔍 Searching Available Bikes...</span>
      </div>
    ) : (
      '🔍 Search Available Bikes'
    )}
  </button>
</form>


              </div>
            </div>

            {/* Right Side - Hero Content */}
            <div className="text-center lg:text-left order-1 lg:order-2">
              <div className="mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6" 
                     style={{ backgroundColor: 'rgba(255,255,255,0.2)' }}>
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: colors.warning }}></span>
                  <span className="text-sm font-bold text-white">VEGATAS BIKE Premium Rentals</span>
                </div>
                <h1 className="text-4xl lg:text-5xl font-extrabold text-white mb-4 drop-shadow-lg">
                  <span style={{ color: colors.warning }}>A DECADE</span>
                  <br />
                  <span>ON THE ROAD</span>
                </h1>
                <p className="text-lg text-white opacity-95 mb-8 font-medium drop-shadow">
                  Premium bike rentals across Maharashtra with instant booking and 24/7 support 🏍️
                </p>
              </div>

              {/* Bike Images Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="relative overflow-hidden rounded-xl shadow-2xl border-2 transform hover:scale-105 transition-transform" 
                       style={{ borderColor: colors.warning }}>
                    <img 
                      src={getBikeImage(0)}
                      alt="Sport Bike" 
                      className="w-full h-40 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="relative overflow-hidden rounded-xl shadow-2xl border-2 transform hover:scale-105 transition-transform" 
                       style={{ borderColor: colors.warning }}>
                    <img 
                      src={getBikeImage(1)}
                      alt="Cruiser Bike" 
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                </div>
                <div className="space-y-4 mt-6">
                  <div className="relative overflow-hidden rounded-xl shadow-2xl border-2 transform hover:scale-105 transition-transform" 
                       style={{ borderColor: colors.warning }}>
                    <img 
                      src={getBikeImage(2)}
                      alt="Touring Bike" 
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                  <div className="relative overflow-hidden rounded-xl shadow-2xl border-2 transform hover:scale-105 transition-transform" 
                       style={{ borderColor: colors.warning }}>
                    <img 
                      src={getBikeImage(3)}
                      alt="Adventure Bike" 
                      className="w-full h-40 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ✅ SAVE BIG SECTION */}
      <div className="w-full py-16 px-4" style={{ backgroundColor: colors.white }}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-2" 
                style={{ 
                  background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.danger} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
              💰 SAVE BIG!!
            </h2>
            <p className="text-base md:text-lg font-semibold" style={{ color: colors.text }}>
              Rent for 7+, 15+ and 30+ days
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {BIKE_PACKAGES.map((bike) => {
              const packageInfo = bike.packages[selectedPackageDuration];
              const durationDays = selectedPackageDuration === '7days' ? '7+ Days' : 
                                  selectedPackageDuration === '15days' ? '15+ Days' : '30+ Days';
              
              return (
                <div
                  key={bike.id}
                  className="border-2 rounded-xl overflow-hidden hover:shadow-2xl transition-all transform hover:scale-105"
                  style={{ 
                    borderColor: colors.border,
                    backgroundColor: colors.cardBg
                  }}
                >
                  <div className="relative h-40">
                    <img
                      src={bike.image}
                      alt={bike.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                  </div>

                  <div className="p-4 text-center">
                    <h3 className="font-extrabold text-base mb-3" style={{ color: colors.primary }}>
                      🏍️ {bike.name}
                    </h3>

                    <div className="space-y-1 mb-3">
                      <div className="flex items-center justify-center gap-2">
                        <span className="text-xs line-through font-semibold" style={{ color: colors.textLight }}>
                          ₹{bike.packages['7days'].price + 500}
                        </span>
                        <span className="text-xs font-extrabold px-2 py-0.5 rounded" 
                              style={{ backgroundColor: colors.warning, color: colors.white }}>
                          {selectedPackageDuration === '7days' ? '10%' : 
                           selectedPackageDuration === '15days' ? '20%' : '30%'} OFF
                        </span>
                      </div>
                      <div className="text-2xl font-extrabold" style={{ color: colors.primary }}>
                        ₹{packageInfo.price}
                      </div>
                      <div className="text-xs font-semibold" style={{ color: colors.textLight }}>
                        {durationDays}
                      </div>
                    </div>

                    <div className="text-xs mb-4 space-y-1" style={{ color: colors.text }}>
                      <div className="flex justify-between">
                        <span className="font-semibold">Discount:</span>
                        <span className="font-extrabold" style={{ color: colors.success }}>
                          ₹{packageInfo.discount}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-semibold">Per Day:</span>
                        <span className="font-extrabold" style={{ color: colors.primary }}>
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
            <div className="inline-flex rounded-xl border-2 overflow-hidden shadow-lg" 
                 style={{ borderColor: colors.primary }}>
              {[
                { key: '7days', label: '7+ Days' },
                { key: '15days', label: '15+ Days' },
                { key: '30days', label: '30+ Days' }
              ].map((duration) => (
                <button
                  key={duration.key}
                  onClick={() => setSelectedPackageDuration(duration.key)}
                  className="px-6 py-3 font-extrabold text-sm transition-all"
                  style={{
                    background: selectedPackageDuration === duration.key 
                      ? `linear-gradient(135deg, ${colors.primary} 0%, ${colors.danger} 100%)`
                      : colors.white,
                    color: selectedPackageDuration === duration.key 
                      ? colors.white 
                      : colors.primary,
                    borderRight: duration.key !== '30days' ? `2px solid ${colors.border}` : 'none'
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

      {/* ✅ CITY MODAL */}
      {showCityModal && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="rounded-2xl w-full max-w-4xl max-h-[85vh] overflow-y-auto shadow-2xl border-2" 
               style={{ backgroundColor: colors.white, borderColor: colors.primary }}>
            <div className="sticky top-0 border-b-2 px-6 py-4 rounded-t-2xl" 
                 style={{ backgroundColor: colors.white, borderColor: colors.primary }}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-extrabold" style={{ color: colors.primary }}>
                    🏙️ Select Your City
                  </h3>
                  <p className="text-sm mt-1 font-semibold" style={{ color: colors.text }}>
                    Choose from our premium locations
                  </p>
                </div>
                <button
                  onClick={() => setShowCityModal(false)}
                  className="ml-4 w-10 h-10 rounded-full flex items-center justify-center transition-all font-bold text-xl"
                  style={{ backgroundColor: colors.light, color: colors.primary }}
                >
                  ×
                </button>
              </div>
            </div>
            
            <div className="p-6">
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="w-8 h-8 border-2 border-t-transparent rounded-full animate-spin" 
                       style={{ borderColor: colors.primary }}></div>
                  <span className="ml-3 font-semibold" style={{ color: colors.text }}>Loading cities...</span>
                </div>
              ) : error ? (
                <div className="text-center py-12">
                  <p className="mb-4 font-semibold" style={{ color: colors.danger }}>{error}</p>
                  <button 
                    onClick={() => {
                      setError('');
                      fetchActiveCities();
                    }}
                    className="px-4 py-2 rounded-lg hover:opacity-80 transition-all font-bold"
                    style={{ backgroundColor: colors.primary, color: colors.white }}
                  >
                    Try Again
                  </button>
                </div>
              ) : cities.length === 0 ? (
                <div className="text-center py-12">
                  <p className="font-semibold" style={{ color: colors.textLight }}>No active cities available at the moment.</p>
                  <button 
                    onClick={fetchActiveCities}
                    className="px-4 py-2 mt-4 rounded-lg hover:opacity-80 transition-all font-bold"
                    style={{ backgroundColor: colors.primary, color: colors.white }}
                  >
                    Refresh
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {cities.map((city) => {
                    return (
                      <button
                        key={city.id}
                        onClick={() => handleCitySelect(city.id)}
                        className={`group relative overflow-hidden rounded-xl transition-all hover:scale-105 hover:shadow-2xl border-2 ${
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
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                        </div>
                        <div className="absolute bottom-3 left-3 text-white">
                          <div className="text-lg font-extrabold drop-shadow-lg">{city.cityName}</div>
                        </div>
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
